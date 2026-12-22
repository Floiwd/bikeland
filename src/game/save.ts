// Système de sauvegarde.
//
// - Chaque montagne est enregistrée à deux endroits : localStorage (lecture immédiate, même format
//   qu'avant, compatible avec les anciennes versions) et IndexedDB (copie de secours avec empreinte).
// - Au démarrage, on lit les deux, on vérifie chaque copie (JSON valide, empreinte, valeurs saines)
//   et on garde la plus récente ; l'autre est réparée avec elle.
// - Des copies automatiques tournantes (toutes les 3 min de jeu et à chaque nouveau jour, plus une
//   avant chaque restauration, import ou nouvelle partie) permettent de revenir en arrière.
// - Export / import d'un fichier (toutes les montagnes d'un coup) ou d'un code texte.
import { WORLDS, WORLD_ID, levelOf } from './data'
import { deserialize, serialize, type GameState } from './state'

export const legacyKey = (w: string) => (w === 'alpes' ? 'bikeland-save-v1' : `bikeland-save-${w}`)
const SETTING_KEYS = ['bikeland-world', 'bikeland-sound', 'bikeland-music', 'bikeland-haptics']
const LAST_EXPORT_KEY = 'bikeland-last-export'
const AUTO_EVERY = 3 * 60_000
const KEEP_AUTO = 12
const KEEP_SPECIAL = 6

interface CurrentRec { world: string; savedAt: number; json: string; sum: string }
export interface SnapshotInfo { id: number; world: string; savedAt: number; reason: string; level: number; day: number; money: number }
interface SnapshotRec extends SnapshotInfo { json: string; sum: string; special: boolean }

// ---------- outils ----------
/** Empreinte FNV-1a 32 bits : détecte une copie tronquée ou abîmée. */
export function checksum(text: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

const finite = (v: unknown) => typeof v === 'number' && Number.isFinite(v)
/** Lit une partie et vérifie qu'elle est jouable ; null si elle est abîmée. */
export function validate(json: string | null | undefined): GameState | null {
  if (!json) return null
  const s = deserialize(json)
  if (!s) return null
  if (!finite(s.money) || !finite(s.xp) || !finite(s.gems) || !finite(s.day) || s.day < 1 || !finite(s.savedAt)) return null
  if (!finite(s.totalDays) || !finite(s.reputation)) return null
  return s
}

const ls = {
  get(k: string): string | null { try { return localStorage.getItem(k) } catch { return null } },
  set(k: string, v: string): boolean { try { localStorage.setItem(k, v); return true } catch { return false } },
  del(k: string) { try { localStorage.removeItem(k) } catch { /* rien */ } },
}

// ---------- IndexedDB ----------
let dbPromise: Promise<IDBDatabase | null> | null = null
function db(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null)
    const timer = setTimeout(() => resolve(null), 4000)
    try {
      const r = indexedDB.open('bikeland', 1)
      r.onupgradeneeded = () => {
        const d = r.result
        if (!d.objectStoreNames.contains('current')) d.createObjectStore('current', { keyPath: 'world' })
        if (!d.objectStoreNames.contains('snapshots')) {
          const st = d.createObjectStore('snapshots', { keyPath: 'id', autoIncrement: true })
          st.createIndex('world', 'world')
        }
      }
      r.onsuccess = () => { clearTimeout(timer); resolve(r.result) }
      r.onerror = () => { clearTimeout(timer); resolve(null) }
      r.onblocked = () => { clearTimeout(timer); resolve(null) }
    } catch {
      clearTimeout(timer)
      resolve(null)
    }
  })
  return dbPromise
}
function done<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) })
}
async function idbGet(world: string): Promise<CurrentRec | null> {
  const d = await db()
  if (!d) return null
  try { return (await done(d.transaction('current').objectStore('current').get(world))) ?? null } catch { return null }
}
async function idbPut(rec: CurrentRec): Promise<void> {
  const d = await db()
  if (!d) return
  try { await done(d.transaction('current', 'readwrite').objectStore('current').put(rec)) } catch { /* rien */ }
}
async function idbDel(world: string): Promise<void> {
  const d = await db()
  if (!d) return
  try { await done(d.transaction('current', 'readwrite').objectStore('current').delete(world)) } catch { /* rien */ }
}
async function snapshotsOf(world: string): Promise<SnapshotRec[]> {
  const d = await db()
  if (!d) return []
  try {
    const all = (await done(d.transaction('snapshots').objectStore('snapshots').index('world').getAll(world))) as SnapshotRec[]
    return all.sort((a, b) => b.savedAt - a.savedAt)
  } catch { return [] }
}

