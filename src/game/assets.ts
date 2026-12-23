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

// Sur un réseau faible, un téléchargement peut se figer sans jamais échouer. Tant que des octets arrivent, même
// lentement et pour n'importe quelle image, on attend ; après STALL_S secondes sans rien recevoir, on coupe tout et on réessaie.
export const STALL_S = 12
let silent = 0
let watch: ReturnType<typeof setInterval> | undefined
const running = new Set<AbortController>()

/** Télécharge un fichier en entier ; échoue si plus rien n'arrive. */
export async function download(url: string): Promise<Blob> {
  const ctrl = new AbortController()
  if (!running.size) silent = 0
  running.add(ctrl)
  // on compte les secondes vécues par la page : une appli figée en arrière-plan ne coupe rien à son retour
  watch ??= setInterval(() => {
    if (++silent < STALL_S) return
    silent = 0
    for (const c of running) c.abort(new Error('Téléchargement figé'))
  }, 1000)
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) throw new Error(`${res.status} ${url}`)
    silent = 0
    if (!res.body) return await res.blob()
    const parts: Uint8Array<ArrayBuffer>[] = []
    const reader = res.body.getReader()
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      silent = 0
      parts.push(value)
    }
    return new Blob(parts, { type: res.headers.get('content-type') ?? '' })
  } finally {
    running.delete(ctrl)
    if (!running.size) { clearInterval(watch); watch = undefined }
  }
}

/** Charge une image, avec de nouveaux essais si elle échoue ou se fige. */
export function loadImage(url: string, data?: { autoGenerateMipmaps?: boolean }): Promise<Texture> {
  let n = 0
  return withRetry(async () => {
    // autre adresse à chaque essai : le navigateur ne se raccroche pas à la demande figée
    const local = URL.createObjectURL(await download(n++ ? `${url}?essai=${n}` : url))
    try {
      const t = await Assets.load<Texture>({ src: local, parser: 'texture', data })
      if (!t) { await Assets.unload(local).catch(() => {}); throw new Error(`Image illisible : ${url}`) }
      return t
    } finally { URL.revokeObjectURL(local) }
  })
}

/** Charge toutes les textures. Celles de `required` sont indispensables ; les autres deviennent invisibles si elles manquent. */
export async function loadTextures(files: Record<string, string>, required: string[], onProgress?: (p: number) => void): Promise<Record<string, Texture>> {
  const keys = Object.keys(files)
  const tex: Record<string, Texture> = {}
  let done = 0
  await Promise.all(keys.map(async (k) => {
    try {
      tex[k] = await loadImage(files[k])
    } catch (err) {
      if (required.includes(k)) throw err
      console.warn(err)
      tex[k] = Texture.EMPTY
    }
    onProgress?.(++done / keys.length)
  }))
  return tex
}
