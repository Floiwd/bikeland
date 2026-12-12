// Code de sauvegarde : la partie compressée en texte, à copier ou partager, pour la restaurer ailleurs.
import { deserialize, serialize, type GameState } from './state'

const PREFIX = 'BKL1-'

async function gzip(text: string): Promise<Uint8Array> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}
async function gunzip(bytes: Uint8Array): Promise<string> {
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip'))
  return await new Response(stream).text()
}
const toB64 = (b: Uint8Array) => {
  let s = ''
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i])
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const fromB64 = (t: string) => {
  const s = atob(t.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(s, (c) => c.charCodeAt(0))
}

export async function exportCode(s: GameState): Promise<string> {
  return PREFIX + toB64(await gzip(serialize(s)))
}

export async function importCode(code: string): Promise<GameState | null> {
  try {
    const t = code.trim().replace(/\s+/g, '')
    if (!t.startsWith(PREFIX)) return null
    return deserialize(await gunzip(fromB64(t.slice(PREFIX.length))))
  } catch {
    return null
  }
}
