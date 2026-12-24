// Le canyon et l'île ont trois pistes et leurs propres terrains : tout ce que le jeu y demande doit y être faisable.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fakeStorage } from './testing'

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules() })

async function load(world: string) {
  vi.stubGlobal('localStorage', fakeStorage({ 'bikeland-world': world }))
  vi.resetModules()
  const data = await import('./data')
  const { newGame } = await import('./state')
  const { ELEMENT_MAX } = await import('./progress')
  const sim = await import('./sim')
  const lists: [string, { id: string }[]][] = [
    ['animal:', (await import('./content/animals')).ANIMALS], ['surprise:', (await import('./content/surprises')).SURPRISES],
    ['excuse:', (await import('./content/excuses')).EXCUSES], ['nuit:', (await import('./content/nights')).NIGHTS],
    ['farfelu:fait-', (await import('./content/feats')).FEATS], ['voyage:vu-', (await import('./content/trips')).TRIPS],
  ]
  /** Des parcs au maximum, chacun aménagé autrement : un style, un mélange, ou le plus de combos possible. */
  const parks = ['flow', 'saut', 'technique', 'mélange', 'combos'].map((plan) => {
    const s = newGame()
    for (const p of data.PISTES) {
      const st = s.pistes[p.id]
      st.open = true; st.lit = true; st.cond = 100
      const fits = data.ELEMENTS.filter((e) => e.levels.includes(p.level)).map((e) => e.id as string)
      const styled = fits.filter((x) => data.STYLE[x] === plan)
      st.slots = st.slots.map((_, i) => (plan === 'combos' ? null : (styled.length ? styled : fits)[i % (styled.length || fits.length)]))
      if (plan === 'combos') st.slots.forEach((_, i) => {
        const scored = fits.map((x) => { st.slots[i] = x; return [sim.pisteCombos(s, p.id).filter((c) => data.COMBOS.some((k) => k.name === c.name)).length, x] as const })
        st.slots[i] = scored.reduce((a, b) => (b[0] > a[0] ? b : a))[1]
      })
      st.lv = st.lv.map(() => ELEMENT_MAX)
    }
    s.xp = 1e9
    s.lastDay = { ...s.today, riders: 3000, satisfaction: 99 }
    Object.assign(s.content.counters, { races: 60, saluts: 100, 'tresor:pas': 6, 'tresor:pas2': 6 })
    for (const [key, list] of lists) for (const x of list) s.content.counters[key + x.id] = 1
    return s
  })
  /** Les terrains manquent pour tout bâtir : on essaie tous les bâtiments, par paquets. */
  const all = data.CONSTRUCTIBLES.map((b) => b.id), places = data.LOTS.filter((l) => !l.initial).map((l) => l.id)
  const settle = (from: number) => parks.forEach((s) => places.forEach((id, i) => {
    const b = all[(from + i) % all.length]
    s.lots[id].building = b
    for (const u of data.BUILDINGS[b].upgrades) s.buildings[b].levels[u.id] = u.costs.length
  }))
  return { data, parks, settle, rounds: all.length }
}

/** Peints eux aussi pour chaque pays, sans être des bâtiments à construire. */
const DECOR = ['parking', 'chantier', 'depart', 'arrivee', 'tribune', 'podium']

