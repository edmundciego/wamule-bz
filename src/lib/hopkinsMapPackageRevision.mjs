export function reviseHopkinsMapPackage(source, delta) {
  if (!source || source.format !== "wamule-map-package" || source.version !== 1) {
    throw new Error("Input is not a Wamule Map Studio package.");
  }
  if (source.dataset_id !== delta.dataset_id || source.revision !== delta.base_revision) {
    throw new Error("Input dataset or revision does not match the reviewed Hopkins source package.");
  }
  if (!Array.isArray(source.plots) || source.plots.length !== delta.expected_outline_count) {
    throw new Error("Input outline count differs from the reviewed Hopkins package.");
  }
  if (source.canvas?.background?.sha256 !== delta.source_image_sha256) {
    throw new Error("Input package does not reference the reviewed 5700 × 4800 WebP.");
  }

  const revised = structuredClone(source);
  const changedKeys = new Set();
  for (const change of delta.changes) {
    const matches = revised.plots.filter((plot) => plot.key === change.key);
    if (matches.length !== 1) throw new Error(`${change.key} must occur exactly once in the source package.`);
    const plot = matches[0];
    if (plot.kind !== "plot") throw new Error(`${change.key} has already changed kind; use the intended reviewed source revision.`);
    if (plot.number !== change.source_number) throw new Error(`${change.key} printed source label changed.`);
    plot.kind = change.kind;
    // Keep the stable key and source geometry while removing plot-only labels
    // and price metadata from the proposed map-area feature.
    plot.number = null;
    plot.category_key = null;
    plot.price_cents = null;
    plot.currency = null;
    plot.price_basis = null;
    plot.area_value = null;
    plot.area_unit = null;
    plot.area_basis = "unknown";
    plot.dimensions = null;
    changedKeys.add(plot.key);
  }
  if (changedKeys.size !== delta.changes.length) throw new Error("The revision contains duplicate correction keys.");
  revised.revision += 1;
  return revised;
}
