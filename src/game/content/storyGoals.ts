// Objectifs mesurables des histoires de stars et des chroniques : [où on en est, combien il en faut].
import { COMBOS, PISTES, STYLE, type BuildingId, type Style } from '../data'
import type { GameState } from '../state'
import { isBuilt, pisteCombos, pisteFun } from '../sim'

export const open = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)
export const placed = (s: GameState) => open(s).flatMap((p) => s.pistes[p.id].slots.filter(Boolean) as string[])
export const cap = (n: number, max: number): [number, number] => [Math.min(max, Math.floor(n)), max]
export const styleCount = (st: Style, max: number) => (s: GameState) => cap(placed(s).filter((e) => STYLE[e] === st).length, max)
export const bestFun = (max: number) => (s: GameState) => cap(Math.max(0, ...open(s).map((p) => pisteFun(s, p.id))), max)
export const kinds = (max: number) => (s: GameState) => cap(new Set(placed(s)).size, max)
export const named = (max: number) => (s: GameState) =>
  cap(open(s).flatMap((p) => pisteCombos(s, p.id)).filter((c) => COMBOS.some((x) => x.name === c.name)).length, max)
export const hasCombo = (name: string) => (s: GameState) => cap(open(s).some((p) => pisteCombos(s, p.id).some((c) => c.name === name)) ? 1 : 0, 1)
export const has = (...ids: BuildingId[]) => (s: GameState) => cap(ids.filter((b) => isBuilt(s, b)).length, ids.length)
export const upgraded = (b: BuildingId, max: number) => (s: GameState) => cap(isBuilt(s, b) ? Object.values(s.buildings[b].levels).reduce((a, n) => a + n, 0) : 0, max)
export const minCond = (max: number) => (s: GameState) => cap(Math.min(100, ...open(s).map((p) => s.pistes[p.id].cond)), max)
export const riders = (max: number) => (s: GameState) => cap(Math.max(s.today.riders, s.lastDay?.riders ?? 0), max)
export const daySat = (max: number) => (s: GameState) => cap(s.lastDay?.satisfaction ?? 0, max)
export const races = (max: number) => (s: GameState) => cap(s.content.counters.races ?? 0, max)
export const lit = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].lit).length, max)
export const fullPistes = (max: number) => (s: GameState) => cap(open(s).filter((p) => s.pistes[p.id].slots.every(Boolean)).length, max)
export const openCount = (max: number) => (s: GameState) => cap(open(s).length, max)