describe('autres montagnes : tout est faisable', () => {
  for (const world of ['canyon', 'ile'] as const) {
    it(`${world} : chaque bâtiment a son image, celle du pays quand elle est peinte`, async () => {
      const { data } = await load(world), { LOCAL_HOUSES, elementFile, houseFile, spriteArt } = await import('./houseArt')
      const images = Object.keys(import.meta.glob('/public/art/**/*.png'))
      for (const b of data.CONSTRUCTIBLES) expect(images, b.id).toContain('/public/art/' + houseFile(b.id))
      for (const id of Object.keys(LOCAL_HOUSES)) {
        if (!DECOR.includes(id)) expect(data.BUILDINGS, id).toHaveProperty(id)
        expect(images, id).toContain('/public/art/' + houseFile(id))
        const { file, footCenter } = spriteArt(id)
        expect(file).toBe(`batiments/${id}-${world}.png`)
        expect(footCenter![1], id).toBeGreaterThan(0.5)
        expect(footCenter![1], id).toBeLessThan(id === 'tyrolienne' ? 0.85 : 0.75) // la tour est haute
      }
      expect(Object.keys(LOCAL_HOUSES).length).toBe(30 + DECOR.length)
      for (const el of data.ELEMENTS) expect(images, el.id).toContain('/public/art/' + elementFile(el.id))
      expect(images).toContain(`/public/art/batiments/solaire-mat-${world}.png`)
    })
    it(`${world} : l’hôtel et le spa portent un nom du pays, jusque dans les objectifs`, async () => {
      const { data } = await load(world), { OBJECTIVES } = await import('./objectives')
      const { hebergement, spa } = data.BUILDINGS
      expect(hebergement.name).toMatch(/^Hôtel du /)
      const titles = OBJECTIVES.map((o) => o.title).join('|')
      expect(titles).toContain(`Construis l’${hebergement.name}`)
      expect(titles).toContain(`Construis le ${spa.name}`)
      expect(titles).not.toMatch(/chalet|Cimes/i)
    })
    it(`${world} : les stars se présentent à la mode du pays`, async () => {
      const { parks: [s] } = await load(world)
      const { meetStar, starWords } = await import('./content/starTalk')
      const { STAR_HERE } = await import('./content/starHere'), { hosting } = await import('./content/hosting'), { scenesHere } = await import('./content/hostingHere')
      s.starToday = 'star3'
      expect(hosting(s)!.scene).toEqual(scenesHere(world, 'star3')[0])
      for (const [id, h] of Object.entries(STAR_HERE[world])) {
        s.stars[id] = { visits: 1 }
        expect(meetStar(s, id)).toEqual({ again: false, text: h.hello })
        expect(starWords(s, id)).toEqual(expect.arrayContaining(h.lines))
      }
    })
    it(`${world} : histoires des stars et chroniques`, async () => {
      const { parks, settle, rounds } = await load(world)
      const { STORIES, chaptersOf } = await import('./content/stories')
      const tomes = [(await import('./content/chronicles')).CHRONICLES, (await import('./content/chronicles2')).CHRONICLES_2, (await import('./content/chronicles3')).CHRONICLES_3,
        (await import('./content/chronicles4')).CHRONICLES_4, (await import('./content/chronicles5')).CHRONICLES_5, (await import('./content/chronicles6')).CHRONICLES_6]
      const goals = [...Object.values(STORIES).flat(), ...Object.keys(STORIES).flatMap((id) => chaptersOf(parks[0], id)), ...tomes.flatMap((t) => t[world].chapters)]
      const best = goals.map(() => 0)
      for (let r = 0; r < rounds; r += 3) {
        settle(r)
        goals.forEach((g, i) => { for (const s of parks) best[i] = Math.max(best[i], g.progress(s)[0]) })
      }
      expect(goals.map((g, i) => [g.title, g.goal, best[i], g.progress(parks[0])[1]]).filter((g) => (g[2] as number) < (g[3] as number))).toEqual([])
    })
    it(`${world} : les stars ont leur histoire du pays, sauf celles déjà commencées`, async () => {
      const { parks: [s] } = await load(world)
      const { STORIES, chaptersOf, currentChapter, finishChapter } = await import('./content/stories')
      const { STORIES_FAR } = await import('./content/starStoriesFar'), { STARS } = await import('./events')
      const far = STORIES_FAR[world]!
      expect(Object.keys(far).sort()).toEqual(STARS.map((x) => x.id).sort())
      const texts = Object.values(far).flat().flatMap(([title, say, , thanks]) => [title, say, thanks])
      expect(new Set(texts).size).toBe(texts.length)
      for (const t of texts) { expect(t.length, t).toBeLessThanOrEqual(190); expect(t, t).not.toMatch(/['"]|sapin|vache|neige|forêt|vallée|marmotte/i) }
      for (const [id, l] of Object.entries(far)) {
        expect(l, id).toHaveLength(4)
        for (const [i, c] of l.entries()) expect(c[0]).not.toBe(STORIES[id][i].title)
      }
      s.stars.star1 = { visits: 1 }; s.stars.star4 = { visits: 1 }
      s.content.stories.star4 = 2 // une partie d'avant, au milieu de l'histoire des Alpes
      expect(currentChapter(s, 'star4')!.title).toBe(STORIES.star4[2].title)
      expect(currentChapter(s, 'star1')!.title).toBe(far.star1[0][0])
      expect(finishChapter(s, 'star1', 'Léa')!.thanks).toBe(far.star1[0][3])
      expect(currentChapter(s, 'star1')).toMatchObject({ title: far.star1[1][0], out: STORIES.star1[1].out })
      expect(chaptersOf(s, 'star4')).toBe(STORIES.star4)
    })
    it(`${world} : rien à toucher n’est caché sous un terrain`, async () => {
      const { data } = await load(world)
      const { FAUNA } = await import('./content/animals')
      const { placesOf } = await import('./content/landmarks')
      const { MAP } = data
      const inside = (p: { x: number; y: number }) => p.x > MAP.x && p.x < MAP.x + MAP.w && p.y > MAP.y && p.y < MAP.y + MAP.h
      const under = (p: { x: number; y: number }) => data.LOTS.filter((l) => Math.abs(l.x - p.x) < 60 && l.y > p.y - 30 && l.y < p.y + 95).map((l) => l.id)
      const wrong = [...FAUNA[world].spots.map((p) => ({ ...p, name: p.hint })), ...placesOf(world).map((p) => ({ ...p, name: p.place }))]
        .filter((p) => !inside(p) || under(p).length).map((p) => [p.name, p.x, p.y, under(p)])
      expect(wrong).toEqual([])
    })
    it(`${world} : aucun texte de montagne enneigée`, async () => {
      const { data } = await load(world)
      const { DILEMMAS } = await import('./content/dilemmas'), { HOLIDAYS, MOVABLE } = await import('./content/holidays')
      const { NIGHTS } = await import('./content/nights'), { RACER_TALK } = await import('./content/racerTalk')
      const here = <T extends object>(l: T[]) => l.filter((x) => { const w = (x as { world?: string | string[] }).world; return !w || w.includes(world) })
      const texts = [...here(data.EVENTS), ...here(DILEMMAS), ...HOLIDAYS, ...MOVABLE, ...NIGHTS, RACER_TALK].map((x) => JSON.stringify(x))
      const alpine = /(^|[^a-zà-ÿ])(vaches?|marmottes?|chamois|mélèzes?|raclette|alpages?)(?![a-zà-ÿ])/i
      expect(texts.filter((t) => alpine.test(t)).map((t) => t.slice(0, 90))).toEqual([])
    })
    it(`${world} : les enquêtes ont leur ordre, sauf dans une partie qui en avait déjà ouvert`, async () => {
      await load(world)
      const { newGame } = await import('./state'), M = await import('./content/mystery'), { ALBUM } = await import('./content/album')
      const fresh = () => { const s = newGame(); s.xp = 1e6; s.totalDays = 10; return s }
      const s = fresh()
      M.tickMystery(s)
      const order = M.casesOf(s)
      expect(new Set(order)).toEqual(new Set(M.CASES))
      expect(order).toHaveLength(M.CASES.length)
      expect(M.openCase(s)!.file).toBe(order[0])
      expect(M.CASES.slice(0, 3)).not.toContain(order[0]) // pas les mêmes débuts que dans les Alpes
      expect([order[15].id, order[16].id, order.at(-1)!.id]).toEqual(['moustache', 'pantoufle', 'coeur'])
      M.accuse(s, M.culprit(order[0]))
      const page = ALBUM.find((p) => p.id === 'enquetes')!
      expect(page.items.filter((x) => page.found(s, x.key)).map((x) => x.name)).toEqual([order[0].title])
      const old = fresh()
      old.content.counters['enquete:closes'] = 2
      M.tickMystery(old)
      expect(M.openCase(old)!.file).toBe(M.CASES[2])
    })
    it(`${world} : tout avis du livre d’or a ses trois versions`, async () => {
      await load(world)
      const { REVIEW_TEMPLATES } = await import('./content/guestbook'), { MORE_REVIEWS } = await import('./content/reviews2')
      const { LOCAL_REVIEWS_AGAIN, REVIEWS_AGAIN } = await import('./content/reviews3')
      const again = { ...MORE_REVIEWS, ...REVIEWS_AGAIN, ...LOCAL_REVIEWS_AGAIN }
      expect(REVIEW_TEMPLATES.map((t) => t.id).filter((id) => !again[id] && id !== 'event' && !id.startsWith('jour-'))).toEqual([])
    })
    it(`${world} : la gazette commence par les feuilletons du pays, sauf si elle paraissait déjà`, async () => {
      await load(world)
      const { newGame } = await import('./state'), { SAGA, writeGazette } = await import('./content/gazette'), { LOCAL_SAGA } = await import('./content/gazetteFar')
      const mine = LOCAL_SAGA[world]!
      expect(new Set([...mine, ...SAGA]).size).toBe(mine.length + SAGA.length)
      for (const t of mine) { expect(t.length, t).toBeLessThanOrEqual(140); expect(t).not.toMatch(/['"]|sapin|neige|marmotte|vache/) }
      const week = (no: number) => {
        const s = newGame()
        Object.assign(s, { day: 8, totalDays: 8, history: Array.from({ length: 7 }, (_, i) => ({ day: i + 1, revenue: 1000, riders: 100, sat: 70 })) })
        if (no) s.content.counters.gazette = no
        return writeGazette(s)!.saga
      }
      expect([week(0), week(5), week(SAGA.length)]).toEqual([mine[0], SAGA[5], mine[0]])
    })
  }
  it('la première année à thème change d’une montagne à l’autre, sans toucher une année en cours', async () => {
    const first: string[] = []
    for (const world of ['alpes', 'canyon', 'ile'] as const) {
      await load(world)
      const { newGame } = await import('./state'), S = await import('./content/seasons')
      const s = newGame()
      s.year = 2
      expect(S.seasonTheme(s)).toBe(S.SEASON_THEMES[0]) // une partie déjà dans cette année la garde
      S.announceTheme(s)
      first.push(S.seasonTheme(s)!.id)
      expect(s.news.at(-1)!.title).toBe(S.seasonTheme(s)!.name)
      const seen = new Set<string>()
      for (let y = 2; y < 2 + S.SEASON_THEMES.length; y++) { s.year = y; seen.add(S.seasonTheme(s)!.id) }
      expect(seen.size).toBe(S.SEASON_THEMES.length)
      const young = newGame(), promised = S.nextParkTheme(young)
      young.prestige.count = 1
      S.announceTheme(young, true)
      expect(S.seasonTheme(young)).toBe(promised)
    }
    expect(new Set(first).size).toBe(3)
  })
  it('au même jour de parc, chaque montagne pose ses propres questions', async () => {
    const asked: Record<string, string[]>[] = []
    for (const world of ['alpes', 'canyon', 'ile'] as const) {
      await load(world)
      const { newGame } = await import('./state'), R = await import('./content/repairs'), { orders } = await import('./content/orders')
      const { lumps } = await import('./content/mud'), { facts } = await import('./content/timeline'), { surprise } = await import('./content/surprises')
      const { inTurn } = await import('./content/returning'), { DUEL_LOST } = await import('./content/duel')
      const days = Array.from({ length: 20 }, (_, i) => { const s = newGame(); s.xp = 1e6; s.totalDays = 3 + i; s.time = 700; return s })
      asked.push({
        atelier: days.map((s) => R.bikes(s).map((b) => b.fault.id).join()), secours: days.map((s) => R.bikes(s, 'secours').map((b) => b.fault.id).join()),
        snack: days.map((s) => orders(s).map((o) => o.text).join()), lavage: days.map((s) => JSON.stringify(lumps(s))),
        musee: days.map((s) => facts(s).map((f) => f.year).join()), objet: days.filter((s) => s.totalDays % 2).map((s) => surprise(s)?.item.id ?? ''),
        duel: [inTurn(DUEL_LOST, 0)],
      })
    }
    for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) for (const k of Object.keys(asked[a])) {
      const same = asked[a][k].filter((x, i) => x === asked[b][k][i]).length
      expect(same / asked[a][k].length, `${k}, ${a} et ${b}`).toBeLessThan(0.3)
    }
  })
  it('les terrains, les nuits et le Guide ne parlent ni de pré ni de forêt dans le désert', async () => {
    const names = new Set<string>()
    for (const world of ['alpes', 'canyon', 'ile'] as const) {
      await load(world)
      const { TRAITS } = await import('./spots'), { NIGHTS } = await import('./content/nights'), { NIGHTS_AGAIN } = await import('./content/nightsAgain')
      const { newGame } = await import('./state'), { ANGLES } = await import('./content/gazette')
      names.add(TRAITS.calme.name)
      if (world === 'alpes') continue
      const bad = ANGLES.find((u) => u.id === 'guide-bas')!, s = newGame(), week = {} as Parameters<typeof bad.title>[1]
      for (const x of [TRAITS.calme.name, NIGHTS.find((n) => n.id === 'filantes')!.text, NIGHTS_AGAIN.filantes.text, bad.title(s, week), bad.lead(s, week)]) expect(x, world).not.toMatch(/\bpré\b|herbe|forêt|bûcheron/)
    }
    expect(names.size).toBe(3)
  })
})
