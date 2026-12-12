// Génère les icônes PNG (sans dépendance) : montagne + piste sur fond ciel
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type), data])
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(td))
  return Buffer.concat([len, td, c])
}
function png(size) {
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size
      let col = [159, 211, 234] // ciel
      if (Math.hypot(u - 0.76, v - 0.24) < 0.09) col = [255, 196, 64] // soleil
      const h = 0.28 + Math.abs(u - 0.5) * 1.1 // montagne
      if (v > h) col = u < 0.5 ? [86, 150, 78] : [62, 118, 60]
      if (v > h && v < h + 0.07 && v < 0.42) col = [245, 245, 240] // sommet clair
      // piste brune sinueuse
      const px = 0.5 + 0.13 * Math.sin((v - 0.3) * 14)
      if (v > 0.32 && Math.abs(u - px) < 0.035) col = [176, 120, 72]
      if (v > 0.86) col = [52, 98, 52]
      const i = y * (size * 3 + 1) + 1 + x * 3
      raw[i] = col[0]; raw[i + 1] = col[1]; raw[i + 2] = col[2]
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))])
}
for (const s of [180, 192, 512]) writeFileSync(new URL(`../public/icon-${s}.png`, import.meta.url), png(s))