// ---------- démarrage ----------
let preloaded: { state: GameState | null; note: string | null } | null = null
let lastSnapAt = 0
let lastSnapDay = -1
let lastSaved = 0
let suspended = false

/** Le stockage d'un site peut être vidé par iOS s'il manque de place : on demande à le protéger. */
async function askPersist() {
  try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist() } catch { /* rien */ }
}
export async function isPersisted(): Promise<boolean> {
  try { return !!(await navigator.storage?.persisted?.()) } catch { return false }
}

/** À appeler avant de créer le moteur : choisit la meilleure copie de chaque montagne et répare les autres. */
export async function prepareSaves(): Promise<void> {
  void askPersist()
  for (const w of WORLDS) {
    const rawLocal = ls.get(legacyKey(w.id))
    const local = validate(rawLocal)
    const rec = await idbGet(w.id)
    const idb = rec && checksum(rec.json) === rec.sum ? validate(rec.json) : null
    let best: GameState | null = null
    let bestJson: string | null = null
    if (local && (!idb || local.savedAt >= idb.savedAt)) { best = local; bestJson = rawLocal }
    else if (idb) { best = idb; bestJson = rec!.json }
    let note: string | null = null
    if (best && !local && rawLocal) note = 'La sauvegarde principale était abîmée : ta partie a été récupérée depuis la copie de secours.'
    else if (best && !rawLocal && idb) note = 'Ta partie a été récupérée depuis la copie de secours.'
    if (!best && (rawLocal || rec)) {
      // les deux copies sont abîmées : on reprend la copie automatique la plus récente
      for (const snap of await snapshotsOf(w.id)) {
        const st = checksum(snap.json) === snap.sum ? validate(snap.json) : null
        if (st) { best = st; bestJson = snap.json; note = `Sauvegarde abîmée : ta partie a été restaurée depuis la copie du ${fmtDate(snap.savedAt)}.`; break }
      }
    }
    // rien de lisible : on garde le texte abîmé de côté avant qu'une nouvelle partie ne le remplace
    if (!best && rawLocal) ls.set(legacyKey(w.id) + '-abimee', rawLocal)
    if (best && bestJson) {
      if (bestJson !== rawLocal) ls.set(legacyKey(w.id), bestJson)
      if (!idb || idb.savedAt !== best.savedAt) await idbPut({ world: w.id, savedAt: best.savedAt, json: bestJson, sum: checksum(bestJson) })
    }
    if (w.id === WORLD_ID) {
      preloaded = { state: best, note }
      lastSaved = best?.savedAt ?? 0
      const snaps = await snapshotsOf(w.id)
      lastSnapAt = snaps.find((s) => !s.special)?.savedAt ?? 0
      lastSnapDay = best?.totalDays ?? -1
    }
  }
}

/** Partie à charger (préparée par prepareSaves) et éventuel message de récupération. */
export function takePreloaded(): { state: GameState | null; note: string | null } {
  // préparation interrompue (IndexedDB bloqué) : on lit au moins la copie locale, pour ne jamais écraser une partie
  const p = preloaded ?? { state: validate(ls.get(legacyKey(WORLD_ID))), note: null }
  preloaded = null
  return p
}

// ---------- écriture ----------
let pending: CurrentRec | null = null
let writing = false
async function flushIdb() {
  if (writing) return
  writing = true
  while (pending) {
    const rec = pending
    pending = null
    await idbPut(rec)
  }
  writing = false
}

