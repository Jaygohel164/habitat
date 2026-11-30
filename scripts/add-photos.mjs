#!/usr/bin/env node
/**
 * Add a PG's photos to the site.
 *
 *   node scripts/add-photos.mjs <property-slug> <manifest.json>
 *
 * manifest.json: [{ "file": "/path/to/photo.jpg", "category": "room", "name": "bedroom-1",
 *                   "alt": "What the photo shows", "featured": true }]
 * category: exterior | room | bathroom | common | dining | kitchen | amenity | surroundings
 *
 * For each photo: auto-rotates, strips all metadata (EXIF/GPS), caps the long side at 2400px,
 * saves a high-quality JPEG to public/properties/<slug>/<category>/<name>.jpg (next/image serves
 * AVIF/WebP from it), and makes a tiny blurred preview. Prints the `gallery` entries to paste
 * into src/content/properties.ts. Photos of one PG only ever go into that PG's folder.
 */
import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

const [slug, manifestPath] = process.argv.slice(2)
if (!slug || !manifestPath) {
  console.error("usage: node scripts/add-photos.mjs <property-slug> <manifest.json>")
  process.exit(2)
}
const CATEGORIES = new Set(["exterior", "room", "bathroom", "common", "dining", "kitchen", "amenity", "surroundings"])
const root = path.resolve(import.meta.dirname, "..")
const items = JSON.parse(fs.readFileSync(manifestPath, "utf8"))

const gallery = []
for (const it of items) {
  if (!CATEGORIES.has(it.category)) throw new Error(`unknown category "${it.category}" for ${it.file}`)
  if (!it.alt?.trim()) throw new Error(`missing alt text for ${it.file}`)
  const outDir = path.join(root, "public/properties", slug, it.category)
  fs.mkdirSync(outDir, { recursive: true })
  const outFile = path.join(outDir, `${it.name}.jpg`)

  const pipeline = sharp(it.file).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
  const { data, info } = await pipeline.jpeg({ quality: 86, mozjpeg: true }).toBuffer({ resolveWithObject: true })
  fs.writeFileSync(outFile, data) // sharp drops metadata unless asked to keep it

  const blur = await sharp(data).resize(16, 16, { fit: "inside" }).blur().jpeg({ quality: 50 }).toBuffer()
  gallery.push({
    src: `/properties/${slug}/${it.category}/${it.name}.jpg`,
    alt: it.alt.trim(),
    category: it.category,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    ...(it.featured ? { featured: true } : {}),
  })
  console.error(`✓ ${path.relative(root, outFile)}  ${info.width}×${info.height}  ${(data.length / 1024).toFixed(0)} KB`)
}
console.log(JSON.stringify(gallery, null, 2))
