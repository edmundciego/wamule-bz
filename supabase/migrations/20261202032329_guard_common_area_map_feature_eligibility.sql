begin;

-- All public map-link and application checks use this narrow, fail-closed
-- definition: the identity must be a demo_plot in the active, published,
-- public snapshot for the exact tenant/project/phase.
create or replace function public.is_active_public_demo_plot_feature(
  p_tenant_id uuid,
  p_project_id uuid,
  p_phase_id uuid,
  p_identity_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.map_features f
    join public.map_feature_snapshots s
      on s.id = f.snapshot_id
     and s.tenant_id = f.tenant_id
     and s.project_id = f.project_id
     and s.phase_id = f.phase_id
    join public.project_map_packages pkg
      on pkg.snapshot_id = s.id
     and pkg.tenant_id = s.tenant_id
     and pkg.project_id = s.project_id
     and pkg.phase_id = s.phase_id
     and pkg.published_at is not null
    where f.tenant_id = p_tenant_id
      and f.project_id = p_project_id
      and f.phase_id = p_phase_id
      and f.identity_id = p_identity_id
      and f.is_active
      and f.public_visible
      and f.feature_kind = 'demo_plot'
      and s.is_active
  );
$$;

revoke all on function public.is_active_public_demo_plot_feature(uuid, uuid, uuid, uuid)
  from public, anon, authenticated, service_role;

create or replace function public.guard_inquiry_demo_plot_eligibility()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.map_feature_id is null then
    return new;
  end if;

  if not public.is_active_public_demo_plot_feature(
    new.tenant_id, new.project_id, new.phase_id, new.map_feature_id
  ) then
    raise exception 'Only active public plot outlines can be used for inquiries.'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function public.guard_inquiry_demo_plot_eligibility() from public, anon, authenticated, service_role;
drop trigger if exists guard_inquiry_demo_plot_eligibility on public.leads;
create trigger guard_inquiry_demo_plot_eligibility
  before insert or update of tenant_id, project_id, phase_id, map_feature_id
  on public.leads
  for each row execute function public.guard_inquiry_demo_plot_eligibility();

create or replace function public.guard_project_application_demo_plot_eligibility()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_feature_ref uuid;
begin
  if new.application_kind is distinct from 'project_application'
    or coalesce(cardinality(new.preferred_map_feature_refs), 0) = 0 then
    return new;
  end if;

  foreach v_feature_ref in array new.preferred_map_feature_refs loop
    if not public.is_active_public_demo_plot_feature(
      new.tenant_id, new.project_id, new.phase_id, v_feature_ref
    ) then
      raise exception 'Only active public plot outlines can be used as application preferences.'
        using errcode = '23514';
    end if;
  end loop;
  return new;
end;
$$;

revoke all on function public.guard_project_application_demo_plot_eligibility()
  from public, anon, authenticated, service_role;
drop trigger if exists guard_project_application_demo_plot_eligibility on public.applications;
create trigger guard_project_application_demo_plot_eligibility
  before insert or update of tenant_id, project_id, phase_id, application_kind, preferred_map_feature_refs
  on public.applications
  for each row execute function public.guard_project_application_demo_plot_eligibility();

commit;
