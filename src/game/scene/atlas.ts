// Atlas des animations (riders, public, effets, animaux, nuages) fabriqué par scripts/atlas.py.
import { Rectangle, Texture } from 'pixi.js'
import { loadImage } from '../assets'
import atlas from '../atlas.json'

export type AnimKey = keyof typeof atlas.anim
export type Frames = Record<string, Texture>

/** Découpe les images de l'atlas ; l'ancre par défaut est le point de contact au sol. */
export async function loadAtlas(base: string, onProgress?: (p: number) => void): Promise<Frames> {
  const out: Frames = {}
  let done = 0
  await Promise.all((['anim', 'nuages'] as const).map(async (sheet) => {
    // mipmaps : les personnages restent nets et sans scintillement quand on dézoome
    const tex = await loadImage(`${base}${sheet}.webp`, { autoGenerateMipmaps: true })
    for (const [name, [x, y, w, h, ax, ay]] of Object.entries(atlas[sheet])) {
      out[name] = new Texture({ source: tex.source, frame: new Rectangle(x, y, w, h), defaultAnchor: { x: ax, y: ay } })
    }
    onProgress?.(++done / 2)
  }))
  return out
}
