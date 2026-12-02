import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("database inquiry and application guards accept only active public demo_plot features", async () => {
  const migration = await readFile(new URL("../supabase/migrations/20261202032329_guard_common_area_map_feature_eligibility.sql", import.meta.url), "utf8");

  assert.match(migration, /f\.feature_kind = 'demo_plot'/);
  assert.match(migration, /pkg\.published_at is not null/);
  assert.match(migration, /f\.is_active\s+and f\.public_visible\s+and f\.feature_kind = 'demo_plot'\s+and s\.is_active/s);
  assert.match(migration, /create trigger guard_inquiry_demo_plot_eligibility\s+before insert or update of[^\n]*map_feature_id\s+on public\.leads/is);
  assert.match(migration, /create trigger guard_project_application_demo_plot_eligibility\s+before insert or update of[^\n]*preferred_map_feature_refs\s+on public\.applications/is);
  assert.match(migration, /only active public plot outlines can be used for inquiries/i);
  assert.match(migration, /only active public plot outlines can be used as application preferences/i);
});

test("Hopkins open-space changes are a proposed immutable Map Studio revision", async () => {
  const delta = JSON.parse(await readFile(new URL("../map-input/hopkins-grove-open-space-revision-4.json", import.meta.url), "utf8"));
  const migration = await readFile(new URL("../supabase/migrations/20261202032340_preserve_hopkins_map_revision_identity.sql", import.meta.url), "utf8");

  assert.equal(delta.base_revision, 3);
  assert.equal(delta.target_revision, 4);
  assert.equal(delta.expected_outline_count, 775);
  assert.equal(delta.changes.filter((change) => change.kind === "common_area").length, 4);
  assert.equal(delta.changes.filter((change) => change.kind === "amenity").length, 10);
  assert.equal(new Set(delta.changes.map((change) => change.key)).size, 14);
  assert.match(migration, /feature_key in \(.*item->>'key'\)/s);
  assert.match(migration, /order by case when feature_key='studio:'/);
  assert.match(migration, /coalesce\(existing_provenance,'\{\}'::jsonb\)/);
  assert.doesNotMatch(migration, /update public\.(?:project_map_packages|map_features|map_feature_snapshots)/i);
});

test("Hopkins standalone renders reserve fragments as neutral noninteractive map areas", async () => {
  const source = await readFile(new URL("../src/components/public/PublicLotMap.tsx", import.meta.url), "utf8");
  assert.match(source, /feature_kind === "amenity"/);
  assert.match(source, /hopkins-noninteractive-map-areas/);
  assert.match(source, /pointerEvents="none"/);
  assert.match(source, /not priced or available for plot selection/);
  assert.match(source, /hostedDemoMap && !isMapFeaturePlotEligible\(parcel\)/);
  assert.match(source, /isHopkinsHostedMap && !isHopkinsStandalone[\s\S]+Printed plan numbers are shown only/);
  assert.match(source, /Reference price from the Hopkins Grove plan\./);
});
