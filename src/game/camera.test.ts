// Caméra : double tap, déplacement par la mini-carte, bords de la carte.
import { beforeEach, expect, test, vi } from 'vitest'
import type { Container } from 'pixi.js'
import { Camera } from './camera'

const MAP = { x: -375, y: -450, w: 1500, h: 2000 }
let cam: Camera
beforeEach(() => {
  vi.stubGlobal('window', new EventTarget())
  const world = { x: 0, y: 0, scale: { set() {} } } as unknown as Container
  cam = new Camera(world, new EventTarget() as HTMLElement, MAP)
  cam.resize(390, 844, true, { x: 375, y: 600, zoom: 0.6 })
})
const settle = () => { for (let i = 0; i < 200; i++) cam.update(16) }

test('double tap : zoom sur le point touché, puis retour à la vue d’ensemble', () => {
  const v = cam.view(), wx = v.x + 200 / cam.zoom, wy = v.y + 400 / cam.zoom
  cam.tap(200, 400, 0); settle()
  expect(cam.zoom).toBe(0.6)
  cam.tap(200, 400, 1000); cam.tap(200, 400, 1200); settle()
  expect(cam.zoom).toBeCloseTo(cam.minZoom * 2.4)
  const n = cam.view()
  expect(n.x + n.w / 2).toBeCloseTo(wx, 0)
  expect(n.y + n.h * 0.42).toBeCloseTo(wy, 0)
  cam.tap(200, 400, 5000); cam.tap(200, 400, 5200); settle()
  expect(cam.zoom).toBe(cam.minZoom)
})

test('la vue ne sort jamais de la carte', () => {
  cam.insetBottom = 0
  for (const [x, y] of [[-9999, -9999], [9999, 9999]]) {
    cam.jumpTo(x, y)
    const v = cam.view()
    expect(v.x).toBeGreaterThanOrEqual(MAP.x - 0.01)
    expect(v.y).toBeGreaterThanOrEqual(MAP.y - 0.01)
    expect(v.x + v.w).toBeLessThanOrEqual(MAP.x + MAP.w + 0.01)
    expect(v.y + v.h).toBeLessThanOrEqual(MAP.y + MAP.h + 0.01)
  }
})
