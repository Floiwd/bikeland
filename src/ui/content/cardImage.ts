// La carte postale du parc : la vue du moment sans les boutons, un cadre, un timbre et un mot, prête à envoyer.
import type { Engine } from '../../game/engine'
import { parkLevel } from '../../game/sim'
import { WORLD } from '../../game/data'
import { ART } from '../format'
import { STAMPS, WISHES } from './cardWords'
import { fr } from './text'

export const CARD_W = 1080, CARD_H = 1350
const EDGE = 44, PHOTO_H = 960

const load = (src: string) => new Promise<HTMLImageElement | null>((ok) => {
  const i = new Image()
  i.onload = () => ok(i); i.onerror = () => ok(null)
  i.src = src
})
/** Dessine l'image pour couvrir tout le rectangle, sans la déformer. */
function cover(g: CanvasRenderingContext2D, img: CanvasImageSource, iw: number, ih: number, x: number, y: number, w: number, h: number, focusY = 0.5) {
  const k = Math.max(w / iw, h / ih), sw = w / k, sh = h / k
  g.drawImage(img, (iw - sw) / 2, (ih - sh) * focusY, sw, sh, x, y, w, h)
}
/** Écrit sur une ligne, en réduisant la taille si le texte est trop long. */
function line(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, size: number, weight: number) {
  do { g.font = `${weight} ${size}px Fredoka, sans-serif`; size -= 2 } while (g.measureText(text).width > max && size > 24)
  g.fillText(text, x, y)
}

export async function drawPostcard(e: Engine, pick: number): Promise<File | null> {
  const photo = e.photo?.()
  if (!photo) return null
  const s = e.state
  await Promise.all(['700 60px Fredoka', '500 40px Fredoka'].map((f) => document.fonts.load(f).catch(() => null)))
  const stamp = await load(`${ART}${STAMPS[pick % STAMPS.length]}.png`)
  const cv = document.createElement('canvas')
  cv.width = CARD_W; cv.height = CARD_H
  const g = cv.getContext('2d')
  if (!g) return null
  g.fillStyle = '#fffaf0'
  g.fillRect(0, 0, CARD_W, CARD_H)
  g.save()
  g.beginPath()
  g.roundRect(EDGE, EDGE, CARD_W - 2 * EDGE, PHOTO_H, 28)
  g.clip()
  cover(g, photo, photo.width, photo.height, EDGE, EDGE, CARD_W - 2 * EDGE, PHOTO_H, 0.42)
  g.restore()
  // le timbre, posé de travers sur le coin de la photo
  if (stamp) {
    g.save()
    g.translate(CARD_W - 172, PHOTO_H + 62)
    g.rotate(0.07)
    g.shadowColor = 'rgba(29,43,31,.35)'; g.shadowBlur = 16; g.shadowOffsetY = 6
    g.fillStyle = '#fffdf7'
    g.fillRect(-112, -112, 224, 224)
    g.shadowColor = 'transparent'
    g.strokeStyle = '#d9c49a'; g.lineWidth = 4; g.setLineDash([10, 9])
    g.strokeRect(-101, -101, 202, 202)
    const k = Math.min(184 / stamp.width, 184 / stamp.height)
    g.drawImage(stamp, (-stamp.width * k) / 2, (-stamp.height * k) / 2, stamp.width * k, stamp.height * k)
    g.restore()
  }
  g.textBaseline = 'alphabetic'
  g.fillStyle = '#1d2b1f'
  line(g, s.content.parkName ?? WORLD.name, EDGE + 8, PHOTO_H + 128, CARD_W - 2 * EDGE - 270, 68, 700)
  g.fillStyle = '#6c4a1e'
  line(g, fr(`« ${WISHES[pick % WISHES.length]} »`), EDGE + 8, PHOTO_H + 222, CARD_W - 2 * EDGE - 16, 46, 500)
  g.fillStyle = '#5b6b58'
  line(g, fr(`Saison ${s.year}, niveau ${parkLevel(s)}, ${s.stats.riders.toLocaleString('fr-FR')} riders accueillis`), EDGE + 8, PHOTO_H + 290, CARD_W - 2 * EDGE - 16, 36, 500)
  g.fillStyle = '#1e5b32'
  line(g, `BikeLand · ${(location.host + location.pathname).replace(/\/(index\.html)?$/, '')}`, EDGE + 8, PHOTO_H + 346, CARD_W - 2 * EDGE - 16, 32, 700)
  const blob = await new Promise<Blob | null>((ok) => cv.toBlob(ok, 'image/jpeg', 0.9))
  return blob && new File([blob], 'carte-postale-bikeland.jpg', { type: 'image/jpeg' })
}

/** À lancer directement depuis un appui : l'iPhone refuse le partage après une attente. */
export async function sendPostcard(file: File): Promise<'shared' | 'downloaded' | 'cancelled'> {
  try {
    if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return 'shared' }
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') return 'cancelled'
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url; a.download = file.name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return 'downloaded'
}
