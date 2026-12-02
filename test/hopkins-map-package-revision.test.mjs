import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { reviseHopkinsMapPackage } from "../src/lib/hopkinsMapPackageRevision.mjs";

const delta4 = JSON.parse(await readFile(new URL("../map-input/hopkins-grove-open-space-revision-4.json", import.meta.url), "utf8"));
const delta5 = JSON.parse(await readFile(new URL("../map-input/hopkins-grove-open-space-revision-5.json", import.meta.url), "utf8"));
const preservedNeighbors = [
  { key: "detection:L-115", number: "Plot 127", category_key: "creek" },
  { key: "detection:L-258", number: "Plot 278", category_key: "creek" },
  { key: "detection:L-363", number: "Plot 385", category_key: "boulevard" },
  { key: "detection:L-617", number: "Plot 642", category_key: "boulevard" },
];

function sourcePackage() {
  const changes = new Map([...delta4.changes, ...delta5.changes].map((change) => [change.key, change]));
  const targets = [...changes.values()].map((change) => ({
    key: change.key,
    number: change.source_number,
    kind: "plot",
    polygon: [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 2 }],
    original_polygon: [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 2 }],
    category_key: "boulevard",
    price_cents: 12345,
    currency: "BZD",
    price_basis: "source-plan",
    area_value: null,
    area_unit: "acre",
    area_basis: "unknown",
    dimensions: "quarter acre",
    reviewed: true,
  }));
  for (const neighbor of preservedNeighbors) {
    targets.push({
      ...neighbor,
      kind: "plot",
      polygon: [{ x: 3, y: 3 }, { x: 4, y: 3 }, { x: 4, y: 4 }],
      original_polygon: [{ x: 3, y: 3 }, { x: 4, y: 3 }, { x: 4, y: 4 }],
      price_cents: 35000,
      currency: "BZD",
      price_basis: "source-plan",
    });
  }
  const remaining = Array.from({ length: delta4.expected_outline_count - targets.length }, (_, index) => ({
    key: `unchanged:${index}`,
    number: `Other ${index}`,
    kind: "plot",
    polygon: [{ x: 5, y: 5 }, { x: 6, y: 5 }, { x: 6, y: 6 }],
    category_key: "standard",
    price_cents: 5000,
    currency: "BZD",
  }));
  return {
    format: "wamule-map-package", version: 1,
    dataset_id: delta4.dataset_id, revision: 3,
    canvas: { width: 5700, height: 4800, background: { sha256: delta4.source_image_sha256 } },
    plots: [...targets, ...remaining],
  };
}

test("Hopkins revision 4 keeps all stable keys and changes only the first reviewed reserve set", () => {
  const source = sourcePackage();
  const originalPlots = structuredClone(source.plots);
  const revised = reviseHopkinsMapPackage(source, delta4);
  assert.equal(revised.revision, 4);
  assert.equal(revised.dataset_id, source.dataset_id);
  assert.equal(revised.plots.length, 775);
  assert.deepEqual(revised.plots.map((plot) => plot.key), originalPlots.map((plot) => plot.key));
  assert.deepEqual(source.plots, originalPlots, "source package is preserved");
  assert.equal(revised.plots.filter((plot) => plot.kind === "common_area").length, 4);
  assert.equal(revised.plots.filter((plot) => plot.kind === "amenity").length, 10);
  for (const change of delta4.changes) {
    const before = originalPlots.find((plot) => plot.key === change.key);
    const after = revised.plots.find((plot) => plot.key === change.key);
    assert.equal(after.kind, change.kind);
    assert.deepEqual(after.polygon, before.polygon);
    assert.deepEqual(after.original_polygon, before.original_polygon);
    assert.equal(after.number, null);
    assert.equal(after.category_key, null);
    assert.equal(after.price_cents, null);
    assert.equal(after.price_basis, null);
    assert.equal(after.area_value, null);
    assert.equal(after.area_unit, null);
  }
  for (const change of delta5.changes) {
    const before = originalPlots.find((plot) => plot.key === change.key);
    assert.equal(revised.plots.find((plot) => plot.key === change.key).kind, "plot");
    assert.ok(before);
  }
  for (const neighbor of preservedNeighbors) {
    assert.deepEqual(revised.plots.find((plot) => plot.key === neighbor.key), originalPlots.find((plot) => plot.key === neighbor.key));
  }
});

test("Hopkins revision 5 neutralizes seven creek-reserve fragments without changing any geometry or neighbor", () => {
  const source = sourcePackage();
  const revision4 = reviseHopkinsMapPackage(source, delta4);
  const beforeRevision5 = structuredClone(revision4.plots);
  const revised = reviseHopkinsMapPackage(revision4, delta5);

  assert.equal(revised.revision, 5);
  assert.equal(revised.dataset_id, source.dataset_id);
  assert.equal(revised.plots.length, 775);
  assert.deepEqual(revised.plots.map((plot) => plot.key), source.plots.map((plot) => plot.key));
  assert.equal(revised.plots.filter((plot) => plot.kind === "common_area").length, 4);
  assert.equal(revised.plots.filter((plot) => plot.kind === "amenity").length, 17);
  assert.equal(revised.plots.filter((plot) => plot.kind === "plot").length, 754);
  assert.deepEqual(source.plots, sourcePackage().plots, "the source package remains unchanged");

  for (const change of delta5.changes) {
    const before = beforeRevision5.find((plot) => plot.key === change.key);
    const after = revised.plots.find((plot) => plot.key === change.key);
    assert.equal(after.kind, "amenity");
    assert.deepEqual(after.polygon, before.polygon);
    assert.deepEqual(after.original_polygon, before.original_polygon);
    assert.equal(after.number, null);
    assert.equal(after.category_key, null);
    assert.equal(after.price_cents, null);
    assert.equal(after.currency, null);
    assert.equal(after.price_basis, null);
    assert.equal(after.area_value, null);
    assert.equal(after.area_unit, null);
    assert.equal(after.dimensions, null);
  }
  for (const change of delta4.changes) {
    assert.deepEqual(revised.plots.find((plot) => plot.key === change.key), beforeRevision5.find((plot) => plot.key === change.key));
  }
  for (const neighbor of preservedNeighbors) {
    assert.deepEqual(revised.plots.find((plot) => plot.key === neighbor.key), beforeRevision5.find((plot) => plot.key === neighbor.key));
  }
});

test("Hopkins revision transform rejects stale data or duplicate stable keys", () => {
  const source = sourcePackage();
  assert.throws(() => reviseHopkinsMapPackage({ ...source, revision: 2 }, delta4), /dataset or revision/);
  const duplicate = sourcePackage();
  duplicate.plots[1].key = duplicate.plots[0].key;
  assert.throws(() => reviseHopkinsMapPackage(duplicate, delta4), /must occur exactly once/);
  const missing = sourcePackage();
  missing.plots[0].key = "missing:stable-key";
  assert.throws(() => reviseHopkinsMapPackage(missing, delta4), /must occur exactly once/);
});