/** Sauvegarde la partie (appelée toutes les 5 s, en quittant l'appli, après chaque action importante). */
export function writeSave(s: GameState) {
  if (suspended) return
  const json = serialize(s)
  const now = Date.now()
  ls.set(legacyKey(WORLD_ID), json)
  lastSaved = now
  pending = { world: WORLD_ID, savedAt: now, json, sum: checksum(json) }
  void flushIdb()
  const newDay = s.totalDays !== lastSnapDay && now - lastSnapAt > 60_000
  if (newDay || now - lastSnapAt > AUTO_EVERY) {
    lastSnapAt = now
    lastSnapDay = s.totalDays
    void addSnapshot(s, json, newDay ? `Début du jour ${s.totalDays}` : 'Copie automatique', false)
  }
}
export const lastSavedAt = () => lastSaved
/** Vrai si un autre onglet a sauvegardé cette montagne après nous : notre partie en mémoire est dépassée. */
export function savedElsewhere(): boolean {
  try { return JSON.parse(ls.get(legacyKey(WORLD_ID)) ?? '{}').savedAt > lastSaved } catch { return false }
}

async function addSnapshot(s: GameState, json: string, reason: string, special: boolean) {
  const d = await db()
  if (!d) return
  const rec: Omit<SnapshotRec, 'id'> = {
    world: WORLD_ID, savedAt: Date.now(), reason, special, json, sum: checksum(json),
    level: levelOf(s.xp), day: s.totalDays, money: Math.floor(s.money),
  }
  try {
    await done(d.transaction('snapshots', 'readwrite').objectStore('snapshots').add(rec))
    // rotation : on garde les plus récentes de chaque sorte
    const all = await snapshotsOf(WORLD_ID)
    const extra = [...all.filter((x) => !x.special).slice(KEEP_AUTO), ...all.filter((x) => x.special).slice(KEEP_SPECIAL)]
    if (extra.length) {
      const st = d.transaction('snapshots', 'readwrite').objectStore('snapshots')
      await Promise.all(extra.map((x) => done(st.delete(x.id))))
    }
  } catch { /* rien */ }
}
/** Copie de sécurité avant une opération qui remplace la partie. */
export async function snapshotNow(s: GameState, reason: string) {
  await addSnapshot(s, serialize(s), reason, true)
}

export async function listSnapshots(): Promise<SnapshotInfo[]> {
  return (await snapshotsOf(WORLD_ID)).map(({ json: _j, sum: _s, special: _p, ...info }) => info)
}
export async function loadSnapshot(id: number): Promise<GameState | null> {
  const snap = (await snapshotsOf(WORLD_ID)).find((x) => x.id === id)
  if (!snap || checksum(snap.json) !== snap.sum) return null
  const st = validate(snap.json)
  if (st) st.savedAt = Date.now() // pas de gains hors ligne sur une restauration
  return st
}

/** Efface la partie de cette montagne (les copies automatiques restent, pour annuler une erreur). */
export async function clearSave(s: GameState) {
  await snapshotNow(s, 'Avant nouvelle partie')
  ls.del(legacyKey(WORLD_ID))
  pending = null
  await idbDel(WORLD_ID)
  lastSnapDay = -1
}

/** Bloque les écritures (avant un rechargement de la page après un import). */
export function suspendSaves() { suspended = true }

// ---------- export / import ----------
export interface Backup { format: 'bikeland-backup'; version: 1; createdAt: number; saves: Record<string, { json: string; sum: string }>; settings: Record<string, string> }

/** Rassemble toutes les montagnes (et les réglages) dans une seule sauvegarde. */
export function buildBackup(current: GameState): Backup {
  const saves: Backup['saves'] = {}
  for (const w of WORLDS) {
    const json = w.id === WORLD_ID ? serialize(current) : ls.get(legacyKey(w.id))
    if (json && validate(json)) saves[w.id] = { json, sum: checksum(json) }
  }
  const settings: Record<string, string> = {}
  for (const k of SETTING_KEYS) { const v = ls.get(k); if (v !== null) settings[k] = v }
  return { format: 'bikeland-backup', version: 1, createdAt: Date.now(), saves, settings }
}

const fileName = () => `BikeLand-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`

