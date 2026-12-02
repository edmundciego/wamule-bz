#!/usr/bin/env node
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { reviseHopkinsMapPackage } from "../src/lib/hopkinsMapPackageRevision.mjs";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
function option(name, required = true) {
  const index = args.indexOf(name);
  if (index < 0 || !args[index + 1]) {
    if (!required) return null;
    throw new Error(`Use ${basename(process.argv[1])} [--delta revision-delta.json] --input source.wamule-map.json --background masterplan_background.webp --output revision.wamule-map.json`);
  }
  return resolve(args[index + 1]);
}
const deltaPath = option("--delta", false)
  ?? resolve(scriptDir, "../map-input/hopkins-grove-open-space-revision-4.json");
const delta = JSON.parse(await readFile(deltaPath, "utf8"));

const inputPath = option("--input");
const backgroundPath = option("--background");
const outputPath = option("--output");
const source = JSON.parse(await readFile(inputPath, "utf8"));
const image = await readFile(backgroundPath);
const imageSha256 = createHash("sha256").update(image).digest("hex");
if (imageSha256 !== delta.source_image_sha256) throw new Error("Background image does not match the published package fingerprint.");
if (image.length > 10 * 1024 * 1024) throw new Error("Map Studio background exceeds its 10 MB upload limit.");

const revised = reviseHopkinsMapPackage(source, delta);
revised.canvas.background.data_base64 = image.toString("base64");

const totals = revised.plots.reduce((result, plot) => {
  result[plot.kind] = (result[plot.kind] ?? 0) + 1;
  return result;
}, {});
const out = `${JSON.stringify(revised, null, 2)}\n`;
await writeFile(outputPath, out, { flag: "wx" });
process.stdout.write(`${JSON.stringify({
  output: outputPath,
  baseRevision: delta.base_revision,
  revision: revised.revision,
  datasetId: source.dataset_id,
  sourceImageSha256: imageSha256,
  backgroundBytes: image.length,
  totalOutlines: revised.plots.length,
  stableKeysPreserved: revised.plots.length,
  changedKinds: delta.changes.length,
  kindCounts: totals,
  changedKeys: delta.changes.map((change) => change.key),
})}\n`);
