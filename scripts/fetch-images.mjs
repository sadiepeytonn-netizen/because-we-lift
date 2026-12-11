// Copies the photos from the current becausewelift.com (Squarespace CDN) into
// public/images so the new site serves its own files. Runs before every build;
// files already present are skipped, and a failed download never breaks a build.
import fs from 'node:fs'
import path from 'node:path'
import { photoSources, photoUrl } from '../src/data/photos.js'

const dir = path.resolve('public/images')
fs.mkdirSync(dir, { recursive: true })
let ok = 0, skip = 0, fail = 0
await Promise.all(Object.keys(photoSources).map(async file => {
  const out = path.join(dir, file)
  if (fs.existsSync(out)) { skip++; return }
  try {
    const res = await fetch(photoUrl(file, file.endsWith('.png') ? 500 : 1500), { signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error(res.status)
    fs.writeFileSync(out, Buffer.from(await res.arrayBuffer())); ok++
  } catch (e) { fail++; console.warn('image not fetched:', file, e.message) }
}))
console.log(`images: ${ok} downloaded, ${skip} present, ${fail} failed`)
