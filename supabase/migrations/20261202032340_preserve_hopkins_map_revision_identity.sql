begin;

-- Existing published Hopkins package keys use the original detection:<id>
-- identity namespace. Revisions resolve an exact scoped key before creating a
-- new Studio-prefixed identity, and carry source review metadata forward.
-- This function only stages a new immutable snapshot/package. It never edits
-- older map_features or project_map_packages rows.
create or replace function public.stage_project_map_package(
  p_tenant_id uuid,p_project_id uuid,p_phase_id uuid,p_package jsonb,p_background_path text default null
) returns jsonb language plpgsql security definer set search_path='' as $$
declare digest text; dataset uuid; package_id uuid; snap uuid; next_version integer; item jsonb; category jsonb;
  feature_identity uuid; incoming integer; existing integer; created integer:=0; core jsonb; existing_provenance jsonb;
begin
  perform public.assert_map_package_scope(p_tenant_id,p_project_id,p_phase_id);
  -- Serialise imports/publishes for one project phase; retries reuse one snapshot.
  perform pg_advisory_xact_lock(hashtextextended(p_tenant_id::text||p_project_id::text||p_phase_id::text,0));
  if octet_length(p_package::text)>24000000 or p_package->>'format' is distinct from 'wamule-map-package'
    or p_package->>'version' is distinct from '1' or jsonb_typeof(p_package->'plots') is distinct from 'array'
    or jsonb_typeof(p_package->'categories') is distinct from 'array'
    or jsonb_array_length(p_package->'categories')>100
    or coalesce(p_package#>>'{source,sha256}','') !~ '^[a-f0-9]{64}$'
    or coalesce(p_package#>>'{source,format}','') not in ('dxf','pdf','image','json')
    or coalesce(p_package#>>'{source,units}','') not in ('m','ft','us-ft','unknown')
    or coalesce(length(trim(p_package->>'title')),0) not between 1 and 160
    or coalesce((p_package->>'revision')::integer,0) not between 1 and 1000000
    or coalesce((p_package#>>'{canvas,width}')::numeric,0) not between 1 and 1e7
    or coalesce((p_package#>>'{canvas,height}')::numeric,0) not between 1 and 1e7
    or (p_package#>>'{canvas,width}')::numeric/(p_package#>>'{canvas,height}')::numeric not between 0.05 and 20
  then raise exception 'Invalid Map Studio package.'; end if;
  incoming:=jsonb_array_length(p_package->'plots');
  if incoming<1 or incoming>5000 then raise exception 'Package needs 1–5,000 outlines.'; end if;
  dataset:=(p_package->>'dataset_id')::uuid;
  if (select count(distinct value->>'key') from jsonb_array_elements(p_package->'plots'))<>incoming then raise exception 'Duplicate outline keys.'; end if;
  if exists(select 1 from jsonb_array_elements(p_package->'plots') a where nullif(trim(a->>'number'),'') is not null
      group by lower(trim(a->>'number')) having count(*)>1) then raise exception 'Duplicate plot numbers.'; end if;
  if (select count(distinct value->>'key') from jsonb_array_elements(p_package->'categories'))<>jsonb_array_length(p_package->'categories') then raise exception 'Duplicate category keys.'; end if;
  core:=p_package #- '{canvas,background,data_base64}';
  if coalesce(core#>>'{canvas,background,mime}','')<>'' then
    if coalesce(core#>>'{canvas,background,mime}','') not in ('image/png','image/jpeg','image/webp')
      or coalesce(core#>>'{canvas,background,sha256}','') !~ '^[a-f0-9]{64}$'
      or p_background_path is distinct from (p_tenant_id::text||'/'||p_project_id::text||'/'||p_phase_id::text||'/'||(core#>>'{canvas,background,sha256}')||'.'||case core#>>'{canvas,background,mime}' when 'image/png' then 'png' when 'image/jpeg' then 'jpg' else 'webp' end)
      or not exists(select 1 from storage.objects where bucket_id='project-map-packages' and name=p_background_path)
    then raise exception 'Upload the matching display image to this project phase first.'; end if;
  elsif p_background_path is not null then raise exception 'Unexpected background image.'; end if;
  digest:=encode(sha256(convert_to(core::text,'UTF8')),'hex');
  select id,snapshot_id into package_id,snap from public.project_map_packages
    where tenant_id=p_tenant_id and project_id=p_project_id and phase_id=p_phase_id and package_digest=digest;
  if found then return jsonb_build_object('id',package_id,'snapshot_id',snap,'reused',true,'total',incoming); end if;
  select coalesce(max(snapshot_version),0)+1 into next_version from public.map_feature_snapshots
    where tenant_id=p_tenant_id and project_id=p_project_id and phase_id=p_phase_id;
  insert into public.map_feature_snapshots(tenant_id,project_id,phase_id,snapshot_fingerprint,source_image_sha256,
    detection_source_sha256,correction_manifest_sha256,correction_manifest_revision,snapshot_version,outline_count,created_by)
    values(p_tenant_id,p_project_id,p_phase_id,digest,coalesce(core#>>'{canvas,background,sha256}',p_package#>>'{source,sha256}'),
      p_package#>>'{source,sha256}',digest,(p_package->>'revision')::integer,next_version,incoming,auth.uid()) returning id into snap;
  for category in select value from jsonb_array_elements(p_package->'categories') loop
    if coalesce(category->>'key','') !~ '^[a-z0-9_]{1,80}$' or coalesce(category->>'color','') !~ '^#[a-fA-F0-9]{6}$'
      or coalesce(length(trim(category->>'label')),0) not between 1 and 100
      or (category->>'currency' is not null and category->>'currency' !~ '^[A-Z]{3}$')
      or length(category->>'price_basis')>100
    then raise exception 'Invalid category data.'; end if;
    insert into public.project_lot_tiers(tenant_id,project_id,tier_key,label,price_cents,color_hex,currency,price_basis,map_price_is_set)
      values(p_tenant_id,p_project_id,category->>'key',trim(category->>'label'),coalesce((category->>'price_cents')::bigint,0),
        category->>'color',category->>'currency',category->>'price_basis',category->>'price_cents' is not null)
      on conflict(project_id,tier_key) do nothing; -- preserve Admin's category edits
  end loop;
  for item in select value from jsonb_array_elements(p_package->'plots') loop
    if coalesce(item->>'key','') !~ '^[a-zA-Z0-9][a-zA-Z0-9._:/-]{0,79}$'
      or coalesce(item->>'kind','') not in ('plot','common_area','amenity')
      or not public.studio_polygon_is_valid(item->'polygon')
      or (item->>'category_key' is not null and not exists(select 1 from jsonb_array_elements(p_package->'categories') c where c->>'key'=item->>'category_key'))
      or length(item->>'number')>80 or length(item->>'dimensions')>160 or length(item->>'price_basis')>100
    then raise exception 'Invalid outline, category or plot content.'; end if;
    -- Revisions first reuse the Map Studio identity, then an exact legacy key.
    -- This preserves pre-Studio detection IDs without allowing cross-scope matches.
    select id into feature_identity from public.map_feature_identities where tenant_id=p_tenant_id and project_id=p_project_id
      and phase_id=p_phase_id and feature_key in ('studio:'||dataset::text||':'||(item->>'key'), item->>'key')
      order by case when feature_key='studio:'||dataset::text||':'||(item->>'key') then 0 else 1 end
      limit 1;
    if not found then
      insert into public.map_feature_identities(tenant_id,project_id,phase_id,feature_key)
        values(p_tenant_id,p_project_id,p_phase_id,'studio:'||dataset::text||':'||(item->>'key')) returning id into feature_identity;
      created:=created+1;
    end if;
    select old_feature.provenance into existing_provenance
      from public.map_features old_feature
      join public.map_feature_snapshots old_snapshot on old_snapshot.id=old_feature.snapshot_id
        and old_snapshot.tenant_id=old_feature.tenant_id and old_snapshot.project_id=old_feature.project_id
        and old_snapshot.phase_id=old_feature.phase_id and old_snapshot.is_active
      where old_feature.tenant_id=p_tenant_id and old_feature.project_id=p_project_id
        and old_feature.phase_id=p_phase_id and old_feature.identity_id=feature_identity
        and old_feature.is_active and old_feature.public_visible
      order by old_snapshot.snapshot_version desc limit 1;
    insert into public.map_features(tenant_id,project_id,phase_id,snapshot_id,identity_id,demo_label,feature_kind,map_polygon,provenance)
      values(p_tenant_id,p_project_id,p_phase_id,snap,feature_identity,coalesce(nullif(trim(item->>'number'),''),item->>'key'),
        case item->>'kind' when 'plot' then 'demo_plot' else item->>'kind' end,item->'polygon',
        (coalesce(existing_provenance,'{}'::jsonb)-'map_studio'-'reviewed'-'source_key')
          || jsonb_build_object('map_studio',true,'reviewed',coalesce((item->>'reviewed')::boolean,false),'source_key',item->>'key'));
    insert into public.project_plot_content(identity_id,tenant_id,project_id,phase_id,plot_number,area_value,area_unit,area_basis,
      dimensions,category_key,price_cents,currency,price_basis,updated_by)
      values(feature_identity,p_tenant_id,p_project_id,p_phase_id,nullif(trim(item->>'number'),''),(item->>'area_value')::numeric,
        item->>'area_unit',coalesce(item->>'area_basis','unknown'),item->>'dimensions',item->>'category_key',
        (item->>'price_cents')::bigint,item->>'currency',item->>'price_basis',auth.uid())
      on conflict(identity_id) do nothing; -- geometry reimports never reset business content
  end loop;
  insert into public.project_map_packages(tenant_id,project_id,phase_id,snapshot_id,dataset_id,package_digest,package_data,background_path,created_by)
    values(p_tenant_id,p_project_id,p_phase_id,snap,dataset,digest,core,p_background_path,auth.uid()) returning id into package_id;
  return jsonb_build_object('id',package_id,'snapshot_id',snap,'reused',false,'total',incoming,'new_plots',created,'matched',incoming-created);
end $$;
revoke all on function public.stage_project_map_package(uuid,uuid,uuid,jsonb,text) from public,anon;
grant execute on function public.stage_project_map_package(uuid,uuid,uuid,jsonb,text) to authenticated;


commit;
