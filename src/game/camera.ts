// Caméra libre : glisser dans tous les sens, pincer pour zoomer, molette sur ordinateur, inertie.
import type { Container } from 'pixi.js'

export interface Bounds { x: number; y: number; w: number; h: number }

export class Camera {
  zoom = 1
  minZoom = 0.3
  maxZoom = 3
  /** vrai juste après un glissement : sert à ignorer le « tap » qui le termine */
  dragged = false
  /** hauteur de l'interface en bas : la carte peut remonter d'autant pour que rien ne reste caché dessous */
  insetBottom = 0
  /** dernier geste ou déplacement, pour l'affichage de la mini-carte (performance.now) */
  movedAt = -1e9
  private vx = 0
  private vy = 0
  private pointers = new Map<number, { x: number; y: number }>()
  private last: { x: number; y: number; dist: number; t: number } | null = null
  private moved = 0
  private W = 1
  private H = 1

  constructor(private world: Container, private el: HTMLElement, private bounds: Bounds) {
    el.addEventListener('pointerdown', this.down)
    window.addEventListener('pointermove', this.move)
    window.addEventListener('pointerup', this.up)
    window.addEventListener('pointercancel', this.up)
    el.addEventListener('wheel', this.wheel, { passive: false })
    // empêche le zoom natif de Safari pendant le pincement
    el.addEventListener('gesturestart', (e) => e.preventDefault())
  }

  destroy() {
    this.el.removeEventListener('pointerdown', this.down)
    window.removeEventListener('pointermove', this.move)
    window.removeEventListener('pointerup', this.up)
    window.removeEventListener('pointercancel', this.up)
    this.el.removeEventListener('wheel', this.wheel)
  }

  setBounds(b: Bounds) { this.bounds = b; this.resize(this.W, this.H, false) }

  /** Hauteur cachée en bas de l'écran : la carte peut remonter d'autant. */
  setInset(px: number) { if (px !== this.insetBottom) { this.insetBottom = px; this.clamp() } }

