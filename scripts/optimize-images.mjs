// Converts the raw generated PNG stills in public/images to web-weight JPEGs.
// Usage: node scripts/optimize-images.mjs
import sharp from 'sharp'
import { readdir, unlink, stat } from 'node:fs/promises'
import path from 'node:path'

const DIR = path.resolve('public/images')
const MAX_WIDTH = 1920

const files = (await readdir(DIR)).filter((f) => f.endsWith('.png'))

for (const file of files) {
  const src = path.join(DIR, file)
  const out = path.join(DIR, file.replace(/\.png$/, '.jpg'))
  await sharp(src)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(out)
  const { size } = await stat(out)
  console.log(`${file} -> ${path.basename(out)} (${(size / 1024).toFixed(0)} KB)`)
  await unlink(src)
}