/** Exporte un fichier : sur iPhone, ouvre le menu Partager (Enregistrer dans Fichiers, iCloud Drive, AirDrop…). */
export async function exportFile(current: GameState): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const text = JSON.stringify(buildBackup(current))
  const file = new File([text], fileName(), { type: 'application/json' })
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Sauvegarde BikeLand' })
      markExported()
      return 'shared'
    }
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') return 'cancelled'
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  markExported()
  return 'downloaded'
}
function markExported() { ls.set(LAST_EXPORT_KEY, String(Date.now())) }
export const lastExportAt = () => Number(ls.get(LAST_EXPORT_KEY) ?? 0)

// Code texte : BKL2- = sauvegarde complète compressée ; BKL1- (ancien) = une seule partie.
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
const fromB64 = (t: string) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))

export async function exportCode(current: GameState): Promise<string> {
  const c = 'BKL2-' + toB64(await gzip(JSON.stringify(buildBackup(current))))
  markExported()
  return c
}

export interface ImportPlan {
  states: Record<string, GameState>
  /** texte d'origine de chaque partie : lue ici, une autre montagne perdrait ses pistes (elles dépendent de la montagne ouverte) */
  raw: Record<string, string>
  settings: Record<string, string>
  createdAt: number | null
}

/** Lit un fichier ou un code (BKL2, BKL1, ou JSON) ; renvoie les parties valides qu'il contient. */
export async function parseImport(text: string): Promise<ImportPlan | null> {
  try {
    const t = text.trim()
    let data: unknown
    if (t.startsWith('BKL2-')) data = JSON.parse(await gunzip(fromB64(t.slice(5).replace(/\s+/g, ''))))
    else if (t.startsWith('BKL1-')) {
      const json = await gunzip(fromB64(t.slice(5).replace(/\s+/g, '')))
      const st = validate(json)
      return st ? { states: { [WORLD_ID]: st }, raw: { [WORLD_ID]: json }, settings: {}, createdAt: null } : null
    } else data = JSON.parse(t)
    const b = data as Partial<Backup> & { version?: number }
    if (b && b.format === 'bikeland-backup' && b.saves) {
      const states: Record<string, GameState> = {}
      const raw: Record<string, string> = {}
      for (const w of WORLDS) {
        const e = b.saves[w.id]
        if (!e || checksum(e.json) !== e.sum) continue
        const st = validate(e.json)
        if (st) { states[w.id] = st; raw[w.id] = e.json }
      }
      const settings: Record<string, string> = {}
      for (const k of SETTING_KEYS) if (typeof b.settings?.[k] === 'string') settings[k] = b.settings[k]
      return Object.keys(states).length ? { states, raw, settings, createdAt: b.createdAt ?? null } : null
    }
    // une partie brute (ancien format JSON)
    const st = validate(t)
    return st ? { states: { [WORLD_ID]: st }, raw: { [WORLD_ID]: t }, settings: {}, createdAt: null } : null
  } catch {
    return null
  }
}

/** Écrit les parties importées partout, puis recharge la page sur la bonne montagne. */
export async function applyImport(plan: ImportPlan, current: GameState) {
  await snapshotNow(current, 'Avant import')
  suspendSaves()
  for (const [world, text] of Object.entries(plan.raw)) {
    const savedAt = Date.now() // pas de gains hors ligne sur une restauration
    const json = JSON.stringify({ ...JSON.parse(text), savedAt })
    ls.set(legacyKey(world), json)
    await idbPut({ world, savedAt, json, sum: checksum(json) })
  }
  for (const [k, v] of Object.entries(plan.settings)) if (k !== 'bikeland-world') ls.set(k, v)
  if (!plan.states[WORLD_ID]) {
    const target = plan.settings['bikeland-world'] && plan.states[plan.settings['bikeland-world']] ? plan.settings['bikeland-world'] : Object.keys(plan.states)[0]
    ls.set('bikeland-world', target)
  }
  location.reload()
}

export function fmtDate(t: number): string {
  const d = new Date(t)
  const today = new Date()
  const time = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  if (d.toDateString() === today.toDateString()) return `aujourd’hui à ${time}`
  return `${d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} à ${time}`
}
