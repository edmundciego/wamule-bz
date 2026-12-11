import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, normalize, resolve } from "node:path";
import { createSyntheticReviewManifest } from "./e2e/fixtures/map-review-synthetic/create-manifest.mjs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const FIXTURE_MIME: Record<string, string> = {
  ".json": "application/json",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".html": "text/html",
  ".js": "text/javascript",
};

/**
 * Serves map fixtures in dev only (`apply: "serve"` — `vite build` never runs
 * this, so no fixture file can reach dist/). `/demo-hopkins-map` defaults to
 * the committed Hopkins preview fixture; set WAMULE_HOPKINS_MAP_DIR=out/hopkins-ocr
 * for the high-resolution, source-aligned local Hopkins review map.
 */
function e2eFixturePlugin(): Plugin {
  return {
    name: "e2e-fixture",
    apply: "serve",
    configureServer(server) {
      const root = server.config.root;
      const fixtures = [
        {
          route: "/demo-map",
          dir: resolve(root, process.env.E2E_FIXTURE_DIR ?? "e2e/fixtures/synthetic"),
        },
        { route: "/demo-hopkins-map", dir: resolve(root, process.env.WAMULE_HOPKINS_MAP_DIR ?? "e2e/fixtures/hopkins") },
      ];
      for (const fixture of fixtures) {
        const prefix = fixture.dir.replace(/\\/g, "/");
        server.middlewares.use(fixture.route, (req, res, next) => {
          if (!req.url || req.method !== "GET") return next();
          const file = normalize(join(fixture.dir, decodeURIComponent(req.url.split("?")[0]))).replace(/\\/g, "/");
          if (file !== prefix && !file.startsWith(`${prefix}/`)) {
            res.statusCode = 403;
            res.end();
            return;
          }
          if (fixture.route === "/demo-hopkins-map"
            && req.url.split("?")[0] === "/local-corrections.json"
            && !existsSync(file)) {
            res.statusCode = 404;
            res.setHeader("Content-Type", "application/json");
            res.end("{}");
            return;
          }
          if (!existsSync(file) || !statSync(file).isFile()) return next();
          const ext = file.slice(file.lastIndexOf(".")).toLowerCase();
          res.setHeader("Content-Type", FIXTURE_MIME[ext] ?? "application/octet-stream");
          createReadStream(file).pipe(res);
        });
      }
    },
  };
}

/**
 * Serves the slice-1 correction workspace (correction-workspace/correct.html)
 * at /correct/ and its data directory at /correct/data/ in dev only
 * (`apply: "serve"` — never built, never in dist/). Default data is the
 * committed tiny fixture e2e/fixtures/correction; local-only runs against
 * real pipeline output: CORRECTION_DATA_DIR=out/hopkins-ocr.
 */
