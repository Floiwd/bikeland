// Chargement des images du jeu : nouvel essai sur un réseau capricieux, et une image manquante ne bloque pas la partie.
import { Assets, Texture } from 'pixi.js'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function withRetry<T>(load: () => Promise<T>, tries = 3, pause = 600): Promise<T> {
  for (let i = 1; ; i++) {
    try { return await load() } catch (err) {
      if (i >= tries) throw err
      await wait(pause * i)
    }
  }
}

/** Charge toutes les textures. Celles de `required` sont indispensables ; les autres deviennent invisibles si elles manquent. */
export async function loadTextures(files: Record<string, string>, required: string[], onProgress?: (p: number) => void): Promise<Record<string, Texture>> {
  const keys = Object.keys(files)
  const tex: Record<string, Texture> = {}
  let done = 0
  await Promise.all(keys.map(async (k) => {
    try {
      tex[k] = await withRetry(async () => {
        const t = await Assets.load<Texture>(files[k])
        if (!t) { await Assets.unload(files[k]).catch(() => {}); throw new Error(`Image illisible : ${files[k]}`) }
        return t
      })
    } catch (err) {
      if (required.includes(k)) throw err
      console.warn(err)
      tex[k] = Texture.EMPTY
    }
    onProgress?.(++done / keys.length)
  }))
  return tex
}