  /** Appelé au redimensionnement de l'écran. */
  resize(W: number, H: number, reset: boolean, focus?: { x: number; y: number; zoom: number }) {
    this.W = W; this.H = H
    const b = this.bounds
    const contain = Math.max(W / b.w, H / b.h) // on remplit toujours l’écran : pas de bandes vides
    this.minZoom = contain
    this.maxZoom = Math.max(contain * 4, 2.2)
    if (reset && focus) {
      this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, focus.zoom))
      this.world.scale.set(this.zoom)
      this.world.x = W / 2 - focus.x * this.zoom
      this.world.y = H / 2 - focus.y * this.zoom
    } else {
      this.setZoom(this.zoom, W / 2, H / 2)
    }
    this.clamp()
  }

  private setZoom(z: number, cx: number, cy: number) {
    const nz = Math.max(this.minZoom, Math.min(this.maxZoom, z))
    // garde le point sous les doigts au même endroit
    const wx = (cx - this.world.x) / this.zoom, wy = (cy - this.world.y) / this.zoom
    this.zoom = nz
    this.world.scale.set(nz)
    this.world.x = cx - wx * nz
    this.world.y = cy - wy * nz
  }

  private clamp() {
    const b = this.bounds, z = this.zoom
    const mw = b.w * z, mh = b.h * z
    const minX = this.W - (b.x + b.w) * z, maxX = -b.x * z
    const minY = this.H - this.insetBottom - (b.y + b.h) * z, maxY = -b.y * z
    this.world.x = mw <= this.W ? (this.W - mw) / 2 - b.x * z : Math.max(minX, Math.min(maxX, this.world.x))
    this.world.y = mh <= this.H - this.insetBottom ? (this.H - this.insetBottom - mh) / 2 - b.y * z : Math.max(minY, Math.min(maxY, this.world.y))
  }

  private local(e: PointerEvent) {
    const r = this.el.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  private center() {
    const ps = [...this.pointers.values()]
    const x = ps.reduce((a, p) => a + p.x, 0) / ps.length
    const y = ps.reduce((a, p) => a + p.y, 0) / ps.length
    const dist = ps.length > 1 ? Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y) : 0
    return { x, y, dist, t: performance.now() }
  }

  private down = (e: PointerEvent) => {
    this.pointers.set(e.pointerId, this.local(e))
    this.last = this.center()
    this.vx = this.vy = 0
    if (this.pointers.size === 1) { this.moved = 0; this.dragged = false }
  }

  private move = (e: PointerEvent) => {
    if (!this.pointers.has(e.pointerId)) return
    this.pointers.set(e.pointerId, this.local(e))
    const c = this.center()
    if (!this.last) { this.last = c; return }
    const dx = c.x - this.last.x, dy = c.y - this.last.y
    this.moved += Math.hypot(dx, dy)
    if (this.moved > 8 || this.pointers.size > 1) this.dragged = true
    if (this.dragged) {
      this.world.x += dx
      this.world.y += dy
      if (this.pointers.size > 1 && this.last.dist > 0 && c.dist > 0) this.setZoom(this.zoom * (c.dist / this.last.dist), c.x, c.y)
      this.clamp()
      const dt = Math.max(1, c.t - this.last.t)
      this.vx = this.vx * 0.6 + (dx / dt) * 16 * 0.4
      this.vy = this.vy * 0.6 + (dy / dt) * 16 * 0.4
    }
    this.last = c
  }

  private up = (e: PointerEvent) => {
    if (!this.pointers.has(e.pointerId)) return
    this.pointers.delete(e.pointerId)
    // doigt immobile avant d'être levé : pas d'élan
    if (this.last && performance.now() - this.last.t > 80) this.vx = this.vy = 0
    this.last = this.pointers.size ? this.center() : null
    if (this.pointers.size === 0 && this.dragged) {
      // le tap qui suit un glissement est ignoré, puis on réarme
      setTimeout(() => { this.dragged = false }, 0)
    }
    if (this.pointers.size > 0) { this.vx = this.vy = 0 }
  }

  private wheel = (e: WheelEvent) => {
    e.preventDefault()
    this.target = null
    this.movedAt = performance.now()
    const p = { x: e.clientX - this.el.getBoundingClientRect().left, y: e.clientY - this.el.getBoundingClientRect().top }
    if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) this.setZoom(this.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), p.x, p.y)
    else { this.world.x -= e.deltaX; this.world.y -= e.deltaY }
    this.clamp()
  }

  private target: { x: number; y: number; zoom: number; quiet?: boolean } | null = null
  /** Centre doucement la vue sur un point du monde, en changeant de zoom si demandé. */
  flyTo(x: number, y: number, zoom = this.zoom) {
    this.vx = this.vy = 0
    this.target = { x, y, zoom: Math.max(this.minZoom, Math.min(this.maxZoom, zoom)) }
  }

  /** Centre tout de suite la vue (doigt posé sur la mini-carte). */
  jumpTo(x: number, y: number) {
    this.target = null
    this.vx = this.vy = 0
    this.world.x = this.W / 2 - x * this.zoom
    this.world.y = this.H * 0.42 - y * this.zoom
    this.clamp()
    this.movedAt = performance.now()
  }

  private lastTap = { t: -1e9, x: 0, y: 0 }
  /** Tap sur le décor : le deuxième, rapproché, zoome à cet endroit (ou revient à la vue d'ensemble). */
  tap(x: number, y: number, now: number) {
    const l = this.lastTap
    const twice = now - l.t < 400 && Math.hypot(x - l.x, y - l.y) < 40
    this.lastTap = twice ? { t: -1e9, x: 0, y: 0 } : { t: now, x, y }
    if (!twice) return
    const near = Math.min(this.maxZoom, this.minZoom * 2.4)
    this.flyTo((x - this.world.x) / this.zoom, (y - this.world.y) / this.zoom, this.zoom > near * 0.9 ? this.minZoom : near)
  }

  /** Partie du monde visible à l'écran. */
  view(): Bounds { return { x: -this.world.x / this.zoom, y: -this.world.y / this.zoom, w: this.W / this.zoom, h: this.H / this.zoom } }

  /** Suit un point qui bouge, assez près pour bien le voir ; faux si le joueur a repris la main. */
  chase(x: number, y: number, dtMs: number): boolean {
    if (this.pointers.size) return false
    const near = Math.min(this.maxZoom, this.minZoom * 3.4)
    if (this.zoom < near) this.setZoom(Math.min(near, this.zoom * (1 + dtMs * 0.0011)), this.W / 2, this.H * 0.42)
    this.target = { x, y, zoom: this.zoom, quiet: true }
    return true
  }

  /** Inertie après un lâcher. */
  update(dtMs: number) {
    if (this.target && !this.pointers.size) {
      const k = 1 - Math.pow(0.85, dtMs / 16), z = this.target.zoom
      // on interpole le point du monde au centre, pour que zoom et déplacement restent accordés
      const cx = (this.W / 2 - this.world.x) / this.zoom, cy = (this.H * 0.42 - this.world.y) / this.zoom
      const nx = cx + (this.target.x - cx) * k, ny = cy + (this.target.y - cy) * k
      this.zoom = Math.abs(z - this.zoom) < 0.002 ? z : this.zoom + (z - this.zoom) * k
      this.world.scale.set(this.zoom)
      const px = this.world.x, py = this.world.y
      this.world.x = this.W / 2 - nx * this.zoom
      this.world.y = this.H * 0.42 - ny * this.zoom
      this.clamp()
      if (!this.target.quiet) this.movedAt = performance.now()
      // arrivé, ou arrêté par le bord de la carte
      if (this.zoom === z && Math.abs(this.world.x - px) < 0.3 && Math.abs(this.world.y - py) < 0.3) this.target = null
      return
    }
    if (this.pointers.size) { this.target = null; if (this.dragged) this.movedAt = performance.now() }
    if (this.pointers.size || (Math.abs(this.vx) < 0.05 && Math.abs(this.vy) < 0.05)) return
    const k = dtMs / 16
    this.movedAt = performance.now()
    this.world.x += this.vx * k
    this.world.y += this.vy * k
    const decay = Math.pow(0.92, k)
    this.vx *= decay
    this.vy *= decay
    this.clamp()
  }
}
