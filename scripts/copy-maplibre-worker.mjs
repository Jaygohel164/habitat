#!/usr/bin/env node
/**
 * MapLibre GL runs tile parsing in a Web Worker. Bundlers (Turbopack, Vite) don't emit that
 * worker next to the bundled map code, so we serve the package's self-contained worker file
 * as a static asset and point MapLibre at it (see src/components/site/city-map.tsx).
 * Runs automatically before dev / build / storybook via npm "pre" scripts.
 */
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const src = path.join(root, "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs")
const destDir = path.join(root, "public/vendor")
fs.mkdirSync(destDir, { recursive: true })
fs.copyFileSync(src, path.join(destDir, "maplibre-gl-worker.mjs"))
console.log("maplibre worker → public/vendor/maplibre-gl-worker.mjs")
