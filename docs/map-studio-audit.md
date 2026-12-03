# Map Studio environment audit

**Scope** · Hopkins Grove, Initial phase, Wamule Development Staging. Staging was inspected on December 2, 2026 Belize time (UTC−06:00). Database, Storage, Netlify and application reads were read-only. Commands below are evidence and source-derived reproductions. They were not used to ingest or publish during this audit. Unknown means the available evidence did not establish the answer.

- **Frontend** · Netlify published deploy `6b107b9b3d8f83289c6969ee`, source `ea373325122b9a0b4a93e09b069e67a00ec8bafa`.
- **Map** · Published package revision **5**, active snapshot version **4**, **775** outlines, **754** selectable plots, **80** verified printed numbers and **0** linked parcels.
- **Reproduction** · The October wrapper run and its local inputs are recorded. The exact historical command that produced the currently hosted native WebP, the original revision 3 assembly command and an independent backup of the private inputs are **unknown**.

## A. Environment

### 1. Deployed source and unpushed work

| Surface or ref | Verified state |
| --- | --- |
| Ceiba frontend | Netlify site `wamule-staging`, project ID `dcdae9fc-32a2-4290-82d4-e3d02466d36f`. Published deploy `6b107b9b3d8f83289c6969ee`, context `deploy-preview`, branch label `staging`, state `ready`, locked. Published 2026-12-02 21:01:47 UTC. |
| Frontend revision | `ea373325122b9a0b4a93e09b069e67a00ec8bafa`, tree `14ecdb7286ce45c13c3de800c10a0b9ad6f944bb`. The release directory `/tmp/hopkins-ea37332-release.4QFZ3A` records the commit and staging project. The live document and the local release both reference `assets/index-axrHqjEu.js`. |
| Frontend source branch | The local `fix/hopkins-open-space-2026-12-01` ref matched the deployed commit. Its GitHub recovery ref uses tree-identical commit `f0317c3c0f1dd16e1f1baef7134e4b04bb566fae` with parent `ea37332` and the message markers `[skip netlify] [skip ci]`. |
| GitHub before recovery | `main` was `2459acb1a865b75e7b6c494372aca3445949071b` (Nov 22). GitHub's `staging` ref was `968e74449135006d1962e9f5352339270a7dbf76` (Oct 22). It diverged from the deployed commit, with merge base `a0c00d7436603bbda237a28d0959e0b7867cd7b4`. |
| Supabase | Staging project `kvocwmrcuhiaezlcgzjf`. Function Management API returned 21 active versions and source bundles. |