function correctionWorkspacePlugin(): Plugin {
  return {
    name: "correction-workspace",
    apply: "serve",
    configureServer(server) {
      const root = server.config.root;
      const appDir = resolve(root, "correction-workspace");
      const dataDir = resolve(root, process.env.CORRECTION_DATA_DIR ?? "e2e/fixtures/correction");
      const serve = (route: string, dir: string) => {
        const prefix = dir.replace(/\\/g, "/");
        server.middlewares.use(route, (req, res, next) => {
          if (!req.url || req.method !== "GET") return next();
          const file = normalize(join(dir, decodeURIComponent(req.url.split("?")[0]))).replace(/\\/g, "/");
          if (file !== prefix && !file.startsWith(`${prefix}/`)) {
            res.statusCode = 403;
            res.end();
            return;
          }
          if (!existsSync(file) || !statSync(file).isFile()) return next();
          const ext = file.slice(file.lastIndexOf(".")).toLowerCase();
          res.setHeader("Content-Type", FIXTURE_MIME[ext] ?? "application/octet-stream");
          createReadStream(file).pipe(res);
        });
      };
      const serveRestricted = (route: string, dir: string, allowed: (relative: string) => boolean) => {
        const prefix = dir.replace(/\\/g, "/");
        server.middlewares.use(route, (req, res, next) => {
          if (!req.url || req.method !== "GET") return next();
          let relative: string;
          try {
            relative = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
          } catch {
            res.statusCode = 400;
            res.end();
            return;
          }
          if (!allowed(relative) || relative.split(/[\\/]/).some((part) => part === ".." || part === ".")) {
            res.statusCode = 404;
            res.end();
            return;
          }
          const file = normalize(join(dir, relative)).replace(/\\/g, "/");
          if (!file.startsWith(`${prefix}/`) || !existsSync(file) || !statSync(file).isFile()) {
            res.statusCode = 404;
            res.end();
            return;
          }
          const ext = file.slice(file.lastIndexOf(".")).toLowerCase();
          res.setHeader("Content-Type", FIXTURE_MIME[ext] ?? "application/octet-stream");
          res.setHeader("Cache-Control", "no-store");
          createReadStream(file).pipe(res);
        });
      };
      serve("/correct/data", dataDir);
      serve("/correct", appDir);
      const syntheticReviewDir = resolve(root, "e2e/fixtures/map-review-synthetic");
      serveRestricted(
        "/correction-review/synthetic/map",
        syntheticReviewDir,
        (relative) => relative === "lots.json" || relative === "masterplan_background.svg",
      );
      server.middlewares.use("/correction-review/synthetic/benchmark", (req, res, next) => {
        if (req.method !== "GET" || req.url?.split("?")[0] !== "/benchmark-manifest.json") return next();
        try {
          const source = readFileSync(join(syntheticReviewDir, "masterplan_background.svg"));
          const lots = readFileSync(join(syntheticReviewDir, "lots.json"));
          const manifest = createSyntheticReviewManifest(source, lots);
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          res.end(`${JSON.stringify(manifest)}\n`);
        } catch {
          res.statusCode = 500;
          res.end("Synthetic review fixture could not be built.");
        }
      });
      serveRestricted(
        "/correction-review/hopkins/map",
        resolve(root, "out/hopkins-ocr"),
        (relative) => relative === "lots.json" || relative === "masterplan_background.webp",
      );
      serveRestricted(
        "/correction-review/hopkins/benchmark",
        resolve(root, "out/hopkins-lot-number-benchmark-v1"),
        (relative) => relative === "benchmark-manifest.json" || /^sheet-crops\/S\d{3}\.png$/.test(relative),
      );
    },
  };
}

export default defineConfig(({ command }) => {
  const source = process.env.WAMULE_HOPKINS_RASTER_PATH;
  const plugins = [react(), e2eFixturePlugin(), correctionWorkspacePlugin()];
  if (command !== "build") {
    return { plugins, define: { __HOPKINS_DISPLAY_RENDITIONS__: "null" } };
  }

  const directory = resolve(source ? "out/hopkins-display" : "map-input/hopkins-display");
  if (source) {
    execFileSync("python3", [
      "scripts/build-hopkins-display.py", "--source", resolve(source), "--output", directory,
    ], { stdio: "inherit" });
  }
  const manifest = JSON.parse(readFileSync(join(directory, "build-manifest.json"), "utf8")) as {
    published_raster: string;
    native: { file: string; sha256: string };
    overview: { file: string; width: number; sha256: string }[];
  };
  const assetName = (file: string) => `assets/public-plan/${file}`;
  plugins.push({
    name: "wamule-hopkins-display",
    generateBundle() {
      for (const { file, sha256 } of [manifest.native, ...manifest.overview]) {
        const data = readFileSync(join(directory, file));
        if (createHash("sha256").update(data).digest("hex") !== sha256) {
          throw new Error(`Hopkins display asset does not match its manifest: ${file}`);
        }
        this.emitFile({ type: "asset", fileName: assetName(file), source: data });
      }
    },
  });
  return {
    plugins,
    define: {
      __HOPKINS_DISPLAY_RENDITIONS__: JSON.stringify({
        publishedRaster: manifest.published_raster,
        native: `/${assetName(manifest.native.file)}`,
        overview: manifest.overview.map(({ width, file }) => ({ width, url: `/${assetName(file)}` })),
      }),
    },
  };
});
