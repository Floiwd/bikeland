// À la construction seulement : les PNG de public/art deviennent des WebP (environ 4 fois plus légers),
// et le service worker reçoit la liste des images avec leur empreinte. Les sources restent en PNG.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

export function optimizeArt(): Plugin {
  let out = 'dist'
  let rootImages = new Set<string>() // icônes de public/ (icon-192.png…), qui restent en PNG
  return {
    name: 'bikeland-optimize-art',
    apply: 'build',
    enforce: 'pre',
    configResolved(c) {
      out = join(c.root, c.build.outDir)
      rootImages = new Set(readdirSync(c.publicDir).filter((f) => f.endsWith('.png')))
    },
    // toutes les images citées dans src/ viennent de public/art : on change juste l'extension
    transform(code, id) {
      if (!/\/src\/.*\.(tsx?|json|css)$/.test(id.replaceAll('\\', '/').split('?')[0])) return null
      return code.includes('.png') ? { code: code.replace(/([\w-]*)\.png\b/g, (all, name) => (rootImages.has(all) ? all : `${name}.webp`)), map: null } : null
    },
    async closeBundle() {
      const art = join(out, 'art')
      if (!existsSync(art)) return
      const names = readdirSync(art, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.png'))
      await Promise.all(names.map(async (f) => {
        const src = join(art, f)
        const webp = await sharp(src).webp({ quality: 88, alphaQuality: 100, smartSubsample: true }).toBuffer()
        writeFileSync(src.replace(/\.png$/, '.webp'), webp)
        rmSync(src)
      }))
      const versions: Record<string, string> = {}
      for (const f of readdirSync(art, { recursive: true, encoding: 'utf8' }).sort()) {
        if (/\.\w+$/.test(f)) versions['art/' + f.replaceAll('\\', '/')] = createHash('sha256').update(readFileSync(join(art, f))).digest('hex').slice(0, 10)
      }
      const sw = join(out, 'sw.js')
      const text = readFileSync(sw, 'utf8')
      const next = text.replace('/*ART*/ {}', JSON.stringify(versions))
      if (next === text) throw new Error('sw.js : repère /*ART*/ introuvable')
      writeFileSync(sw, next)
    },
  }
}