[Locked Netlify deploy](https://6b107b9b3d8f83289c6969ee--wamule-staging.netlify.app) · [Ceiba embed](https://ceiba-test.wamuledevelopment.com/embed/hopkins-grove/hopkins-grove?phase=initial&view=tier&demo=1) · [Deployed source tree](https://github.com/edmundciego/wamule-bz/tree/ea373325122b9a0b4a93e09b069e67a00ec8bafa) · [Netlify skip syntax](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy)

The deployed history contains `5ddb53e` (pitch map and price guide), `ded9e20` (standalone map), `c35b2e4` (printed-plan zoom clarity) and `ea37332` (creek reserve eligibility). The GitHub commit API resolved `5ddb53e` before the audit push. The other three deployed-history commits were unavailable there. The deployed tree differs from GitHub `main` in 29 tracked files, listed in Appendix 1. The checkout at `/tmp/hopkins-zoom-readability.jw0ECj/checkout` also had an unstaged 5-line addition/5-line deletion in `PublicLotMap.tsx` that changes overview opacity and the mask. `/tmp/hopkins-map-presentation` held two more commits, `a3ae69518ac199760de56e011f0acecc27cffe09` and `0cdf22eb3f11be2d2bf7bc20dc2d56f0c1aed767`, across `PublicLotMap.tsx`, `index.css` and `EmbeddableMapPage.tsx`; the GitHub API did not resolve them, and the locked deploy identifies their parent `ea37332`. The main local Streetside checkout was at `c2b11bf2` with 86 tracked modifications and 761 untracked paths at inspection. Their release intent is **unknown**. Appendix 1 distinguishes the inspected source refs and the working-tree changes.

#### Edge Functions

Each row is an active hosted version. Git file comparison uses the exact returned source bytes, normalized file paths and Git blob hashes. A match counts the source files visible in the returned bundle, including its shared imports. The original deployment branch and SHA are **unknown** for every row because the Supabase response has neither field. A bundle match identifies candidate source content. It cannot identify the originating checkout or the commit that shipped it.

| Function | Version | Updated UTC | verify_jwt | Source files matching `ea37332` | Matching `2459acb` / `968e744` / `106cecd` | Original branch/SHA |
| --- | ---: | --- | --- | ---: | ---: | --- |
| `generate-receipts` | 12 | 2026-11-12 06:01:28 | `true` | 3/3 | 3 / 0 / 3 | unknown |
| `receive-inbound-email` | 8 | 2026-11-09 04:50:49 | `true` | 0/1 | 0 / 0 / 0 | unknown |
| `generate-post-sales-summary` | 12 | 2026-11-10 01:21:16 | `true` | 1/2 | 1 / 0 / 1 | unknown |
| `get-public-lots` | 26 | 2026-12-02 20:35:09 | `false` | 6/7 | 5 / 3 / 5 | unknown |
| `verify-public-hostname` | 7 | 2026-11-10 21:03:25 | `true` | 1/2 | 1 / 0 / 1 | unknown |
| `generate-customer-summary` | 12 | 2026-11-10 01:20:45 | `true` | 1/2 | 1 / 0 / 1 | unknown |
| `generate-daily-brief` | 12 | 2026-11-10 01:20:51 | `true` | 3/3 | 3 / 2 / 3 | unknown |
| `send-notification-email` | 18 | 2026-11-10 01:22:06 | `true` | 2/2 | 2 / 1 / 2 | unknown |
| `get-public-site-experience` | 14 | 2026-11-18 18:23:55 | `false` | 4/4 | 4 / 0 / 4 | unknown |
| `ai-provider-health-check` | 13 | 2026-11-10 01:20:33 | `true` | 1/4 | 1 / 2 / 1 | unknown |
| `generate-application-review` | 12 | 2026-11-10 01:20:39 | `true` | 1/4 | 1 / 2 / 1 | unknown |
| `manage-admin-user` | 11 | 2026-11-10 01:22:00 | `true` | 1/1 | 1 / 0 / 1 | unknown |
| `submit-developer-feedback` | 10 | 2026-09-15 05:31:59 | `true` | 1/1 | 1 / 1 / 1 | unknown |
| `submit-public-application` | 10 | 2026-11-21 04:53:31 | `false` | 8/8 | 8 / 0 / 8 | unknown |
| `submit-hopkins-project-application` | 15 | 2026-12-02 20:35:56 | `false` | 6/6 | 5 / 0 / 5 | unknown |
| `purge-contact-record` | 10 | 2026-09-15 05:32:04 | `true` | 1/1 | 1 / 1 / 1 | unknown |
| `super-admin-console` | 6 | 2026-11-10 01:18:13 | `true` | 0/3 | 0 / 0 / 0 | unknown |
| `submit-public-inquiry` | 28 | 2026-12-02 20:35:51 | `false` | 6/6 | 5 / 0 / 5 | unknown |
| `get-public-project-page` | 12 | 2026-11-16 06:01:36 | `false` | 3/3 | 3 / 0 / 3 | unknown |
| `project-map-review-link` | 6 | 2026-11-22 17:19:33 | `false` | 2/3 | 2 / 0 / 2 | unknown |
| `generate-lead-summary` | 12 | 2026-11-10 01:21:10 | `true` | 2/2 | 2 / 0 / 2 | unknown |

Files with differing bytes or missing Git paths at `ea37332` follow.

- `receive-inbound-email` · `index.ts`.
- `generate-post-sales-summary` · `functions/generate-post-sales-summary/index.ts`.
- `get-public-lots` · `src/lib/theme.ts`.
- `verify-public-hostname` · `functions/verify-public-hostname/index.ts`.
- `generate-customer-summary` · `functions/generate-customer-summary/index.ts`.
- `ai-provider-health-check` · `functions/ai-provider-health-check/index.ts`, `functions/_shared/aiWorkspace.ts`, `functions/_shared/geminiFallback.ts`.
- `generate-application-review` · `functions/generate-application-review/index.ts`, `functions/_shared/aiWorkspace.ts`, `functions/_shared/geminiFallback.ts`.
- `super-admin-console` · `supabase/functions/super-admin-console/index.ts`, `supabase/functions/_shared/super-admin-console.mjs`, `scripts/lib/tenant-provisioning-service.mjs`.
- `project-map-review-link` · `functions/project-map-review-link/index.ts`.

For `get-public-lots` v26, the entry point and five other returned files match the deployed frontend commit's source tree. The bundled `src/lib/theme.ts` differs. The `submit-hopkins-project-application` v15 and `submit-public-inquiry` v28 bundles match it in full. The checked refs for the comparisons above are the deployed tree, GitHub `main`, GitHub `staging` and the recorded Slice B `106cecd` tree.

A direct read of `supabase_migrations.schema_migrations` found `20261202032329` (`guard_common_area_map_feature_eligibility`) and `20261202032340` (`preserve_hopkins_map_revision_identity`). Neither `20261202203203` nor `20261202203208` was present. The saved release log `/tmp/hopkins-ea37332-release.4QFZ3A/migrations-applied.json` lists the latter IDs at application time. The reason the ledger IDs subsequently differ from that log is **unknown**. The two migrations affect both the eligibility check and stable identity across revisions.

### 2. Pipeline host, tools and private data

The inspected checkout is `/Users/edmundciego/Documents/Streetside/Wamule` on Intel macOS `15.7.9` (build `24G830`, `x86_64`). The October build manifest records a local Node and Python run. The historical macOS patch level for that run is **unknown**. The observed shell has Node `18.18.2` by default and nvm Node `22.23.1` installed.

| Tool | Hopkins evidence |
| --- | --- |
| Node, Python | `v22.23.1`, `3.12.0` in the Oct 12 tenant build manifest |
| Detection and extraction | `pypdfium2 4.30.0`, `Pillow 10.4.0`, `numpy 2.5.3`, `scipy 1.17.0` in the build manifest |
| OCR | `Tesseract 5.5.1`, `rapidocr-onnxruntime 1.4.4`; native OCR report also records `onnxruntime 1.23.2` and `opencv-python 5.0.0.93` |
| WebP | `/usr/local/bin/cwebp 1.6.0` recorded in Oct 12 manifest. The inspected binary reports libsharpyuv `0.4.2`. |
| PDF audit | Poppler `25.11.0` used for `pdfinfo`, `pdfimages`, `pdffonts` and `pdftotext` |
| Frontend build and host | Local release record contains a Vite build output directory and an 89-file Netlify upload record. OCR and detection artifacts are on the inspected local filesystem. |

| Private path, relative to the Streetside checkout | Contents and retention evidence |
| --- | --- |
| `tenants/hopkins-grove/source/` | Original PDF. Its root-level namesake has the same inode and link count 2. |
| `tenants/hopkins-grove/{tiers.json,build/,build-history/,evidence/}` | Per-tenant inputs, repeatable build outputs, archived prior builds and reviewer evidence. The current manifest records its immediately preceding archive. |
| `out/hopkins-ocr/` | Native WebP, detector rows, OCR output, area anchors, crops, review sheets and correction manifest. |
| `out/plat-digitizer*` | CV proposal files and local correction evidence/backups. |
| Sibling `Wamule-staging-recovery/2026-10-19/` | Local staging recovery archive contains an Oct 19 database dump and Storage copies. Its asset manifest includes the Hopkins native public WebP. This is evidence of a staging copy on this machine. |

The private tenant inputs and `out` data are Git-ignored. Time Machine reports the inspected paths as included, but a `latestbackup` lookup could not reach its destination. Successful off-machine backup and restore of the PDF, private build directories and full correction workspace are **unknown**. The staging Storage copies are derived images. The primary PDF and its hard link share one filesystem inode.

## B. Hopkins pipeline

The recorded reproducible run is documented by `tenants/hopkins-grove/build/build-manifest.json` and `docs/implementation/m1-build-run.md`. It started at 2026-10-12 05:44:24.230 UTC and finished at 05:46:01.913 UTC. The manifest names Git commit `e6f8aafe49f5a96591918c19402a7a0e9741c25a` and hashes the tool files separately. The hashes match the inspected working copies of the builder, detector, alignment checker, OCR planner and OCR script. Their committed bytes at the recorded HEAD differ. The recorded wrapper had no forwarded build overrides or detection reuse. The wrapper invocation and its source-derived child command follow with repository-relative paths.

```sh
node scripts/tenant-build.mjs --slug hopkins-grove --source 'source/2026 Hopkins Map.pdf'

P=tenants/hopkins-grove
node scripts/build-interactive-map.mjs --tenant hopkins-grove \
  --source "$P/source/2026 Hopkins Map.pdf" --tiers "$P/tiers.json" --out "$P/build"
```

The `tenants/hopkins-grove/build/` run and the older native `out/hopkins-ocr/` outputs are separate evidence sets. The latter contributed the source background and correction evidence to the hosted map.

### 3. Source and extraction

- File `2026 Hopkins Map.pdf`, 1 page, PDF 1.4, landscape 547.2 × 460.8 pt, no page rotation, 1,395,476,715 bytes. SHA-256 `fa50eb70248a43776201726db62ab2f6adfd93d92c0749e3a4e77b1f3bd529dc`.
- `pdfimages -list` reports 17 page-1 entries. Each is an ICC RGB image (3 channels, 8 bits/component), 5700 × 4800 px, 750 × 750 ppi, about 78.3 MB. Their PDF object IDs in listing order are below.
- `pdffonts` printed its header and separator with zero font rows. `pdftotext` produced zero text characters. PDFium counted 17 image objects and zero non-image page objects. The inspected PDF plan is raster. The PDF metadata names Civil 3D 2024 as creator and Photoshop on Windows as producer. Metadata does not establish the available AutoCAD source.
- Image index 0 fills the page and is unrotated. `pypdfium2` extracts this one embedded image. Native extraction is **5700 × 4800**. The builder's temporary extraction is `.tmp-extract.png`. Selecting index 0 is recorded. Historical CAD export and the reason 17 images were embedded are **unknown**.

```text
pdfimages -list (common columns condensed)
page  type   width  height  color  comp  bpc  x-ppi  y-ppi  object IDs (order)
1     image  5700   4800    icc    3     8    750    750    9,10,18,19,20,21,22,23,24,25,11,12,13,14,15,16,17

pdffonts
name  type  encoding  emb  sub  uni  object ID
(no font rows)
```

### 4. Raster detection

The child argv below is reconstructed from the recorded wrapper and the matching builder. The original stand-alone invocation against `out/hopkins-ocr/` is **unknown**.

```sh
P=tenants/hopkins-grove
python3 scripts/detect-lots.py --source "$P/source/2026 Hopkins Map.pdf" \
  --tiers "$P/tiers.json" --out-dir "$P/build" --tenant hopkins-grove \
  --pdf-image-index 0 --work-width 2000 --min-area 60 \
  --expected-min 700 --expected-max 1000
```

The detector used work dimensions **2000 × 1684**, scale `0.3508771929824561`. It matches pixels to the nearest `fill` RGB anchor within per-tier Euclidean tolerance, finds per-tier 8-connected components, bridges small breaks, takes a convex hull and simplifies it. Defaults include reference-area scaling from 1000px PoC coordinates, small-component threshold `60` in that reference space, max-component area `5%`, line-white threshold `215`, merge bridge 1 work pixel, erode 0, peak distance 7, peak height 4, solidity threshold `0.90`, RDP epsilon 2 work pixels and max 32 vertices. The input tier catalogue is reproduced in §E. Its `legend` field is a display swatch. The classifier reads `fill` and `tolerance`.

The detector produced **719** polygons (159 Standard Interior, 358 Premium Interior, 146 Premium Boulevard, 10 Creekview/Reserve, 26 Orange, 18 Purple, 2 Highway Front). It marked 540 for review (75.1%). Data outputs are `lots.json` and `ingest-report.json`, and the wrapper retains pre-OCR copies `detection-lots.json` and `detection-ingest-report.json`. The builder also emits a QA viewer, raster assets and its alignment report.

The detector thresholds color and geometry. Green park hatching can match the Premium Boulevard anchor. Semantic classification is manual. `ocr-match.py` has optional open-space area measurement modes `bbox`, `mask` and `hatch`. The saved native OCR report has `open_space: null`. Hosted reclassification is a later package revision (§11).

### 5. Count reconciliation

| Count | What was counted | Verified relationship |
| ---: | --- | --- |
| 861 | Original HTML proof-of-concept geometry inventory, cited in detector notes after a 1,592-component segmentation. | The production detector reports a separate 719-row run. The exact PoC command and a one-to-one 861→719 row mapping are **unknown**. |
| 719 | `out/hopkins-ocr/lots.json` detector IDs, also the October wrapper's detection total. | Local correction data refers to these `L-###` detections. |
| 775 | Approved correction manifest revision 24 and hosted package revisions 3 and 5. | **719 − 22** replaced parents **+ 80** children **− 2** individually superseded detections. A staging comparison by stable identity found 775 matches, zero geometry differences and 21 kind changes from revision 3 to revision 5. The later private manifest revision 33 describes 31 parents, 117 children and 2 extra suppressions, which yields 803 from the same arithmetic. |
| 1,529 | Signed-out staging SVG DOM at initial embed zoom, no selection. | **754** plot paint polygons **+ 754** transparent click/keyboard hit polygons **+ 17** amenity polygons **+ 4** park polygons. This DOM count is a rendered layer count for the captured state. |

Sources include the detector header, `docs/Wamule_Map_First_Release_Plan.md` revision-24 and revision-33 records, the active snapshot query and the live SVG. The shared browser route is linked in §1.

### 6. OCR, matching and verification

The matching version of `scripts/tenant-build-ocr.mjs` reconstructs these child commands for the recorded wrapper run. The tenant configuration had no road-band scale for area validation.

```sh
P=tenants/hopkins-grove
python3 scripts/ocr-match.py --dir "$P/build" --tiers "$P/tiers.json" --engines both --stage ocr
python3 scripts/ocr-match.py --dir "$P/build" --tiers "$P/tiers.json" --engines both --stage match
```

- Tesseract reads TSV with `tesseract IMAGE stdout --psm 6 tsv`. RapidOCR/ONNX provides line-level text boxes. The default production matcher is Tesseract. Defaults are confidence floor `0.50`, candidate number pattern `\d{2,3}`, numeric range `1–999`, token/character validation thresholds `0.95/0.98`. A median digit height below 20 px triggers upscaling toward 24 px, capped at 3×. Predicted number/area text boxes are associated to polygon positions and duplicate assignments are flagged. Report thresholds are configuration values. Digit accuracy against ground truth is **unknown** for the native report.
- The native `out/hopkins-ocr/` report records both engines, Tesseract selected, median height 22 px, scale 1, **86 matched**, **15 duplicate**, **618 unmatched**, out of 719. It reports two manually measured road bands (60 ft/129 px and 40 ft/86 px), legacy 8% area tolerance, null area pass rate and a failed paint-out gate. Its exact original argv and reference rectangles are **unknown**. `docs/implementation/review-pack.md` documents `python3 scripts/ocr-match.py --dir out/hopkins-ocr --engines both --stage ocr` as a reproduction command.
- OCR outputs include `ocr.json`, `lot-ocr.json`, updated `lots.json` and `ingest-report.json`. Human review used `ocr-qa.html`, `label.html`, `labels_template.csv`, sheet crops and source-image cross-check evidence. The October wrapper's current separate `build/lots.json` has 719 unmatched rows.
- The SQL counts below are **hosted published provenance**, scoped to the active snapshot and counted separately from machine OCR. The 80 split children pending human review have **zero single stored numeric candidates**. The separate status `ocr-match-pending-human-review` has zero rows in this snapshot. The duplicate count is eight rows with a duplicate flag. No repeated populated candidate or verified numeric value was found in the active rows.

| Printed-number status in active outline provenance | Count | Details |
| --- | ---: | --- |
| Verified | 80 | `source-image-cross-checked`, all on selectable plots |
| Candidate pending review | 80 | `split-child-pending-human-review`; all lack a single numeric candidate |
| Ambiguous | 2 | `source-image-ambiguous-multiple-lots` |
| Duplicate | 8 | `duplicate-ocr-token-pending-human-review` |
| None | 605 | `no-unique-source-match`; 584 plots and 21 non-plot shapes |
| **Total** | **775** | **80 of 754** selectable plots have a verified printed number |

### 7. Manual correction workspace

`CorrectionWorkspacePage.tsx` and `src/lib/correction/` store browser-local, scoped correction drafts and recovery data. They carry detection/source hashes, original and replacement coordinates, vertices, split lineage, evidence, suggested labels, review statuses and approvals. The workflow exports JSON/CSV and recovery artifacts. The raw detection records remain separate. `out/hopkins-ocr/local-corrections.json` is a reviewed data manifest. The scripts below encode preselected Hopkins IDs, constraints or thresholds. They make data and QA artifacts from inspected inputs.

| Stage and command entry point | Inputs, action and outputs | Manual evidence |
| --- | --- | --- |
| `node scripts/build-hopkins-demo-correction-manifest.mjs` | Reads native image, detector rows and selected CV proposals. Checks fingerprints, creates 19 approved parent splits with 72 children, writes manifest revision 19 without overwriting an existing file. | Candidate selections came from reviewed Hopkins proposals. Original shell log **unknown**. |
| `node scripts/apply-hopkins-five-plot-finetunes.mjs` | Requires revision 19 and the expected source/detection hashes. Adds fixes for L-048, L-137, L-156, L-184 and L-235, adjusts L-058's covered geometry and records two supersessions. Backs up the prior manifest and produces revision 24, with 22 parents and 80 children. | Owner-reviewed geometry and overlap decisions are recorded in the release plan. Original shell log **unknown**. |
| `node scripts/apply-hopkins-lot-finetunes.mjs` | Reads 11 source-bound proposals. Applies nine for L-365, L-338, L-337, L-505, L-504, L-444, L-506, L-020 and L-011. Produces revision 33 and a prior-manifest backup. L-258 and L-363 remain unresolved in that pass. | Proposal adoption was manual. Original shell log **unknown**. |
| `node scripts/slice16-hopkins-overlap.mjs` | Reads native detection polygons, compares positive interior overlaps while allowing shared edges, and writes `out/slice16-hopkins-overlap-report.json`. Evidence records 258,121 pairs tested, 697 bounding-box candidates and 14 strict interior intersections. | QA findings and priority review queue. It makes zero coordinate edits. Command is documented in `docs/implementation/overlap-review.md`. |

A PDF-only rebuild regenerates color-segmented outlines and OCR guesses. Reviewed splits, redraws, suppressions, corrected printed-number associations and park kinds depend on the retained source-bound manifests and package. Stable IDs and any Admin-saved plot content depend on the package and database data. Those changes cannot be reconstructed from the raw detector or printed price card alone.

### 8. Background image

| Artifact | Verified settings and size |
| --- | --- |
| Native staged asset | `out/hopkins-ocr/masterplan_background.webp` is 5700 × 4800 px, lossy VP8 WebP, **1,868,498 bytes**, SHA-256 `d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be`. It retains the full native dimensions and the original printed price card. The exact original exporter command, quality, chroma options and any pre-encoding pixel operations are **unknown**. |
| Oct 12 wrapper output | `tenants/hopkins-grove/build/masterplan_background.webp` is 3000 × 2526 px, **804,702 bytes**. Builder defaults are initial quality `80`, max width `3000`, 10 MiB maximum. It calls `cwebp -q 80 .tmp-extract.png -o masterplan_background.webp` with resolved paths, then uses Pillow LANCZOS and WebP quality 80/method 6 when the conversion exceeds the width cap. The output has the expected width-cap dimensions. It can retry at lower quality or width if needed. |
| Wrapper preview | `masterplan_preview.webp`, 1600 × 1347 px, **311,168 bytes**, Pillow quality 78. |
| Hosted copies | Private `project-map-packages/<tenant>/<project>/<phase>/<full SHA>.webp` and public `project-map-public/<tenant>/<project>/<phase>/maps/hopkins-d82e5880371e8de7.webp` both report **1,868,498 bytes**. The public SVG references the latter. |

The December standalone crop is frontend framing of a full-size image and overlay. Coordinates are fit with a shared view box. It does not crop or re-encode the staged WebP asset. The local build log, manifest, file type and Storage metadata establish the table above. Final native-encode arguments are **unknown**.

### 9. Packaging, upload, revisions and review

The version-1 `wamule-map-package` JSON carries `dataset_id`, title, package revision, source metadata/digest, canvas bounds and background metadata, category records and outline records (stable keys, kind, polygon, optional editorial fields and provenance). The portable package can include base64 image bytes. The background is stored separately by its scoped SHA-based filename. The stage RPC strips embedded bytes from persisted JSON. The source can be prepared offline, and the repository's `scripts/run-tenant-walkthrough.mjs` supplies an example authenticated Storage upload followed by `stage_project_map_package(tenant, project, phase, package, background_path)`. A generic operator-facing importer or external Map Studio editor that assembles a new package from arbitrary PDF detections is **unknown** in the inspected deployed tree. Maps provides the publisher for an already staged package.

| Storage/table | Role in import and publication |
| --- | --- |
| `project-map-packages` bucket | Content-addressed background in the assigned workspace. Shared private review uses the link endpoint and streamed asset. |
| `project_map_packages` | Scoped package/revision JSON, dataset ID, digest, background path, snapshot ID and published timestamp. |
| `map_feature_snapshots` | Scoped snapshot version, active flag, outline count and source/correction fingerprints. |
| `map_feature_identities`, `map_features` | Stable per-scope identity and per-snapshot geometry, kind, flags, source labels and provenance. |
| `project_plot_content`, `project_lot_tiers` | Scoped editable plot details, parcel linkage and project-wide category records. Revision import preserves existing editorial rows. |
| `project-map-public`, `masterplan_versions` | Separate public asset and active image-version settings used by the deployed public path. |

The staging RPC validates scope, package structure, unique keys and numbers, geometry, the uploaded background object and exact package digest. It stages a private snapshot. Map Review loads a scoped package and paginates its outlines. The publish UI counts every reviewed outline and can hand off an exact package ID to Maps. In the checked schema `review_project_map_package` sets the reviewed marker; the publish RPC rejects a package with any unreviewed feature, locks the phase, checks the expected current snapshot and explicit replacement, then deactivates the old snapshot and makes the reviewed one active/public. The previous package and snapshot remain as history.

| Published Hopkins package | Database evidence |
| --- | --- |
| Revision 3 | Package `9db38ced-822f-5c48-9688-cc82c8a5956e`, snapshot v3 `3269255a-646e-56a1-a776-ecc2ddebc389`, 775 outlines, historical. Published 2026-11-11 00:17:55 UTC. Its source is named “Hopkins Grove reviewed revision 2” with digest `d9243c9b8cbe140df365f569c85246c4f738f881be528fe524e515c82cfc321a`. Snapshot provenance points to the earlier correction manifest revision 24. The stored sequence identifies r3 as a successor to reviewed r2. The original command, uploader workflow and rationale for choosing revision number 3 are **unknown**. |
| Revision 4 | Local delta reclassifies 4 park and 10 unresolved reserve outlines. No revision-4 row appeared in the scoped staging package query. |
| Revision 5 | Package `226e82c4-a0c0-49ea-9b9e-d19d81fe8709`, active snapshot v4 `5e9e7fab-dc5f-462a-8490-9af003aa3cbf`, 775 outlines. Published 2026-12-02 20:37:01 UTC. The r5 delta adds 7 reserve classifications on top of r4. Package digest `d8454a50062ff7278750a0a18b11b680782d10e0d85fe1549572aa44aea3cebe`. |

Local inputs include `/tmp/hopkins-revision-3-core.json` and the generated `/tmp/hopkins-grove-open-space-revision-{4,5-l085}.wamule-map.json`. The checked revision script's equivalent command shape is below. The original shell invocation that produced those files and the exact hosted upload/publish operator command are **unknown**. Both stored revisions cite the same reviewed revision-2 source.

```sh
node scripts/revise-hopkins-map-package.mjs --delta map-input/hopkins-grove-open-space-revision-4.json \
  --input revision-3.wamule-map.json --background masterplan_background.webp --output revision-4.wamule-map.json
node scripts/revise-hopkins-map-package.mjs --delta map-input/hopkins-grove-open-space-revision-5.json \
  --input revision-4.wamule-map.json --background masterplan_background.webp --output revision-5.wamule-map.json
```

[Stage and publish schema](https://github.com/edmundciego/wamule-bz/blob/ea373325122b9a0b4a93e09b069e67a00ec8bafa/supabase/migrations/20261019194346_map_studio_packages_and_project_plot_content.sql) · [Revision identity guard](https://github.com/edmundciego/wamule-bz/blob/ea373325122b9a0b4a93e09b069e67a00ec8bafa/supabase/migrations/20261202032340_preserve_hopkins_map_revision_identity.sql)

### 10. Parcel import and Map Studio publication

| Path | Input and source of record | Hopkins state |
| --- | --- | --- |
| `scripts/publish-lots.mjs` | Legacy CLI reads generated `lots.json` and ingest report, scopes a parcel diff to tenant/project and supports dry-run. Apply creates/updates `parcels` with lot number, base price, polygon and ingest fields. Existing status and dimensions are retained. This is an inventory path. | Zero `parcels` exist in the Hopkins tenant/project scope inspected. Evidence of having run this CLI for the currently published Hopkins scope is **unknown**. |
| Map Studio package | `map_features` in the active, published package snapshot supply current map geometry and kinds. `project_plot_content.parcel_id` associates an outline identity with inventory. The revision-24 local snapshot importer documents a geometry-only import. | There are 775 plot-content rows and zero parcel links. The public experience mode is `demo`. |

Map geometry is canonical for the published package. Actual sellable inventory, lot numbers, availability and effective sale prices come from `parcels` and its tier data. The geometry-only import and current zero-parcel scope account for the zero links. Linking requires a reviewed map identity, an actual parcel in the same tenant/project/phase, an authorized scoped update of `project_plot_content.parcel_id`, and its current content revision. `save_project_plot_content` exposes this field and the schema validates the parcel scope. The public sales path also requires the published phase and eligible parcel review state. A deployed bulk match or automatic linking by the printed number is **unknown**.

### 11. Recent map changes

| Fix | Where it was implemented | Observed result |
| --- | --- | --- |
| Parks and reserves | Package data in `map-input/hopkins-grove-open-space-revision-{4,5}.json`. `reviseHopkinsMapPackage` checks source image, dataset, original plot number and stable key before updating kinds. Eligibility rules in the shared frontend predicate, `get-public-lots`, inquiry/application handlers and SQL reject non-plot selections. | 4 `common_area`, 17 `amenity`, 754 `demo_plot`. Geometry and stable keys remain. The 17 reserve geometries are provisional pending source confirmation. Old provenance can still identify a sampled tier. |
| Framing | Hopkins-only `standaloneHopkins` with 5700/4800 aspect, overview zoom 1.065, centered view box, phone controls outside the plan. | Live full native WebP remains in use and the price-card mask is still rendered at overview. |
| Price-group overview | Hopkins-specific fills from the bundled reference catalogue. The signed-out standalone raster uses opacity 0.34 below the printed-plan threshold. Tier overlay fill opacity is 0.92 in that interval. At zoom ≥3.5 the opaque plan returns and the simplified fill goes transparent. | Seven price groups. Park and reserve shapes have neutral fills and separate outline styles. Local alternative opacity/palette changes described in §1 were outside the locked deploy. |
| Printed labels and inquiry reference | Verified numbers come from source-image cross-check provenance. Frontend shows eligible SVG numbers at zoom ≥1.565 below the printed-plan threshold when the text fits. The detail card and form keep the verified number where available. | Unverified outlines can say “Map plot” while retaining a stable feature ID in inquiry flow. The number printed under the overlay can differ from the generated `demo_label`. |

## C. Data and code touchpoints

### 12. Number, group, price and color storage

| Layer | Plot number / identity | Group, price and color |
| --- | --- | --- |
| Original plan and prototype | Printed plot number and area are raster pixels. Early proof-of-concept layout stores SVG outlines with generated references. | Printed price card and fill colors are part of the raster. `map-input/developments.json` selects a development profile and builder inputs. |
| Detector and OCR files | `lots.json.lot_number` is the generated `L-###` ID. `printed_lot_number`, `match_status` and `printed_area_sqm` are detector/OCR output. `ocr.json` and `lot-ocr.json` record text/position and assignments. Correction manifests record selected originals and child IDs. | Detector `tiers.json` stores sampled RGB, display swatch, tolerance and reference amount. Generated `lots.json.tier_key` and `price` are copied from the detector catalogue. The QA viewer paints those groups. |
| Immutable staging package | Package JSON stores source `plots[].key`, optional `number`, `kind` and polygon. `map_feature_identities` maintains the stable scope key; `map_features.demo_label` is a display reference. `map_features.provenance` holds OCR status/candidate, verified number and source detection lineage. | Package `categories[]` can carry key, label, color, price cents, currency and basis. `plots[]` may carry category and per-plot price. `map_features.provenance.source_tier_key` and `source_tier_status` record the Hopkins source classification. |
| Editable map content | `project_plot_content.plot_number` is the staff-editable number. The 775 current rows carry editorial numbers, independent of the 80 verified printed numbers. `parcel_id` joins a stable identity to inventory. | `project_plot_content` stores `category_key`, `price_cents`, `currency`, `price_basis` and area metadata. All 775 inspected `price_cents` values are null. `save_project_plot_content` and `save_project_map_category` are scoped RPCs. |
| Project and legacy tiers | Group lookup keys are project- or tenant-scoped. | `project_lot_tiers` stores tier key, label, price cents, corner premium, color, currency/basis and `map_price_is_set`. Hopkins has seven active rows, each price 0, corner premium 0, currency/basis null and `map_price_is_set=false`. `lot_tiers` holds tenant-level compatibility tiers; Hopkins had zero rows. The inspected `TierCatalogManager.tsx` edits `lot_tiers`. |
| Parcel inventory | `parcels.id`, `lot_number`, `map_polygon`, `status`, `phase_id`, `masterplan_version_id` and `needs_review`. Stable public lot references are generated by `_shared/public-lot-reference.ts`. | `parcels.tier_key`, `base_price`, `price_override_cents`, `is_corner`. SQL `parcel_effective_price_cents` and the Edge equivalent use override, then tier price plus applicable corner premium, then rounded base price × 100. `ParcelDrawer.tsx` displays/edits parcel fields. |
| Published package projection | `get_published_project_map_package` can present joined parcel or editorial plot numbers, category and area from scoped rows. | Its SQL computes price from the linked parcel when present, else editorial price or an explicitly set project category price. This is a separate schema projection from the main demo path below. |
| Live Hopkins demo and forms | `get-public-lots` exposes stable feature ID, generated display reference and allowed source values for eligible Hopkins plots. The frontend's `publicHopkinsPrintedNumber` accepts the verified status and a 1–5 digit string. The demo object leaves the inventory `lot_number` blank. | `map-input/hopkins.tiers.json` is the bundled reference catalogue. `referencePlotPricing.mjs` resolves the group, label, amount, basis and optional BZD 2,500 corner premium when independently verified. The demo map sets `is_corner=false`. `PublicLotMap.tsx` and `PublicApplicationForm.tsx` consume this catalogue. |
| Intake and staff display | `PublicInquiryModal.tsx`, `publicApplicationPlots.ts`, the public forms and shared handlers transport scoped feature/lot references. `ApplicationsPage.tsx` has a Hopkins-specific source-plan label for an identified outline. An inquiry's selected feature reference can be looked up even when the display says “Map plot.” | The demo price is reference display data. The linked inventory price calculation is separate. No verified field authorizes a sale by itself. |

The deployed Hopkins price guide reads the public plan-derived amounts below. The PDF prints a dollar sign; BZD is the configured reference currency. The two Access Road entries have the same printed label and different colors and prices. Owner confirmation of their intended names and values is **unknown**.

| Key | Label | Reference amount (BZD) | Unit shown by catalogue | Map fill |
| --- | --- | ---: | --- | --- |
| standard | Standard Interior | 25,000 | Per quarter acre | `#fff798` |
| premium | Premium Interior | 30,000 | Per quarter acre | `#f6cabb` |
| boulevard | Premium Boulevard | 35,000 | Per quarter acre | `#12ff00` |
| creek | Creekview / Reserve | 35,000 | Per quarter acre | `#19d3e8` |
| orange | Access Road (1/2 Acre) | 60,000 | Per half acre | `#ffa319` |
| purple | Access Road (1/2 Acre) | 50,000 | Per half acre | `#a56ae6` |
| red | Highway Front | 125,000 | **unknown** in printed legend | `#e0241d` |

Appendix 2 indexes literal `hopkins-grove` references and helper callers at `ea37332`. Runtime gates include the identity helper, public routes and branded loading, standalone map framing and banner, homepage phase picker, demo source projection, reference pricing in map/application components, Applications staff wording and a tenant theme preset. Setup and evidence-only branches also appear in the index. The staging package's reserve dataset guard keys separately on dataset and scope IDs.

### 13. Public render path

1. `App.tsx` routes signed-out embeds, shared project URLs and verified hostnames. `PublicHostRoute` and `PublicExperienceRoute` resolve the tenant/project/phase experience via `get-public-site-experience`. Scoped shared routes can carry their explicit slugs. Hopkins's recognized map route uses “Loading Hopkins Grove map…”.
2. `EmbeddableMapPage` renders `PublicLotMap`; homepage widgets also use the public map component. The shared embed's `phase=initial` selects the Initial phase, `view=tier` sets the color view and `demo=1` enables the pitch banner. The backend resolves an active phase and requires that its active snapshot has a published package.
3. `get-public-lots` reads public active demo `map_features`, recorded area from visible `project_plot_content`, and allowlisted Hopkins provenance. For sales it looks up visible content links, loads reviewed same-scope parcels and project tiers, with the legacy tier fallback only for the default project when there are no project tier rows. The image URL comes from scoped active `masterplan_versions` and can fall back to legacy settings for a default project.
4. The frontend aligns the full image and percent-coordinate overlays. It prefers the full image when provided and uses the preview URL as fallback. It paints plot colors, park/reserve geometry, fitted SVG text when eligible, selection highlight/double outline and a 14px non-scaling transparent hit stroke for small plots. At the captured overview no fitted plot text rendered. The selected details are HTML. Preview and correction layouts can auto-zoom on polygon selection. Search and the explicit zoom action have their own paths.
5. `HOPKINS_PRINTED_PRICE_CARD` is a non-interactive rounded SVG rectangle. It uses x `3.5`, width `20.1`, y `0.579 × viewBoxH`, height `0.384 × viewBoxH`, radii `2.3` and `0.013 × viewBoxH`. It is drawn in the Hopkins simplified standalone view and in the hosted non-standalone Hopkins view. Its fill is `hsl(var(--muted))`. The header fallback logo renders a cropped SVG view of the same raster at `3950 1360 1010 425`. The full-resolution image itself retains the printed logo, labels and card. The park style uses `#d6d3cd` with 0.84/0.52 opacity and neutral stroke; reserves use `#e4e0d8` with 0.64/0.28 and a dashed outline. Both remain noninteractive.

[Public map component](https://github.com/edmundciego/wamule-bz/blob/ea373325122b9a0b4a93e09b069e67a00ec8bafa/src/components/public/PublicLotMap.tsx) · [Public map function](https://github.com/edmundciego/wamule-bz/blob/ea373325122b9a0b4a93e09b069e67a00ec8bafa/supabase/functions/get-public-lots/index.ts)

## D. Repeatability

### 14. New tenant from a fresh PDF

This is the workflow supported by the inspected local tools and deployed package contract. The October manifest has **97.683 seconds** of machine time for the combined extraction, polygon detection, raster conversion, validation and OCR, for this source and machine. It has no per-stage duration breakdown. A complete fresh-tenant PDF-to-published-map time is **unknown**.

| Step | Automated and manual work | Timing evidence | Hopkins dependency |
| --- | --- | --- | --- |
| 1. Establish destination and intake | Tenant Admin prepares the tenant, project, active phase, permissions and public mode. Locally run `node scripts/tenant-init.mjs --slug <tenant-slug> --name "<tenant name>"`. Manually confirm source file, page/image index, reference numbering, ownership, status definitions and palette. The CLI creates tenant scaffolding. | **unknown** | Generic scaffolding. Hopkins source and anchors are different input data. |
| 2. Inspect and detect | Inspect via `pdfinfo`, `pdfimages -list`, `pdffonts`; place approved source under `tenants/<tenant-slug>/source/` and configure its `tiers.json`. Run `node scripts/tenant-build.mjs --slug <tenant-slug> --source 'source/<file>.pdf'`. Set explicit count bounds/work settings as appropriate because defaults are calibrated to Hopkins. Inspect QA overlay for framing/alignment, missed lots, mergers and non-lots. | Part of the single 97.7 s observed machine run. Step time **unknown**. | Generic color classifier and builder, with Hopkins-calibrated defaults. |
| 3. OCR and attributes | Builder runs OCR/match stages. Manually check source labels, ambiguity, duplicate assignments, areas and park classifications. Verified geometry and a documented scale are needed if converting pixels to area. | Part of the machine run. Manual time **unknown**. | Generic OCR engine. Hopkins benchmark helpers and source-name/tier presentation are specialized. |
| 4. Correct and review | Keep immutable source/detection inputs. Inspect and edit polygons via the correction workspace/export, or supply reviewed geometry externally. Preserve stable keys and decision history. Existing Hopkins correction scripts encode approved source-specific splits and supersessions. | **unknown** | The Hopkins manifest builders, overlap checks and revision deltas do not generalize to a new drawing. The reviewed end-to-end generic correction import path is **unknown**. |
| 5. Prepare background and assemble a package | Node/Python builder emits the raster, previews and alignment artifacts. A version-1 Map Studio package requires reviewed outlines, categories, source metadata, stable keys and background digest. Source shows a programmatic synthetic uploader and Hopkins revision script. A verified one-command fresh PDF → uploadable package assembler for any tenant is **unknown**. | Raster time part of machine run. Assembly time **unknown**. | Revision script/deltas fix the Hopkins dataset. Package format and scoped stage RPC are shared. |
| 6. Upload, sign off and publish | Authorized user uploads background under the workspace/digest path and stages the package. Review all outlines, select the exact draft in Map Review/Maps and confirm replacement of the active snapshot. Verify signed-out embed and, where applicable, linked inventory. | **unknown** | Package gates and scoped frontend are shared. Hopkins logo framing, reference pricing and source-number rules are special cases. |
| 7. Connect saleable inventory | Independently create and validate same-phase parcels where inventory is desired. Set reviewed outline-to-parcel links; verify public lot references, prices and availability. | **unknown** | Shared scoped data model. Hopkins currently has zero links; no bulk matcher was verified. |

The local V1 execution record captured a 34.5-second synthetic browser replay. That number measures browser test time. It does not measure map production or staff review. The v2 Admin workflow starts with a previously prepared reviewed package.

### 15. AutoCAD DWG/DXF

The inspected local builder accepts PDF and raster image sources. A runnable DWG/DXF importer in the inspected repo or an external Map Studio converter was **unknown**. No CAD file was used in this audit.

With a CAD export that has closed plot boundaries, usable layers, units and identifiable text, native CAD vectors can replace image-index extraction for geometry and color-connected-component detection. CAD text entities or attributes can replace OCR for labels actually present and associated with plots. Explicit area attributes or closed geometry in known units can supply areas with a source basis. A drawing can represent roads, creek reserve and parks in distinct layers; those meanings depend on the source layer definitions. CAD coverage, label-to-boundary mapping and geometry still need verification. A public preview asset, package/schema validation, reviewer sign-off, phase publication, prices/status supplied from approved records and parcel links remain separate parts of the workflow.

## E. Evidence samples

The sample data below retain public plan numbers, areas where present, palette values, reference prices and polygon coordinates. No buyer inquiries, staff credentials, reviewer tokens or environment secrets are included.

### E1. Detection catalogue

Exact contents of `out/hopkins-ocr/tiers.json`. It is byte-identical to the private tenant `tenants/hopkins-grove/tiers.json` used by the recorded wrapper. The tracked runtime `map-input/hopkins.tiers.json` separately adds the reference currency, units, financing and corner-premium metadata described in §12.

```json
{
  "tenant": "hopkins-grove",
  "notes": "Tier catalogue for Hopkins Grove raster detection. `legend` is the display swatch from the PoC HTML; `fill` is the saturated map-polygon fill sampled from the extracted raster (fills render MORE saturated than legend swatches due to anti-aliasing/JPEG). Detection anchors on `fill` with per-tier RGB euclidean `tolerance`.",
  "tiers": {
    "standard": {
      "label": "Standard Interior",
      "price": 25000,
      "legend": "#f4e27a",
      "fill": "#fff798",
      "tolerance": 55
    },
    "premium": {
      "label": "Premium Interior",
      "price": 30000,
      "legend": "#f0c9bd",
      "fill": "#f6cabb",
      "tolerance": 55
    },
    "boulevard": {
      "label": "Premium Boulevard",
      "price": 35000,
      "legend": "#2fd32f",
      "fill": "#12ff00",
      "tolerance": 90
    },
    "creek": {
      "label": "Creekview / Reserve",
      "price": 35000,
      "legend": "#19d3e8",
      "fill": "#19d3e8",
      "tolerance": 80
    },
    "orange": {
      "label": "Access Road (1/2 ac)",
      "price": 60000,
      "legend": "#ffa319",
      "fill": "#ffa319",
      "tolerance": 70
    },
    "purple": {
      "label": "Access Road (1/2 ac)",
      "price": 50000,
      "legend": "#a56ae6",
      "fill": "#a56ae6",
      "tolerance": 70
    },
    "red": {
      "label": "Highway Front",
      "price": 125000,
      "legend": "#e0241d",
      "fill": "#e0241d",
      "tolerance": 80
    }
  }
}
```

### E2. Native OCR ingest-report summary

Selected fields from `out/hopkins-ocr/ingest-report.json`. The detector summary in §4 comes from the separate October build artifacts. The native report's 15 duplicate assignments also appear in the saved `lots.json` match statuses.

```json
{
  "ocr": {
    "engine": "tesseract",
    "engines_compared": [
      "rapidocr",
      "tesseract"
    ],
    "comparison": null,
    "digit_height_median": 22.0,
    "upscaled": {
      "applied": false,
      "factor": 1.0
    },
    "environment": {
      "parameters": {
        "upscale_rule": "median digit-box height < 20.0px -> factor 24/median capped 3.0x",
        "confidence_floor_default": 0.5,
        "area_tolerance_default": 0.08,
        "thresholds_default": {
          "token": 0.95,
          "char": 0.98
        }
      },
      "tesseract": "tesseract 5.5.1",
      "rapidocr_onnxruntime": "1.4.4",
      "onnxruntime": "1.23.2",
      "opencv-python": "5.0.0.93",
      "Pillow": "10.4.0",
      "numpy": "2.5.3"
    }
  },
  "matching": {
    "total": 719,
    "matched": 86,
    "match_rate": 0.1196,
    "duplicate_count": 15,
    "unmatched_rows_in_lots_json": 618,
    "per_tier": {
      "standard": {
        "lots": 159,
        "matched": 18,
        "area_ok": 0
      },
      "creek": {
        "lots": 10,
        "matched": 2,
        "area_ok": 0
      },
      "premium": {
        "lots": 358,
        "matched": 44,
        "area_ok": 0
      },
      "boulevard": {
        "lots": 146,
        "matched": 13,
        "area_ok": 0
      },
      "purple": {
        "lots": 18,
        "matched": 2,
        "area_ok": 0
      },
      "red": {
        "lots": 2,
        "matched": 0,
        "area_ok": 0
      },
      "orange": {
        "lots": 26,
        "matched": 7,
        "area_ok": 0
      }
    }
  },
  "area_validation": {
    "scale": {
      "references": [
        {
          "stated_ft": 60.0,
          "measured_px": 129.0,
          "axis": "x",
          "ft_per_px": 0.4651
        },
        {
          "stated_ft": 40.0,
          "measured_px": 86.0,
          "axis": "y",
          "ft_per_px": 0.4651
        }
      ],
      "ft_per_px": 0.4651,
      "method": "stated road widths divided by measured px widths; widest reference wins; median ratio is a cross-check only, never fed back into the scale"
    },
    "pass_rate": null,
    "median_ratio": null,
    "tolerance": 0.08,
    "outliers_redraw_queue": []
  },
  "open_space": null,
  "paint_out_gate": {
    "matched_ok": false,
    "area_ok": false,
    "manual_review_done": false,
    "pass": false,
    "manual_review_pending_count": 719
  }
}
```

### E3. Five detector/OCR rows

Unmodified rows from `out/hopkins-ocr/lots.json`, selected to match the source IDs of the five hosted examples. Generated `L-###` numbers, polygon coordinates, tier assignments and pending-review flags reflect the local build.

```json
[
  {"lot_number": "L-114", "tier_key": "boulevard", "price": 35000, "polygon_pct": [{"x": 12.9, "y": 31.95}, {"x": 13.65, "y": 31.53}, {"x": 20.4, "y": 31.77}, {"x": 20.5, "y": 31.95}, {"x": 20.05, "y": 32.36}, {"x": 13.25, "y": 32.36}], "confidence": 0.273, "needs_review": true, "source": "raster-auto", "printed_lot_number": null, "printed_area_sqm": null, "match_status": "unmatched", "area_status": "missing"},
  {"lot_number": "L-051", "tier_key": "premium", "price": 30000, "polygon_pct": [{"x": 24.0, "y": 19.71}, {"x": 24.15, "y": 18.76}, {"x": 26.0, "y": 19.06}, {"x": 25.8, "y": 20.25}, {"x": 24.0, "y": 19.83}], "confidence": 0.821, "needs_review": true, "source": "raster-auto", "printed_lot_number": "958", "printed_area_sqm": null, "match_status": "matched", "area_status": "missing"},
  {"lot_number": "L-001", "tier_key": "standard", "price": 25000, "polygon_pct": [{"x": 13.9, "y": 6.71}, {"x": 14.0, "y": 6.29}, {"x": 16.85, "y": 4.45}, {"x": 18.1, "y": 4.99}, {"x": 17.9, "y": 7.36}, {"x": 13.95, "y": 6.77}], "confidence": 0.92, "needs_review": true, "source": "raster-auto", "printed_lot_number": null, "printed_area_sqm": null, "match_status": "unmatched", "area_status": "missing"},
  {"lot_number": "L-039", "tier_key": "standard", "price": 25000, "polygon_pct": [{"x": 18.25, "y": 18.53}, {"x": 18.5, "y": 16.39}, {"x": 21.55, "y": 16.92}, {"x": 21.25, "y": 19.18}, {"x": 18.25, "y": 18.71}], "confidence": 0.865, "needs_review": true, "source": "raster-auto", "printed_lot_number": "994", "printed_area_sqm": null, "match_status": "matched", "area_status": "missing"},
  {"lot_number": "L-084", "tier_key": "boulevard", "price": 35000, "polygon_pct": [{"x": 13.05, "y": 31.06}, {"x": 13.65, "y": 25.48}, {"x": 14.05, "y": 24.88}, {"x": 16.3, "y": 24.88}, {"x": 16.85, "y": 25.3}, {"x": 20.05, "y": 31.06}, {"x": 20.05, "y": 31.47}, {"x": 13.25, "y": 31.47}], "confidence": 0.29, "needs_review": true, "source": "raster-auto", "printed_lot_number": null, "printed_area_sqm": null, "match_status": "unmatched", "area_status": "missing"}
]
```

### E4. Five hosted map feature rows

Actual `map_features` rows in active snapshot `5e9e7fab-dc5f-462a-8490-9af003aa3cbf`. The order is park L-114, verified Plot 958 / L-051, unverified L-001, ambiguous L-039, reserve L-084. The public display can suppress generated numbers and tiers where a row is ineligible. The returned row distinguishes the feature row UUID `id` from the public stable `identity_id`.

```json
[
  {
    "id": "e1721dd0-e3f5-4dc3-a47d-834392a37bd9",
    "tenant_id": "2cefb56f-b834-4d44-9177-e8abd8abc1c6",
    "project_id": "dde17305-2a89-4d58-8d59-c756880eba6b",
    "phase_id": "fbc1ae08-ef46-4d80-85f5-8e3a8d049116",
    "snapshot_id": "5e9e7fab-dc5f-462a-8490-9af003aa3cbf",
    "identity_id": "8f837dec-31dc-4ac7-a11d-14feb1a76029",
    "demo_label": "detection:L-114",
    "feature_kind": "common_area",
    "parent_feature_key": null,
    "source_detection_id": "L-114",
    "map_polygon": [
      {
        "x": 12.9,
        "y": 31.95
      },
      {
        "x": 13.65,
        "y": 31.53
      },
      {
        "x": 20.4,
        "y": 31.77
      },
      {
        "x": 20.5,
        "y": 31.95
      },
      {
        "x": 20.05,
        "y": 32.36
      },
      {
        "x": 13.25,
        "y": 32.36
      }
    ],
    "provenance": {
      "reviewed": true,
      "map_studio": true,
      "source_key": "detection:L-114",
      "label_status": "pending-unverified-demo-label",
      "reasoned_waiver": null,
      "source_tier_key": "boulevard",
      "geometry_exceptions": [],
      "parent_detection_id": null,
      "source_detection_id": "L-114",
      "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be",
      "proposal_fingerprint": null,
      "tier_catalogue_sha256": "ee9acfaf1383a6fb8831c2419d0e7ec4ac62f28c5b6345b693e56882b9ed159c",
      "detection_source_sha256": "f70084a8e7c9ba0ea2b0203bfbf4af678d3f09b60a712ec5b469f45ff08aafa0",
      "adopted_from_snapshot_id": "4d6d24f2-c31c-4854-b097-3b32e5c09d19",
      "correction_manifest_sha256": "0dc71884b13e11e71c597ea2d4bf3db801344d82ad07c438fe44926b14ba56fb",
      "correction_manifest_revision": 24,
      "source_printed_lot_number_status": "no-unique-source-match",
      "source_printed_lot_number_candidate": null,
      "original_detection_geometry_preserved_in_source_manifest": true
    },
    "is_active": true,
    "public_visible": true,
    "created_at": "2026-12-02 20:34:26.607108+00",
    "updated_at": "2026-12-02 20:34:26.607108+00"
  },
  {
    "id": "14e1ba5c-f3f2-4071-b748-ef3629ad00e4",
    "tenant_id": "2cefb56f-b834-4d44-9177-e8abd8abc1c6",
    "project_id": "dde17305-2a89-4d58-8d59-c756880eba6b",
    "phase_id": "fbc1ae08-ef46-4d80-85f5-8e3a8d049116",
    "snapshot_id": "5e9e7fab-dc5f-462a-8490-9af003aa3cbf",
    "identity_id": "8559448e-d372-46e2-96d7-eeb2f13f6be6",
    "demo_label": "Plot 060",
    "feature_kind": "demo_plot",
    "parent_feature_key": null,
    "source_detection_id": "L-051",
    "map_polygon": [
      {
        "x": 24,
        "y": 19.71
      },
      {
        "x": 24.15,
        "y": 18.76
      },
      {
        "x": 26,
        "y": 19.06
      },
      {
        "x": 25.8,
        "y": 20.25
      },
      {
        "x": 24,
        "y": 19.83
      }
    ],
    "provenance": {
      "reviewed": true,
      "map_studio": true,
      "source_key": "detection:L-051",
      "label_status": "pending-unverified-demo-label",
      "reasoned_waiver": null,
      "source_tier_key": "premium",
      "geometry_exceptions": [],
      "parent_detection_id": null,
      "source_detection_id": "L-051",
      "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be",
      "proposal_fingerprint": null,
      "tier_catalogue_sha256": "ee9acfaf1383a6fb8831c2419d0e7ec4ac62f28c5b6345b693e56882b9ed159c",
      "detection_source_sha256": "f70084a8e7c9ba0ea2b0203bfbf4af678d3f09b60a712ec5b469f45ff08aafa0",
      "adopted_from_snapshot_id": "4d6d24f2-c31c-4854-b097-3b32e5c09d19",
      "correction_manifest_sha256": "0dc71884b13e11e71c597ea2d4bf3db801344d82ad07c438fe44926b14ba56fb",
      "correction_manifest_revision": 24,
      "source_printed_lot_number_review": {
        "method": "visual-source-image-cross-check",
        "artifact": "artifacts/hopkins-source-accuracy-20261016/number-crosswalk.csv",
        "reviewed_at": "2026-10-16T00:51:31.9508+00:00",
        "review_scope": "Printed plan reading only; not legal/survey identity or sales eligibility.",
        "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be"
      },
      "source_printed_lot_number_status": "source-image-cross-checked",
      "source_printed_lot_number_verified": "958",
      "source_printed_lot_number_candidate": "958",
      "source_printed_lot_number_candidates_ambiguous": [],
      "source_printed_lot_number_status_before_review": "ocr-match-pending-human-review",
      "source_printed_lot_number_ocr_candidate_before_review": "958",
      "original_detection_geometry_preserved_in_source_manifest": true
    },
    "is_active": true,
    "public_visible": true,
    "created_at": "2026-12-02 20:34:26.607108+00",
    "updated_at": "2026-12-02 20:34:26.607108+00"
  },
  {
    "id": "50d944e6-ddba-4b54-b056-548e4e2f8503",
    "tenant_id": "2cefb56f-b834-4d44-9177-e8abd8abc1c6",
    "project_id": "dde17305-2a89-4d58-8d59-c756880eba6b",
    "phase_id": "fbc1ae08-ef46-4d80-85f5-8e3a8d049116",
    "snapshot_id": "5e9e7fab-dc5f-462a-8490-9af003aa3cbf",
    "identity_id": "86192087-b8ba-4c38-a7dc-efb152d98d21",
    "demo_label": "Plot 001",
    "feature_kind": "demo_plot",
    "parent_feature_key": null,
    "source_detection_id": "L-001",
    "map_polygon": [
      {
        "x": 13.9,
        "y": 6.71
      },
      {
        "x": 14,
        "y": 6.29
      },
      {
        "x": 16.85,
        "y": 4.45
      },
      {
        "x": 18.1,
        "y": 4.99
      },
      {
        "x": 17.9,
        "y": 7.36
      },
      {
        "x": 13.95,
        "y": 6.77
      }
    ],
    "provenance": {
      "reviewed": true,
      "map_studio": true,
      "source_key": "detection:L-001",
      "label_status": "pending-unverified-demo-label",
      "reasoned_waiver": null,
      "source_tier_key": "standard",
      "geometry_exceptions": [],
      "parent_detection_id": null,
      "source_detection_id": "L-001",
      "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be",
      "proposal_fingerprint": null,
      "tier_catalogue_sha256": "ee9acfaf1383a6fb8831c2419d0e7ec4ac62f28c5b6345b693e56882b9ed159c",
      "detection_source_sha256": "f70084a8e7c9ba0ea2b0203bfbf4af678d3f09b60a712ec5b469f45ff08aafa0",
      "adopted_from_snapshot_id": "4d6d24f2-c31c-4854-b097-3b32e5c09d19",
      "correction_manifest_sha256": "0dc71884b13e11e71c597ea2d4bf3db801344d82ad07c438fe44926b14ba56fb",
      "correction_manifest_revision": 24,
      "source_printed_lot_number_status": "no-unique-source-match",
      "source_printed_lot_number_candidate": null,
      "original_detection_geometry_preserved_in_source_manifest": true
    },
    "is_active": true,
    "public_visible": true,
    "created_at": "2026-12-02 20:34:26.607108+00",
    "updated_at": "2026-12-02 20:34:26.607108+00"
  },
  {
    "id": "52d5802b-3d7c-47ce-a218-95b22bd90304",
    "tenant_id": "2cefb56f-b834-4d44-9177-e8abd8abc1c6",
    "project_id": "dde17305-2a89-4d58-8d59-c756880eba6b",
    "phase_id": "fbc1ae08-ef46-4d80-85f5-8e3a8d049116",
    "snapshot_id": "5e9e7fab-dc5f-462a-8490-9af003aa3cbf",
    "identity_id": "47262a0a-6cca-4d20-b17f-f75a1ba04a60",
    "demo_label": "Plot 044",
    "feature_kind": "demo_plot",
    "parent_feature_key": null,
    "source_detection_id": "L-039",
    "map_polygon": [
      {
        "x": 18.25,
        "y": 18.53
      },
      {
        "x": 18.5,
        "y": 16.39
      },
      {
        "x": 21.55,
        "y": 16.92
      },
      {
        "x": 21.25,
        "y": 19.18
      },
      {
        "x": 18.25,
        "y": 18.71
      }
    ],
    "provenance": {
      "reviewed": true,
      "map_studio": true,
      "source_key": "detection:L-039",
      "label_status": "pending-unverified-demo-label",
      "reasoned_waiver": null,
      "source_tier_key": "standard",
      "geometry_exceptions": [],
      "parent_detection_id": null,
      "source_detection_id": "L-039",
      "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be",
      "proposal_fingerprint": null,
      "tier_catalogue_sha256": "ee9acfaf1383a6fb8831c2419d0e7ec4ac62f28c5b6345b693e56882b9ed159c",
      "detection_source_sha256": "f70084a8e7c9ba0ea2b0203bfbf4af678d3f09b60a712ec5b469f45ff08aafa0",
      "adopted_from_snapshot_id": "4d6d24f2-c31c-4854-b097-3b32e5c09d19",
      "correction_manifest_sha256": "0dc71884b13e11e71c597ea2d4bf3db801344d82ad07c438fe44926b14ba56fb",
      "correction_manifest_revision": 24,
      "source_printed_lot_number_review": {
        "method": "visual-source-image-cross-check",
        "artifact": "artifacts/hopkins-source-accuracy-20261016/number-crosswalk.csv",
        "reviewed_at": "2026-10-16T00:51:31.955634+00:00",
        "review_scope": "Printed plan reading only; not legal/survey identity or sales eligibility.",
        "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be"
      },
      "source_printed_lot_number_status": "source-image-ambiguous-multiple-lots",
      "source_printed_lot_number_verified": null,
      "source_printed_lot_number_candidate": null,
      "source_printed_lot_number_candidates_ambiguous": [
        "997",
        "994",
        "988"
      ],
      "source_printed_lot_number_status_before_review": "ocr-match-pending-human-review",
      "source_printed_lot_number_ocr_candidate_before_review": "994",
      "original_detection_geometry_preserved_in_source_manifest": true
    },
    "is_active": true,
    "public_visible": true,
    "created_at": "2026-12-02 20:34:26.607108+00",
    "updated_at": "2026-12-02 20:34:26.607108+00"
  },
  {
    "id": "042d40cb-0099-4a68-aeec-919c4e0f1006",
    "tenant_id": "2cefb56f-b834-4d44-9177-e8abd8abc1c6",
    "project_id": "dde17305-2a89-4d58-8d59-c756880eba6b",
    "phase_id": "fbc1ae08-ef46-4d80-85f5-8e3a8d049116",
    "snapshot_id": "5e9e7fab-dc5f-462a-8490-9af003aa3cbf",
    "identity_id": "79f5cc6b-b563-4f76-9ad8-04e74f6676af",
    "demo_label": "detection:L-084",
    "feature_kind": "amenity",
    "parent_feature_key": null,
    "source_detection_id": "L-084",
    "map_polygon": [
      {
        "x": 13.05,
        "y": 31.06
      },
      {
        "x": 13.65,
        "y": 25.48
      },
      {
        "x": 14.05,
        "y": 24.88
      },
      {
        "x": 16.3,
        "y": 24.88
      },
      {
        "x": 16.85,
        "y": 25.3
      },
      {
        "x": 20.05,
        "y": 31.06
      },
      {
        "x": 20.05,
        "y": 31.47
      },
      {
        "x": 13.25,
        "y": 31.47
      }
    ],
    "provenance": {
      "reviewed": true,
      "map_studio": true,
      "source_key": "detection:L-084",
      "label_status": "pending-unverified-demo-label",
      "reasoned_waiver": null,
      "source_tier_key": "boulevard",
      "geometry_exceptions": [],
      "parent_detection_id": null,
      "source_detection_id": "L-084",
      "source_image_sha256": "d82e5880371e8de7821650cf0d1c1e70e5dfac6091cca2db73a8de085f3241be",
      "proposal_fingerprint": null,
      "tier_catalogue_sha256": "ee9acfaf1383a6fb8831c2419d0e7ec4ac62f28c5b6345b693e56882b9ed159c",
      "detection_source_sha256": "f70084a8e7c9ba0ea2b0203bfbf4af678d3f09b60a712ec5b469f45ff08aafa0",
      "adopted_from_snapshot_id": "4d6d24f2-c31c-4854-b097-3b32e5c09d19",
      "correction_manifest_sha256": "0dc71884b13e11e71c597ea2d4bf3db801344d82ad07c438fe44926b14ba56fb",
      "correction_manifest_revision": 24,
      "source_printed_lot_number_status": "no-unique-source-match",
      "source_printed_lot_number_candidate": null,
      "original_detection_geometry_preserved_in_source_manifest": true
    },
    "is_active": true,
    "public_visible": true,
    "created_at": "2026-12-02 20:34:26.607108+00",
    "updated_at": "2026-12-02 20:34:26.607108+00"
  }
]
```

### E5. OCR status counts

The exact staging group counts underlying §6, with counts of rows that have a single numeric candidate and an explicit verified value. The grouping is by `feature_kind` plus `provenance.source_printed_lot_number_status` in the active snapshot.

```json
[
  {
    "feature_kind": "amenity",
    "printed_status": "no-unique-source-match",
    "rows": 17,
    "single_candidates": 0,
    "verified_field": 0
  },
  {
    "feature_kind": "common_area",
    "printed_status": "no-unique-source-match",
    "rows": 4,
    "single_candidates": 0,
    "verified_field": 0
  },
  {
    "feature_kind": "demo_plot",
    "printed_status": "duplicate-ocr-token-pending-human-review",
    "rows": 8,
    "single_candidates": 0,
    "verified_field": 0
  },
  {
    "feature_kind": "demo_plot",
    "printed_status": "no-unique-source-match",
    "rows": 584,
    "single_candidates": 0,
    "verified_field": 0
  },
  {
    "feature_kind": "demo_plot",
    "printed_status": "source-image-ambiguous-multiple-lots",
    "rows": 2,
    "single_candidates": 0,
    "verified_field": 0
  },
  {
    "feature_kind": "demo_plot",
    "printed_status": "source-image-cross-checked",
    "rows": 80,
    "single_candidates": 80,
    "verified_field": 80
  },
  {
    "feature_kind": "demo_plot",
    "printed_status": "split-child-pending-human-review",
    "rows": 80,
    "single_candidates": 0,
    "verified_field": 0
  }
]
```

## Appendix 1. Git and release inventory

The following name-status list compares `origin/main` at audit start with deployed `ea37332`. It lists source paths only. The original working checkout and private files were kept outside the Git pushes.

```text
M	e2e/shared-project-slug-routes.spec.ts
A	map-input/hopkins-grove-open-space-revision-4.json
A	map-input/hopkins-grove-open-space-revision-5.json
A	scripts/revise-hopkins-map-package.mjs
M	src/components/public/PublicApplicationForm.tsx
M	src/components/public/PublicInquiryModal.tsx
M	src/components/public/PublicLotMap.tsx
M	src/components/public/homepage/HomepageWidgets.tsx
M	src/index.css
A	src/lib/hopkinsMapPackageRevision.mjs
M	src/lib/publicApplicationPlots.ts
A	src/lib/publicProjectIdentity.d.mts
A	src/lib/publicProjectIdentity.mjs
M	src/lib/referencePlotPricing.d.mts
M	src/lib/referencePlotPricing.mjs
M	src/pages/public/EmbeddableMapPage.tsx
M	src/pages/public/PublicExperienceRoute.tsx
M	src/pages/public/PublicHostRoute.tsx
M	supabase/functions/get-public-lots/index.ts
M	supabase/functions/submit-hopkins-project-application/index.ts
M	supabase/functions/submit-public-inquiry/index.ts
A	supabase/migrations/20261202032329_guard_common_area_map_feature_eligibility.sql
A	supabase/migrations/20261202032340_preserve_hopkins_map_revision_identity.sql
A	test/common-area-map-feature-eligibility.test.mjs
M	test/get-public-lots.test.mjs
M	test/helpers/public-intake-fixture.mjs
A	test/hopkins-map-package-revision.test.mjs
M	test/inquiry-containment-runtime.test.mjs
M	test/public-application-intake-runtime.test.mjs
```

The presentation commits after `ea37332` were local at inspection. The alternate uncommitted opacity/mask patch was in a separate checkout. Those candidates and the dirty primary checkout were excluded from the recovery ref. The GitHub ref whose literal name is `staging` was not advanced or rewritten.

## Appendix 2. Hopkins slug checks and references

This index covers tracked frontend, backend, SQL, scripts, deployment config and input code, including functional checks, helper callers and documented fixture mentions. Search terms are literal `hopkins-grove`, the public identity/pricing helpers and Hopkins slug aliases. Binary images, private build outputs and test snapshots are outside the index. Line numbers refer to the deployed commit.

```text
map-input/developments.json:2:  "_readme": "Per-development registry for the interactive lot-map pipeline. Each development (a plat/map) belongs to exactly one tenant (an organizations.slug). Scripts accept --development <slug> and resolve tenant/source/tiers/out-dir from here, so Hopkins Grove lots can never be published into another tenant's account — and onboarding Sagana Heights (or any future plat) is one entry plus its tiers file. Explicit flags (--tenant/--source/--tiers/--out/--dir) override the registry, except a --tenant that conflicts with the registry is refused.",
map-input/developments.json:4:    "hopkins-grove": {
map-input/developments.json:6:      "name": "Hopkins Grove",
map-input/hopkins.tiers.json:2:  "tenant": "hopkins-grove",
map-input/hopkins.tiers.json:3:  "notes": "Tier catalogue for Hopkins Grove raster detection. `legend` is the display swatch from the PoC HTML; `fill` is the saturated map-polygon fill sampled from the extracted raster (fills render MORE saturated than legend swatches due to anti-aliasing/JPEG). Detection anchors on `fill` with per-tier RGB euclidean `tolerance`.",
scripts/assert-project-site-experience.sql:10:  ('c8200000-0000-4000-8000-000000000002', 'c8100000-0000-4000-8000-000000000001', 'hopkins-grove', 'Showcase Test', false, 'sales'),
scripts/audit-plot-counts.mjs:13: *   node scripts/audit-plot-counts.mjs --tenant wamule --dir ./out/hopkins-grove
scripts/audit-plot-counts.mjs:29:    node scripts/audit-plot-counts.mjs --development hopkins-grove`;
scripts/blind-sheet.py:418:    benchmark_id = "hopkins-grove-lot-number-benchmark-v1"
scripts/blind-sheet.py:524:        "# Hopkins Grove lot-number benchmark v1\n\n"
scripts/build-hopkins-demo-correction-manifest.mjs:30:const scope = { tenantSlug: "hopkins-grove", projectSlug: "map-review", phaseSlug: "default" };
scripts/build-hopkins-demo-correction-manifest.mjs:138:    note: "Owner authorized all accessible listed proposals for local Hopkins Grove demo use. This does not authorize a hosted release, canonical sales record, printed identity, price, availability, or publication.",
scripts/build-interactive-map.mjs:5: *   npm run map:build -- --tenant hopkins-grove \
scripts/build-interactive-map.mjs:8: *     --out ./out/hopkins-grove
scripts/build-interactive-map.mjs:42:    map-input/developments.json. E.g. --development hopkins-grove replaces
scripts/detect-lots.py:7:Method (calibrated on the Hopkins Grove PoC, 861 lots):
scripts/probe-production-map.mjs:15:const TENANT_SLUG = "hopkins-grove";
scripts/probe-production-map.mjs:94:    "Requires a verified tenants/hopkins-grove/build package and installed Chromium.",
scripts/probe-production-map.mjs:286:        package: "verified tenants/hopkins-grove/build output",
scripts/publish-lots.mjs:5: *   npm run map:publish -- --tenant hopkins-grove [--project phase-one] --dir ./out/hopkins-grove --dry-run
scripts/publish-lots.mjs:6: *   npm run map:publish -- --tenant hopkins-grove [--project phase-one] --dir ./out/hopkins-grove --apply
scripts/publish-lots.mjs:49:    node scripts/publish-lots.mjs --development hopkins-grove --dry-run
scripts/replay-fixtures/hopkins-workflow-precondition.sql:9:  'Hopkins Grove (Local Replay Fixture)',
scripts/replay-fixtures/hopkins-workflow-precondition.sql:10:  'hopkins-grove',
scripts/replay-fixtures/hopkins-workflow-precondition.sql:18:  'hopkins-grove',
scripts/replay-fixtures/hopkins-workflow-precondition.sql:19:  'Hopkins Grove project (Local Replay Fixture)',
scripts/replay-staging-migration-ledger.py:392:                      VALUES ('M2.4 isolated replay fixture','hopkins-grove',true)
scripts/replay-staging-migration-ledger.py:395:                        WHERE slug='hopkins-grove' AND is_active;
scripts/replay-staging-migration-ledger.py:398:                        WHERE tenant_id=tenant AND slug='hopkins-grove'
scripts/replay-staging-migration-ledger.py:402:                        VALUES (tenant,'hopkins-grove','M2.4 isolated replay fixture',false,'sales');
scripts/replay-staging-migration-ledger.py:405:                        WHERE tenant_id=tenant AND slug='hopkins-grove';
scripts/revise-hopkins-map-package.mjs:19:  ?? resolve(scriptDir, "../map-input/hopkins-grove-open-space-revision-4.json");
scripts/templates/lot-number-benchmark.html:7:<title>Hopkins Grove · Lot-number review</title>
scripts/templates/lot-number-benchmark.html:414:  download("hopkins-grove-lot-number-ground-truth-v1.json", JSON.stringify(buildGroundTruth(), null, 2) + "\n", "application/json");
scripts/templates/lot-number-benchmark.html:420:  download("hopkins-grove-labels.csv", buildCsv(), "text/csv;charset=utf-8");
scripts/verify-hopkins-demo-finetunes.mjs:36:const scope = { tenantSlug: "hopkins-grove", projectSlug: "map-review", phaseSlug: "default" };
scripts/verify-hopkins-lot-finetunes.mjs:30:const scope = { tenantSlug: "hopkins-grove", projectSlug: "map-review", phaseSlug: "default" };
src/components/public/PublicApplicationForm.tsx:9:import { hasHopkinsReferencePricing, hopkinsPriceUnit, resolveHopkinsReferencePrice } from "../../lib/referencePlotPricing.mjs";
src/components/public/PublicApplicationForm.tsx:120:  const showReferencePrices = pricing && hasHopkinsReferencePricing(plots.data?.map);
src/components/public/PublicLotMap.tsx:14:import { hasHopkinsReferencePricing, hopkinsPriceUnit, publicHopkinsPrintedNumber, resolveHopkinsReferencePrice } from "../../lib/referencePlotPricing.mjs";
src/components/public/PublicLotMap.tsx:304:              {HOPKINS_TIER_ORDER.filter((key) => hopkinsTierSource.tiers[key].group === group).map((key) => {
src/components/public/PublicLotMap.tsx:454:  const isHopkinsStandalone = standaloneHopkins && tenantSlug === "hopkins-grove" && projectSlug === "hopkins-grove";
src/components/public/PublicLotMap.tsx:669:                scope: localMapPreviewScope ?? { tenantSlug: "hopkins-grove", projectSlug: "map-review", phaseSlug: "default" },
src/components/public/PublicLotMap.tsx:687:          tenant: { name: "Hopkins Grove (preview)", slug: tenantSlug || "demo" },
src/components/public/PublicLotMap.tsx:692:          branding: { company_name: "Hopkins Grove (preview)", logo_url: "", short_description: "" },
src/components/public/PublicLotMap.tsx:727:        const hopkinsSourcePayload = responsePayload.tenant.slug === "hopkins-grove"
src/components/public/PublicLotMap.tsx:728:          && responsePayload.project?.slug === "hopkins-grove";
src/components/public/PublicLotMap.tsx:733:            const sourceTierKey = hopkinsSourcePayload && plotEligible && typeof feature.source_tier_key === "string"
src/components/public/PublicLotMap.tsx:749:              source_tier_status: hopkinsSourcePayload && typeof feature.source_tier_status === "string"
src/components/public/PublicLotMap.tsx:895:  const isHopkinsHostedMap = hasHopkinsReferencePricing(basePayload);
src/components/public/PublicLotMap.tsx:1086:  const mapHeaderTitle = isHopkinsStandalone ? payload?.project?.name ?? "Hopkins Grove" : mapTitle;
src/components/public/PublicLotMap.tsx:1356:    const containingIds = isHopkinsStandalone && mapPoint && typeof DOMPoint !== "undefined" ? ids.filter((id) => {
src/components/public/PublicLotMap.tsx:1776:        <p role="status" aria-live="polite" className="text-sm font-semibold text-muted-foreground">Loading Hopkins Grove map…</p>
src/components/public/PublicLotMap.tsx:1813:          <img src={mapHeaderLogo} alt={headerLogoAlt || "Hopkins Grove logo"} data-testid="hopkins-map-header-logo" className="mr-1 h-8 max-w-28 shrink-0 object-contain" />
src/components/public/PublicLotMap.tsx:1827:            <span className="max-w-full rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-semibold leading-4 text-foreground" aria-label="Hopkins Grove demo">
src/components/public/PublicLotMap.tsx:1903:                    : `${visibleParcels.length} matching ${correctionMapLayer ? (visibleParcels.length === 1 ? "detected polygon" : "detected polygons") : isHopkinsHostedMap ? (visibleParcels.length === 1 ? "plot" : "plots") : localPreviewMode || hostedDemoMap ? (visibleParcels.length === 1 ? "demo plot" : "demo plots") : (visibleParcels.length === 1 ? "lot" : "lots")}.`}
src/components/public/PublicLotMap.tsx:2374:                aria-label={correctionMapLayer ? "Detected polygons on the map" : localPreviewMode ? "Hopkins Grove demo plots" : isHopkinsHostedMap ? "Hopkins Grove plots" : "Lots on the map"}
src/components/public/PublicLotMap.tsx:2833:                      <dt className="text-muted-foreground">{isHopkinsStandalone ? "Reference price from the Hopkins Grove plan." : "Reference price · not saleable inventory pricing"}</dt>
src/components/public/homepage/HomepageWidgets.tsx:5:import { isHopkinsPublicProject } from "../../../lib/referencePlotPricing.mjs";
src/components/public/homepage/HomepageWidgets.tsx:41:      {phases.length > 1 && !isHopkinsPublicProject(scope.tenantSlug, scope.projectSlug) ? (
src/lib/data.ts:43:  if (application.application_kind === "project_application") throw new Error("A Hopkins project application has no allocated parcel and cannot be approved as a lot purchase.");
src/lib/hopkinsDemoCorrections.ts:83:  if (!isRecord(raw) || raw.manifest_kind !== "wamule-hopkins-demo-correction-manifest" || raw.schema_version !== 1) {
src/lib/publicApplicationPlots.ts:5:import { hasHopkinsReferencePricing, publicHopkinsPrintedNumber } from "./referencePlotPricing.mjs";
src/lib/publicApplicationPlots.ts:56:      const hopkinsReferenceMap = hasHopkinsReferencePricing(body);
src/lib/publicProjectIdentity.d.mts:1:export function isHopkinsPublicProject(tenantSlug?: string, projectSlug?: string): boolean;
src/lib/publicProjectIdentity.mjs:2:export function isHopkinsPublicProject(tenantSlug, projectSlug) {
src/lib/publicProjectIdentity.mjs:3:  return tenantSlug === "hopkins-grove" && projectSlug === "hopkins-grove";
src/lib/referencePlotPricing.d.mts:10:export function isHopkinsPublicProject(tenantSlug?: string, projectSlug?: string): boolean;
src/lib/referencePlotPricing.d.mts:12:export function hasHopkinsReferencePricing(map?: {
src/lib/referencePlotPricing.mjs:1:import { isHopkinsPublicProject } from "./publicProjectIdentity.mjs";
src/lib/referencePlotPricing.mjs:3:export { isHopkinsPublicProject };
src/lib/referencePlotPricing.mjs:5:export function hasHopkinsReferencePricing(map) {
src/lib/referencePlotPricing.mjs:7:    && isHopkinsPublicProject(map.tenant?.slug, map.project?.slug);
src/lib/theme.ts:266:  ["hopkins-grove", {
src/pages/ApplicationsPage.tsx:486:                        const isHopkinsSourcePlan = workspace?.tenantSlug === "hopkins-grove" && workspace.projectSlug === "hopkins-grove";
src/pages/CorrectionWorkspacePage.tsx:201:        reviewFixture={params.get("fixture") === "synthetic" ? "synthetic" : "hopkins"}
src/pages/CorrectionWorkspacePage.tsx:224:        const reviewBase = reviewFixture === "synthetic" ? "/correction-review/synthetic/map" : "/correction-review/hopkins/map";
src/pages/CorrectionWorkspacePage.tsx:241:          tenant: reviewOnly ? (reviewFixture === "synthetic" ? "synthetic-map" : "hopkins-grove") : adapted.tenant,
src/pages/CorrectionWorkspacePage.tsx:251:          reviewTitle: reviewOnly ? (reviewFixture === "synthetic" ? "Synthetic map review · test fixture" : "Hopkins Grove map review") : undefined,
src/pages/CorrectionWorkspacePage.tsx:254:            ? reviewFixture === "synthetic" ? "/correction-review/synthetic/benchmark" : "/correction-review/hopkins/benchmark"
src/pages/CorrectionWorkspacePage.tsx:257:            ? reviewFixture === "synthetic" ? "wamule-map-renderer-synthetic-v1" : "hopkins-grove-lot-number-benchmark-v1"
src/pages/CorrectionWorkspacePage.tsx:261:          localMapPreviewScope: reviewOnly && reviewFixture === "hopkins" ? {
src/pages/CorrectionWorkspacePage.tsx:262:            tenantSlug: "hopkins-grove",
src/pages/CorrectionWorkspacePage.tsx:560:    benchmark_id: data.reviewBenchmarkId ?? "hopkins-grove-lot-number-benchmark-v1",
src/pages/CorrectionWorkspacePage.tsx:627:        const expectedBenchmarkId = data.reviewBenchmarkId ?? "hopkins-grove-lot-number-benchmark-v1";
src/pages/CorrectionWorkspacePage.tsx:707:    const key = correctionWorkspaceBenchmarkReviewStorageKey(manifest?.benchmark_id ?? "hopkins-grove-lot-number-benchmark-v1", manifestSha, data.phase);
src/pages/CorrectionWorkspacePage.tsx:1547:    const exportPrefix = data.reviewFixture === "synthetic" ? "wamule-synthetic-map-review-v1" : "hopkins-grove-lot-number-ground-truth-v1";
src/pages/CorrectionWorkspacePage.tsx:1592:    const filename = data.reviewFixture === "synthetic" ? "wamule-synthetic-map-review-labels.csv" : "hopkins-grove-labels.csv";
src/pages/SettingsPage.tsx:648:                    placeholder="hopkins-grove"
src/pages/public/EmbeddableMapPage.tsx:7:import { isHopkinsPublicProject } from "../../lib/publicProjectIdentity.mjs";
src/pages/public/EmbeddableMapPage.tsx:36:  const hopkinsProject = isHopkinsPublicProject(scope.tenantSlug, scope.projectSlug);
src/pages/public/EmbeddableMapPage.tsx:37:  const showHopkinsDemoBanner = hopkinsProject && searchParams.get("demo") === "1";
src/pages/public/EmbeddableMapPage.tsx:66:          <strong>Hopkins Grove demo.</strong>
src/pages/public/EmbeddableMapPage.tsx:67:          <span>Prices shown are reference prices from the Hopkins Grove PDF.</span>
src/pages/public/EmbeddableMapPage.tsx:89:        headerLogoAlt={scope.tenantSlug === "hopkins-grove" ? "Hopkins Grove logo" : undefined}
src/pages/public/PublicExperienceRoute.tsx:7:import { isHopkinsPublicProject } from "../../lib/publicProjectIdentity.mjs";
src/pages/public/PublicExperienceRoute.tsx:46:    {mapRoute && isHopkinsPublicProject(binding.tenantSlug, binding.projectSlug) ? "Loading Hopkins Grove map…" : "Loading public project information…"}
src/pages/public/PublicHostRoute.tsx:4:import { isHopkinsPublicProject } from "../../lib/publicProjectIdentity.mjs";
src/pages/public/PublicHostRoute.tsx:12:    (path[0] === "embed" && isHopkinsPublicProject(path[1], path[2]))
src/pages/public/PublicHostRoute.tsx:13:    || (path[0] === "p" && path[3] === "map" && isHopkinsPublicProject(path[1], path[2]))
src/pages/public/PublicHostRoute.tsx:24:    {isHopkinsStandalonePath ? "Loading Hopkins Grove map…" : "Resolving this project…"}
supabase/functions/_shared/hopkins-project-application-contract.mjs:74:  if (refs.some((ref) => typeof ref !== "string" || !UUID_PATTERN.test(ref))) return { error: "Choose map outlines from the Hopkins project map." };
supabase/functions/_shared/hopkins-project-application-contract.mjs:77:  if (body.legal_notice_acknowledged !== true) return { error: "Please acknowledge the Hopkins project notice." };
supabase/functions/get-public-lots/index.ts:243:    const includeHopkinsSource = organization.slug === "hopkins-grove" && project.slug === "hopkins-grove";
supabase/functions/get-public-lots/index.ts:270:              : featureKind === "amenity" && includeHopkinsSource ? "Map area"
supabase/functions/get-public-lots/index.ts:283:          const tierKey = typeof provenance.source_tier_key === "string" && HOPKINS_SOURCE_TIER_KEYS.has(provenance.source_tier_key)
supabase/functions/project-map-review-link/index.ts:256:  const templateId = rawTemplate === "hopkins-project" ? "hopkins-project" : "wamule-classic";
supabase/functions/submit-hopkins-project-application/index.ts:51:      : "Hopkins Grove applications are temporarily unavailable." }, status);
supabase/migrations/20260921000000_lot_tiers_and_parcel_extensions.sql:3:-- Turns the one-off Hopkins Grove raster ingest into a repeatable,
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:20:  if (select count(*) from public.organizations where slug='hopkins-grove' and is_active) <> 1
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:21:    or (select count(*) from public.projects p join public.organizations t on t.id=p.tenant_id where t.slug='hopkins-grove' and p.slug='hopkins-grove') <> 1
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:22:    or (select count(*) from public.development_phases ph join public.projects p on p.id=ph.project_id and p.tenant_id=ph.tenant_id join public.organizations t on t.id=ph.tenant_id where t.slug='hopkins-grove' and p.slug='hopkins-grove' and ph.slug='initial' and ph.is_active) <> 1 then
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:38:  'public_notice_text', 'This is a Hopkins Grove project application for staff review. It does not reserve, allocate, or purchase a parcel, confirm availability, or create ownership rights. Map outline preferences identify areas of interest only; they are not saleable parcels or assigned lots.',
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:39:  'application_acknowledgment_text', 'I understand that my application is submitted for project-team review only. Any map outlines I select are preferences, not an assigned lot or a promise of sale. Submitting this form does not create a purchase agreement or guarantee an outcome. I consent to Ceiba Realty & Development using the information I provide to review and respond to this Hopkins Grove application.',
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:42:  'default_confirmation_message', 'Your Hopkins Grove project application was received for staff review. No parcel or map outline has been assigned.',
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:48:join public.projects p on p.tenant_id=t.id and p.slug='hopkins-grove'
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:50:where t.slug='hopkins-grove' and t.is_active
supabase/migrations/20261016054341_hopkins_project_application_workflow.sql:285:    'Hopkins Grove project application submitted for staff review.',
vite.config.ts:45:          if (fixture.route === "/demo-hopkins-map"
```
