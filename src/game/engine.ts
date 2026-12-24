// Moteur : possède l'état, fait tourner la simulation, sauvegarde, et prévient l'interface.
import type { Camera } from './camera'
import { claimMonthGoal, monthGoal } from './content/monthGoals'
import { upgradeTale } from './content/upgradeTales'
import { touchLandmark } from './content/landmarks'
import { tillFind } from './content/tillFinds'
import { launchCampaign } from './content/campaigns'
import { lightUp } from './content/lights'
import { placeOf } from './content/places'
import { workDone } from './content/reinforce'
import { courseDone } from './content/courses'
import { houseStage, noteHouse } from './content/houseNames'
import { BRAVOS } from './content/bravos'
import { PERK_LINES, TALENT_LINES, elementGesture, gesture, upgradeGesture } from './content/gestures'
import { trophyTitle } from './content/trophyTitles'
import { handKeys } from './content/farewell'
import type { BuildingId, Constructible, Style } from './data'
import { deserialize, newGame, serialize, type GameState } from './state'
import { clearSave, savedElsewhere, snapshotNow, suspendSaves, takePreloaded, writeSave } from './save'
import * as sim from './sim'
import { claim, claimAll } from './objectives'
import { buyGemPerk, campaignDays, offlineMaxSeconds, type PerkId, applyPrestige, buyTalent, canPrestige, claimAllTrophies, claimTrophy, prestigeStars, type TalentId } from './progress'
import { openBuilding, openTrail } from './content/openings'
import { introduce } from './content/staff'
import { signContract, type ContractKind } from './contracts'
import { acceptBooking } from './bookings'
import { AUTOGRAPHS } from './content/autographs'
import { finishOrders, orders, type Order } from './content/orders'
import { finishMud, lumps, type Lump } from './content/mud'
import { finishPump } from './content/pump'
import { finishSky } from './content/sky'
import { takeTicket } from './content/show'
import { ASKED, finishTidy } from './content/tidy'
import { finishParcels, type Drop } from './content/parcel'
import { keepRide, wheelRider } from './content/wheelRiders'
import { finishRace, type Race } from './content/wheelRaces'
import { finishRide, finishWheel, type Feat } from './content/freewheelRun'
import { ROUNDS, finishEncore } from './content/encore'
import { finishLeaps, type Leap } from './content/leap'
import { facts, finishTimeline, type Fact } from './content/timeline'
import { stampTour } from './content/tour'
import { accuse } from './content/mystery'
import { host } from './content/hosting'
import { payVisit } from './content/visits'
import { finishPhotos, shots, type Point as Aim, type Shot } from './content/photos'
import { bikes, finishRepairs, type BenchId, type Bike } from './content/repairs'
import { rivalToday, type RivalToday } from './content/rivals'
import { descent, descentDone, finishDescent, type Passage } from './content/descent'
import { answer, isAsking, question, type Question } from './content/askers'
import { GROUP_PHOTO_GEMS, shootGroup } from './content/groupPhoto'
import { lastPage } from './content/memoirs'
import { refusal } from './content/refusals'
import { markEnd } from './content/epilogues'
import { eventText } from './content/eventEffects'
import { rememberTalk } from './content/goodnights'
import { DUO_GEMS, crossPaths } from './content/duos'
import { claimRounds } from './content/rounds'
import { isRegular, talkRegular } from './content/regulars'
import { NOTES, deliver, noteToday } from './content/littleNotes'
import { RACER_GEMS, meetRacer, racerOf, racersMet } from './content/racerTalk'
import { STAR_GEMS, meetStar } from './content/starTalk'
import { riderAt, riderName, riderThought } from './content/thoughts'
import { claimDaily } from './daily'
import { claimAlbum, noteAlbum } from './content/album'
import { finishChronicleChapter } from './content/chronicles'
import { finishChapter, type Chapter } from './content/stories'
import { findItem } from './content/lostfound'
import { bury, digUp } from './content/capsule'
import { serveFlavor } from './content/flavors'
import { closeFile } from './content/lexicon'
import { setTable } from './content/tilt'
import { lightPanels } from './content/panels'
import { sortLockers } from './content/lockers'
import { trySafe } from './content/safes'
import { pitchCamp } from './content/pitchCamp'
import { seatDinner } from './content/seating'
import { finishQuiz } from './content/paperQuiz'
import { setParkName } from './content/parkname'
import { closeSeason } from './content/races'
import { announceTheme } from './content/seasons'
import { ceremony, writePage } from './content/yearbook'
import { UNMASKED, isInspector, unmask } from './content/guide'
import { pickSurprise } from './content/surprises'
import { greetDate, openGift } from './content/holidays'
import { guessSanta } from './content/secretSanta'
import { inviteVow, takeVow } from './content/vows'
import { closeRetro, inviteRetro } from './content/retro'
import { snapAnimal } from './content/animals'
import { careDog, type Care } from './content/dog'
import { planParty, type Slot } from './content/festival'
import { dig, riddle } from './content/treasure'
import { HINT_GAP, condense, upNext } from './content/digest'
import { noteTold } from './content/quietDays'
import { announce, cancelFeat } from './content/feats'
import { sendReply } from './content/smallads'
import { count } from './content/state'
import { sendBus, type Bag } from './content/trips'
import { teach } from './content/pupils'
import { judge } from './content/monitors'
import { setTraining } from './content/coach'
import { applyTrailNames, nameTrail } from './content/trailnames'
import { setProno } from './content/pronos'
import { whisper } from './content/tailored'
import { EXCUSES, EXCUSE_GEMS, bookFull, excusesHeard, fallenAt, hearExcuse } from './content/excuses'
import { counterPloy, ployOf } from './content/ploys'
import { ring } from './content/raceLive'
import { sponsorPro } from './content/races'
import { STARS, starDef } from './events'
import { resolveDilemma, type Resolution } from './content/dilemmas'
import { BUILDINGS, EVENTS, LOTS, PISTES, WORLD_ID, levelOf } from './data'
import { suits } from './spots'
import { fr } from '../ui/content/text'
import { haptic } from '../ui/haptics'
import { setNight, sfx } from '../ui/audio'

export type Selection =
  | { type: 'building'; id: BuildingId }
  | { type: 'slot'; pisteId: string; slot: number; sx: number; sy: number; replace?: boolean } // place libre ou « replace » : la roue ; sinon la fiche de l'élément
  | { type: 'piste'; pisteId: string }
  | { type: 'lot'; lotId: string; want?: BuildingId } // want : bâtiment déjà choisi à l'ouverture
  | null

type Listener = () => void

export class Engine {
  private current!: GameState
  get state(): GameState { return this.current }
  /** Toute partie chargée, restaurée ou neuve passe par ici : les pistes prennent les noms qu'elle contient. */
  set state(s: GameState) { this.current = s; applyTrailNames(s) }
  speed = 1
  paused = false
  selection: Selection = null
  toast: { text: string; id: number } | null = null
  welcome: { seconds: number; gain: number } | null = null
  /** change à chaque modification de structure (pistes, bâtiments) pour redessiner */
  structVersion = 0
  private uiVersion = 0
  private listeners = new Set<Listener>()
  private saveTimer = 0
  private lastLevel = 1
  private lastDay = 0
  private building = new Set<string>()
  /** grande annonce (niveau, événement du jour) */
  banner: { title: string; text: string; id: number; img?: string } | null = null
  private newsTimer = 0
  private hintTimer = 0
  /** demande à la caméra de se centrer sur un point du monde */
  focus: { x: number; y: number; id: number } | null = null
  /** la caméra suit le premier de la finale, jusqu'à ce que le joueur touche la carte */
  chasing = false
  private uiTimer = 0

  constructor() {
    const { state: loaded, note } = takePreloaded()
    if (note) setTimeout(() => this.showToast(note), 1500)
    if (loaded) {
      this.state = loaded
      this.creditAbsence((Date.now() - loaded.savedAt) / 1000)
      this.lastLevel = levelOf(loaded.xp)
    } else {
      this.state = newGame()
    }
  }

  /** Verse les gains des gérants après une absence (page rechargée ou appli revenue au premier plan). */
  private creditAbsence(seconds: number) {
    const gain = sim.offlineGains(this.state, seconds)
    if (gain <= 0) return
    this.state.money += gain
    // ces recettes comptent aussi pour les trophées et le prochain parc
    this.state.stats.revenue += gain
    this.state.prestige.runRevenue += gain
    const seen = this.welcome // absence précédente pas encore lue : on cumule
    this.welcome = { seconds: Math.min(seconds, offlineMaxSeconds(this.state)) + (seen?.seconds ?? 0), gain: gain + (seen?.gain ?? 0) }
  }

  private hiddenAt = 0
  /** L'appli passe en arrière-plan : iOS la fige sans la fermer, on sauvegarde et on note l'heure. */
  pageHidden() {
    if (!this.hiddenAt) this.hiddenAt = Date.now()
    this.save()
  }
  pageVisible() {
    if (!this.hiddenAt) return
    if (savedElsewhere()) { // jouée dans un autre onglet entre-temps : on reprend cette partie-là
      suspendSaves()
      location.reload()
      return
    }
    const seconds = (Date.now() - this.hiddenAt) / 1000
    this.hiddenAt = 0
    this.creditAbsence(seconds)
    this.save()
    this.notify()
  }

  // --- abonnement pour React (useSyncExternalStore) ---
  subscribe = (l: Listener) => {
    this.listeners.add(l)
    return () => this.listeners.delete(l)
  }
  getVersion = () => this.uiVersion
  notify() {
    this.uiVersion++
    this.listeners.forEach((l) => l())
  }

  update(realDt: number) {
    const dt = Math.min(realDt, 0.1)
    if (!this.paused) {
      // sous-pas pour garder la simulation stable en vitesse ×4
      const steps = this.state.dayOver > 0 ? 1 : this.speed // le bilan du soir reste lisible en accéléré
      try {
        for (let i = 0; i < steps; i++) sim.tick(this.state, dt)
      } catch (err) { this.recover(err) }
    }
    this.watch(realDt)
    setNight(this.state.time >= 18 * 60 || this.state.dayOver > 0)
    this.saveTimer += realDt
    if (this.saveTimer > 5) { this.saveTimer = 0; this.save() }
    this.uiTimer += realDt
    if (this.uiTimer > 0.2) { this.uiTimer = 0; greetDate(this.state, new Date()); inviteVow(this.state, new Date()); inviteRetro(this.state, new Date()); this.notify() }
  }

  private crashes = 0
  /** Erreur dans la simulation : on vide le parc de ses riders et on repart, plutôt que de figer la partie. */
  private recover(err: unknown) {
    console.error(err)
    const clean = deserialize(serialize(this.state))
    if (!clean || ++this.crashes > 5) {
      this.paused = true
      this.showToast('Un problème bloque la partie. Relance le jeu.')
      return
    }
    this.state = clean
    this.structVersion++
  }

  save() { writeSave(this.state) }

  /** Détecte les moments à annoncer : niveau gagné, chantier fini, nouvelle journée. */
  private watch(realDt: number) {
    const s = this.state
    const lvl = levelOf(s.xp)
    if (lvl > this.lastLevel && this.lastLevel > 0) {
      s.gems += 5 * (lvl - this.lastLevel)
      haptic('heavy')
      sfx('level')
      this.levelUp = { from: this.levelUp?.from ?? this.lastLevel, to: lvl, gems: (this.levelUp?.gems ?? 0) + 5 * (lvl - this.lastLevel) }
      this.notify()
      this.structVersion++
    }
    this.lastLevel = lvl
    for (const [id, lot] of Object.entries(s.lots)) {
      if (lot.buildLeft > 0) this.building.add(id)
      else if (this.building.has(id)) {
        this.building.delete(id)
        this.structVersion++
        if (lot.building && lot.building !== 'parking' && !openBuilding(s, lot.building)) this.showToast(`${BUILDINGS[lot.building].name} : construction terminée !`)
      }
    }
    // annonces de la simulation (compétitions, stars), une à la fois
    s.news = condense(s.news)
    this.newsTimer -= realDt
    this.hintTimer -= realDt
    const at = this.newsTimer <= 0 ? upNext(s.news, this.hintTimer <= 0) : -1
    if (at >= 0) {
      const [n] = s.news.splice(at, 1)
      noteTold(s)
      if (n.hint) this.hintTimer = HINT_GAP
      this.banner = { ...n, id: Date.now() }
      this.newsTimer = 4.5
      haptic('heavy')
      sfx(/podium-|ouvre-|^b:/.test(n.img ?? '') ? 'cheer' : 'level')
      this.notify()
    }
    if (s.totalDays !== this.lastDay) {
      this.structVersion++
      if (this.lastDay && s.event) {
        const ev = EVENTS.find((e) => e.id === s.event)
        if (ev) this.showBanner(ev.name, eventText(ev), ev.scene ? 'histoires/' + ev.scene : ev.icon)
      }
      this.lastDay = s.totalDays
    }
  }
  /** L'étiquette du jour, touchée : l'annonce du matin revient, sans attendre son tour. */
  retellEvent() {
    const ev = sim.eventDef(this.state)
    if (ev) this.showBanner(ev.name, eventText(ev), ev.scene ? 'histoires/' + ev.scene : ev.icon)
  }
  /** L'étiquette de la star, touchée : la carte va vers elle si elle est là. */
  findStar() {
    const s = this.state, star = STARS.find((x) => x.id === s.starToday)
    if (!star) return
    const r = s.riders.find((x) => x.star === star.id && x.phase !== 'gone')
    if (r) this.focusOn(r.x, r.y)
    this.showToast(r ? `${star.name} est ici. Touche son vélo pour lui parler.` : `${star.name} n’est pas sur les pistes pour l’instant.`)
  }
  showBanner(title: string, text: string, img?: string) {
    this.banner = { title, text, id: Date.now(), img }
    this.notify()
  }

  // --- actions ---
  private apply(r: sim.Result, okText?: string) {
    if (r.ok) {
      this.structVersion++
      noteAlbum(this.state)
      haptic('success')
      sfx('buy')
      if (okText) this.showToast(okText)
      this.save()
    } else { haptic('light'); sfx('error'); this.showToast(refusal(this.state, r.reason)) }
    this.notify()
    return r.ok
  }
  showToast(text: string) {
    this.toast = { text, id: Date.now() }
    this.notify()
  }
  nameTrail(id: string, name: string): boolean {
    if (!nameTrail(this.state, id, name)) { haptic('light'); sfx('error'); this.showToast('Une autre piste porte déjà ce nom'); return false }
    haptic('success'); sfx('build')
    this.structVersion++
    this.notify(); this.save()
    return true
  }
  nameParc(name: string) { setParkName(this.state, name); this.notify(); this.save() }
  question: (Question & { who: string }) | null = null // la question d'un visiteur, affichée en grand
  answerQuestion(choice: number) {
    const r = this.question && answer(this.state, this.question, choice)
    if (!r) return null
    haptic(r.good ? 'success' : 'light'); sfx(r.good ? 'coin' : 'error')
    this.notify(); this.save()
    return r
  }
  closeQuestion() { this.question = null; this.notify() }
  tailoring: string | null = null // le rider à court d'excuses, affiché en grand
  whisperExcuse(picks: number[]) {
    const r = whisper(this.state, picks)
    if (!r) return null
    haptic(r.score === picks.length ? 'success' : 'light'); sfx('coin')
    this.notify(); this.save()
    return r
  }
  closeExcuse() { this.tailoring = null; this.notify() }
  note = -1 // le petit mot d'un habitué, affiché en grand : son rang, ou -1
  deliverNote(id: string) {
    const r = deliver(this.state, this.note, id)
    if (!r) return null
    rememberTalk(this.state, NOTES[this.note].from)
    haptic(r.ok ? 'success' : 'light'); sfx('coin')
    this.notify(); this.save()
    return r
  }
  closeNote() { this.note = -1; this.notify() }
  descending: { id: string; run: Passage[]; rival: RivalToday | null; picks: number[]; fast: boolean } | null = null // la descente du patron, figée au départ : minuit peut passer
  openDescent(id: string, fast = false) { this.descending = { id, run: descent(this.state, id), rival: rivalToday(this.state), picks: [], fast }; this.notify() }
  /** Un choix d'allure de plus. */
  pickLine(choice: number) { this.descending?.picks.push(choice); this.notify() }
  arrive() {
    const d = this.descending, r = d && !descentDone(this.state) ? finishDescent(this.state, d.id, d.picks, d.run, d.rival, d.fast) : null
    if (!r) return null
    stampTour(this.state, 'descente', r.medal === 0)
    haptic('success'); sfx(r.medal ? 'coin' : 'level')
    this.notify(); this.save()
    return r
  }
  repairing: { id: BenchId; run: Bike[]; picks: number[] } | null = null // les trois vélos de l'atelier, ou les trois blessés du poste
  openRepairs(id: BenchId = 'atelier', hard = false) { this.hard = hard; this.repairing = { id, run: bikes(this.state, id, hard), picks: [] }; this.notify() }
  pickFault(choice: number) { this.repairing?.picks.push(choice); this.notify() }
  endRepairs() {
    const d = this.repairing, r = d && finishRepairs(this.state, d.run, d.picks, d.id, this.hard)
    if (!r) return null
    stampTour(this.state, d.id, r.good === d.run.length)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  hard = false // la version corsée de l'activité ouverte
  serving: { run: Order[]; picks: number[][]; at: number; step: 'ecoute' | 'sert' | 'suite' } | null = null // le coup de feu, au snack
  openOrders(hard = false) { this.hard = hard; this.serving = { run: orders(this.state, hard), picks: [[]], at: 0, step: 'ecoute' }; this.notify() }
  hearOrder() { if (this.serving) this.serving.step = 'sert'; this.notify() }
  /** Pose une chose de plus sur le plateau ; le plateau plein part tout de suite. */
  serve(choice: number) {
    const d = this.serving
    if (!d || d.step !== 'sert') return
    d.picks[d.at].push(choice)
    if (d.picks[d.at].length === d.run[d.at].lines.length) d.step = 'suite'
    this.notify()
  }
  nextOrder() { const d = this.serving; if (d) { d.at++; d.picks.push([]); d.step = 'ecoute' } this.notify() }
  endOrders() {
    const d = this.serving, r = d && finishOrders(this.state, d.run, d.picks, this.hard)
    if (!r) return null
    stampTour(this.state, 'snack', r.good === d.run.length)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  shooting: { run: Shot[]; taken: Aim[]; shown: boolean } | null = null // la bonne photo, au studio
  openPhotos(hard = false) { this.hard = hard; this.shooting = { run: shots(this.state), taken: [], shown: false }; this.notify() }
  takePhoto(at: Aim) {
    const d = this.shooting
    if (!d || d.shown || d.taken.length >= d.run.length) return
    d.taken.push(at); d.shown = true
    this.notify()
  }
  nextPhoto() { if (this.shooting) this.shooting.shown = false; this.notify() }
  endPhotos() {
    const d = this.shooting, r = d && finishPhotos(this.state, d.run, d.taken, this.hard)
    if (!r) return null
    stampTour(this.state, 'photo', r.good === d.run.length)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  washing: { run: Lump[]; picks: number[]; shown: boolean } | null = null // sous la boue, au lavage
  openMud(hard = false) { this.hard = hard; this.washing = { run: lumps(this.state), picks: [], shown: false }; this.notify() }
  nameLump(choice: number) {
    const d = this.washing
    if (!d || d.shown || d.picks.length >= d.run.length) return
    d.picks.push(choice); d.shown = true
    this.notify()
  }
  nextLump() { if (this.washing) this.washing.shown = false; this.notify() }
  endMud() {
    const d = this.washing, r = d && finishMud(this.state, d.run, d.picks, this.hard)
    if (!r) return null
    stampTour(this.state, 'lavage', r.good === d.run.length)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeMud() { this.washing = null; this.notify() }
  dating: { run: Fact[]; picks: number[]; shown: boolean } | null = null // la frise, au musée
  openTimeline(hard = false) { this.hard = hard; this.dating = { run: facts(this.state, hard), picks: [], shown: false }; this.notify() }
  placeFact(gap: number) {
    const d = this.dating
    if (!d || d.shown || d.picks.length >= d.run.length - 1) return
    d.picks.push(gap); d.shown = true
    this.notify()
  }
  nextFact() { if (this.dating) this.dating.shown = false; this.notify() }
  endTimeline() {
    const d = this.dating, r = d && finishTimeline(this.state, d.run, d.picks, this.hard)
    if (!r) return null
    stampTour(this.state, 'musee', r.good === 3)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeTimeline() { this.dating = null; this.notify() }
  pumping = false // en rythme, au pumptrack
  openPump(hard = false) { this.hard = hard; this.pumping = true; this.notify() }
  /** `hits` : les numéros des creux réussis. */
  endPump(hits: number[]) {
    const r = this.pumping ? finishPump(this.state, hits, this.hard) : null
    if (!r) return null
    stampTour(this.state, 'pumptrack', r.good === 3)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closePump() { this.pumping = false; this.notify() }
  gazing = false // la séance du ciel, à l'observatoire
  openSky() { this.gazing = true; this.notify() }
  endSky(misses: number) {
    const r = this.gazing ? finishSky(this.state, misses) : null
    if (!r) return null
    takeTicket(this.state, 'ciel', r.found)
    sfx(r.first ? 'level' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeSky() { this.gazing = false; this.notify() }
  leaping = false // le grand saut, à l'airbag
  openLeap() { this.leaping = true; this.notify() }
  endLeap(leaps: Leap[]) {
    const r = this.leaping ? finishLeaps(this.state, leaps) : null
    if (!r) return null
    takeTicket(this.state, 'saut', r.best >= 9)
    haptic(r.gems ? 'success' : 'light'); sfx(r.best >= 9 ? 'level' : r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeLeap() { this.leaping = false; this.notify() }
  encoring = false // le rappel, à la scène de concert
  openEncore() { this.encoring = true; this.notify() }
  endEncore(rounds: number) {
    const r = this.encoring ? finishEncore(this.state, rounds) : null
    if (!r) return null
    takeTicket(this.state, 'rappel', r.rounds === ROUNDS)
    haptic(r.gems ? 'success' : 'light'); if (r.gems) sfx(r.gems >= 4 ? 'level' : 'coin')
    this.notify(); this.save()
    return r
  }
  closeEncore() { this.encoring = false; this.notify() }
  tidying = false // le grand rangement, au parc enfants
  openTidy() { this.tidying = true; this.notify() }
  endTidy(found: number, left: number) {
    const r = this.tidying ? finishTidy(this.state, found, left) : null
    if (!r) return null
    takeTicket(this.state, 'rangement', r.found === ASKED)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems >= 4 ? 'level' : r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeTidy() { this.tidying = false; this.notify() }
  gliding = false // roue libre : le parc attend pendant ce temps
  private glideFrom = false
  openWheel() { if (this.gliding) return; this.glideFrom = this.paused; this.gliding = this.paused = true; this.notify() }
  /** `line` : la piste roulée ; rien sur la pente du jour. */
  endWheel(feat: Feat, line?: string) {
    if (!this.gliding) return null
    const r = line ? finishRide(this.state, line, feat.distance) : finishWheel(this.state, feat)
    r.page = keepRide(this.state, wheelRider(this.state), feat.distance)
    haptic('success'); sfx(r.gems || r.page ? 'level' : r.record ? 'combo' : 'coin')
    this.notify(); this.save()
    return r
  }
  /** Une course contre un champion : `time` à la ligne, rien si le champion y est arrivé avant. */
  endRace(race: Race, time: number | null, gap: number) {
    if (!this.gliding) return null
    const r = finishRace(this.state, race, time, gap)
    haptic('success'); sfx(r.gems ? 'level' : r.won ? 'combo' : 'coin')
    this.notify(); this.save()
    return r
  }
  closeWheel() { if (!this.gliding) return; this.gliding = false; this.paused = this.glideFrom; this.notify() }
  posting = false // le colis volant, à la tyrolienne
  openParcels() { this.posting = true; this.notify() }
  endParcels(drops: Drop[]) {
    const r = this.posting ? finishParcels(this.state, drops) : null
    if (!r) return null
    takeTicket(this.state, 'colis', r.points >= 8)
    haptic(r.gems ? 'success' : 'light'); sfx(r.gems >= 4 ? 'level' : r.gems ? 'coin' : 'tap')
    this.notify(); this.save()
    return r
  }
  closeParcels() { this.posting = false; this.notify() }
  closePhotos() { this.shooting = null; this.notify() }
  closeOrders() { this.serving = null; this.notify() }
  closeRepairs() { this.repairing = null; this.notify() }
  closeDescent() { this.descending = null; this.notify() }
  private greeted = { id: 0, turn: 0 }
  /** Un tap sur un rider : il dit ce qu'il pense. Renvoie faux si personne n'est sous le doigt. */
  /** Touche l'animal du jour sur la carte : une photo dans le carnet. */
  /** Recherche du trésor : tant qu'elle est ouverte, toucher la carte creuse au lieu de saluer. */
  hunting = false
  huntSay: string | null = null
  private huntDist: number | null = null
  setHunting(on: boolean) {
    this.hunting = on && !!riddle(this.state)
    this.huntSay = null; this.huntDist = null
    this.notify()
  }
  digAt(x: number, y: number): boolean {
    if (!this.hunting) return false
    const r = dig(this.state, x, y, this.huntDist)
    if (!r) { this.setHunting(false); return false }
    if (!r.found) {
      haptic('light')
      this.huntSay = r.say; this.huntDist = r.dist
      this.notify()
      return true
    }
    haptic('success'); sfx(r.chest ? 'level' : 'coin')
    this.state.news.unshift({ title: r.chest ? 'Le trésor !' : `Trouvé : ${r.riddle.place.charAt(0).toLowerCase()}${r.riddle.place.slice(1)}`, text: `${r.chest ? r.chest.end : r.riddle.page} +${r.gems} gemmes.`, img: r.chest ? 'tresor/coffre-' + WORLD_ID : 'tresor/boite' })
    this.setHunting(false); this.save()
    return true
  }
  touchLandmark(x: number, y: number): boolean {
    const l = touchLandmark(this.state, x, y)
    if (!l) return false
    if (l.first) { haptic('success'); sfx('coin'); this.save() } else haptic('light')
    this.showToast(l.text)
    this.notify()
    return true
  }
  snapAnimal(x: number, y: number, reach: number): boolean {
    const p = snapAnimal(this.state, x, y, reach)
    if (!p) return false
    haptic('success'); sfx('coin')
    this.state.news.unshift({ title: `${p.first ? 'Première photo' : p.last ? 'Son histoire est complète' : 'Encore une photo'} : ${p.animal.name.toLowerCase()}`, text: `${p.text} +${p.gems} gemme${p.gems > 1 ? 's' : ''}.`, img: 'animaux/' + p.animal.id })
    this.notify(); this.save()
    return true
  }
  openGift() {
    const g = openGift(this.state, new Date())
    if (!g) { this.showToast('Le cadeau du jour est ouvert. Le prochain arrive demain.'); return }
    haptic('success'); sfx('level')
    this.state.news.unshift({ title: 'Le cadeau du jour', text: `${g.text} +${g.gems} gemmes.`, img: g.img })
    this.notify(); this.save()
  }
  guessSanta(id: BuildingId) {
    const r = guessSanta(this.state, new Date(), id)
    if (r) { haptic(r.ok ? 'success' : 'light'); sfx(r.ok ? 'level' : 'coin'); this.notify(); this.save() }
    return r
  }
  watchRetro() {
    const gems = closeRetro(this.state, new Date())
    if (gems) { haptic('success'); sfx('level'); this.notify(); this.save() }
    return gems
  }
  takeVow(id: string) {
    if (takeVow(this.state, new Date(), id)) { haptic('success'); sfx('level'); this.notify(); this.save() }
  }
  pickSurprise(x: number, y: number, reach: number): boolean {
    const p = pickSurprise(this.state, x, y, reach)
    if (!p) return false
    haptic('success'); sfx('coin')
    this.state.news.unshift({ title: p.title, text: `${p.text} +${p.gems} gemme${p.gems > 1 ? 's' : ''}.`, img: 'surprises/' + p.item.id })
    this.notify(); this.save()
    return true
  }
  greetRider(x: number, y: number, reach: number): boolean {
    const fallen = fallenAt(this.state, x, y, reach * 1.6)
    if (fallen && bookFull(this.state)) {
      haptic('light'); sfx('tap')
      fallen.told = true
      this.tailoring = riderName(fallen)
      this.notify()
      return true
    }
    const excuse = fallen && hearExcuse(this.state, fallen)
    if (excuse) {
      haptic('success'); sfx('coin')
      this.state.news.unshift({ title: `${riderName(fallen)} t’explique sa chute`, text: `« ${excuse.text} » +${EXCUSE_GEMS} gemme. Excuses notées : ${excusesHeard(this.state)} sur ${EXCUSES.length}.`, img: 'histoires/' + excuse.img })
      this.notify(); this.save()
      return true
    }
    const r = riderAt(this.state, x, y, reach)
    if (!r) return false
    if (!r.hi) { r.hi = true; count(this.state, 'saluts') }
    this.greeted = { id: r.id, turn: this.greeted.id === r.id ? this.greeted.turn + 1 : r.id % 2 ? 0 : r.id % 7 } // un rider sur deux parle d’abord de ce qui arrive sous ses roues
    if (isInspector(this.state, r)) {
      unmask(this.state)
      haptic('success'); sfx('level')
      this.state.news.unshift({ title: 'Inspecteur démasqué !', text: UNMASKED, img: 'guide/demasque' })
      this.notify(); this.save()
      return true
    }
    const met = r.star ? meetStar(this.state, r.star) : null
    if (met) {
      haptic('success'); sfx('coin')
      this.state.news.unshift({ title: met.again ? `${riderName(r)} te reconnaît` : `Tu rencontres ${riderName(r)}`, text: `« ${met.text} » +${STAR_GEMS} gemmes.`, img: 'portraits/' + r.star })
      this.notify(); this.save()
      return true
    }
    const photo = shootGroup(this.state, r)
    if (photo) {
      haptic('success'); sfx('coin')
      this.state.news.unshift({ title: `Photo de groupe : ${photo.name}`, text: `${photo.text} +${GROUP_PHOTO_GEMS} gemmes, photo ${photo.n} sur 3.`, img: photo.img })
      this.notify(); this.save()
      return true
    }
    const note = isRegular(this.state, r) ? noteToday(this.state) : -1
    if (note >= 0) {
      haptic('light'); sfx('tap')
      this.note = note
      this.notify()
      return true
    }
    const story = talkRegular(this.state, r)
    if (story) {
      haptic('success'); sfx('coin')
      const { who, chapter, gems } = story
      rememberTalk(this.state, who.id)
      if (chapter === who.chapters.length) markEnd(this.state, who.id)
      const duo = crossPaths(this.state, who.id)
      if (duo) this.state.news.unshift({ title: duo.title, text: `${duo.text} +${DUO_GEMS} gemmes.`, img: duo.img })
      this.state.news.unshift({ title: !chapter ? `${who.name} passe te voir` : `${who.name}, ${chapter < who.chapters.length ? `chapitre ${chapter}` : 'dernier chapitre'}`, text: `« ${story.text} » +${gems} gemme${gems > 1 ? 's' : ''}.${chapter < who.chapters.length ? '' : ' Son histoire est dans l’album.'}`, img: who.img })
      this.notify(); this.save()
      return true
    }
    if (isAsking(this.state, r)) {
      haptic('light'); sfx('tap')
      this.question = { ...question(this.state), who: riderName(r) }
      this.notify()
      return true
    }
    const racer = r.pro ? meetRacer(this.state, r) : null
    if (racer) {
      haptic('success'); sfx('coin')
      this.state.news.unshift({ title: `Tu rencontres ${riderName(r)}`, text: `« ${racer} » +${RACER_GEMS} gemme. Coureurs rencontrés : ${racersMet(this.state)} sur ${AUTOGRAPHS.length}.`, img: 'coureurs/' + racerOf(r).id })
      this.notify(); this.save()
      return true
    }
    const item = r.star ? null : findItem(this.state)
    if (item) {
      haptic('success'); sfx('coin')
      this.state.news.unshift({ title: `${riderName(r)} a trouvé : ${item.name.charAt(0).toLowerCase()}${item.name.slice(1)}`, text: `${item.found} Son propriétaire finira bien par venir.`, img: 'objets/' + item.id })
      return true
    }
    haptic('light'); sfx('tap')
    this.showToast(fr(riderThought(this.state, r, this.greeted.turn, new Date())))
    return true
  }
  select(sel: Selection) {
    if (sel) { haptic('light'); sfx('tap') }
    this.selection = sel
    this.notify()
  }
  /** photo de la vue actuelle, sans bulles ni pastilles (fournie par la scène) */
  photo: (() => HTMLCanvasElement) | null = null
  /** position à l'écran d'un point du monde (fournie par la scène), pour les bulles d'aide */
  toScreen: ((x: number, y: number) => { x: number; y: number }) | null = null
  /** niveau gagné, à fêter dès que l'écran est libre */
  levelUp: { from: number; to: number; gems: number } | null = null
  dismissLevelUp() { this.levelUp = null; this.notify() }
  /** nombre de récoltes à la main depuis l'ouverture du jeu (tutoriel) */
  collects = 0
  setPaused(p: boolean) { this.paused = p; this.notify() }
  /** passe directement au matin suivant */
  skipDayEnd() { if (this.state.dayOver > 0.05) { this.state.dayOver = 0.05; haptic('light'); this.notify() } }
  /** caméra de la scène, une fois celle-ci chargée (mini-carte) */
  camera: Camera | null = null
  focusOn(x: number, y: number) { this.focus = { x, y, id: Date.now() } }

  /** dernier combo réalisé, affiché en grand */
  /** dernier élément posé, pour proposer la place suivante */
  placed: { pisteId: string; slot: number; at: number; undo?: sim.Undo } | null = null
  combo: { names: string[]; gain: number; id: number } | null = null
  buyElement(pisteId: string, slot: number, elementId: string) {
    const key = (c: sim.ComboHit) => c.name + ':' + (c.at ?? '')
    const before = new Set(sim.pisteCombos(this.state, pisteId).map(key))
    const funBefore = sim.pisteFun(this.state, pisteId)
    const st = this.state.pistes[pisteId]
    const undo = { el: elementId, prev: st.slots[slot], lv: st.lv[slot] ?? 0 }
    const ok = this.apply(sim.buyElement(this.state, pisteId, slot, elementId), gesture(elementGesture(elementId)))
    if (ok) {
      const fresh = sim.pisteCombos(this.state, pisteId).filter((c) => !before.has(key(c)))
      if (fresh.length) {
        this.combo = { names: fresh.map((c) => c.name), gain: Math.round((sim.pisteFun(this.state, pisteId) - funBefore) * 10) / 10, id: Date.now() }
        haptic('heavy')
        sfx('combo')
      }
      this.placed = { pisteId, slot, at: Date.now(), undo }
      this.select(null)
    }
  }
  /** Un doigt a glissé sur la mauvaise carte : la dernière pose s'annule, tant qu'aucune récompense n'a été prise depuis. */
  undoPlaced() {
    const p = this.placed
    if (!p?.undo) return
    const back = sim.undoElement(this.state, p.pisteId, p.slot, p.undo)
    this.placed = null
    if (back) {
      // le défi « travaux » ne doit pas rester réussi grâce à un élément repris
      const d = this.state.daily
      if (d?.id === 'travaux' && !d.claimed) d.done = false
      this.combo = null
      this.structVersion++
      haptic('light'); this.showToast(`Pose annulée, ${back.toLocaleString('fr-FR')} € rendus`); this.save()
    }
    this.notify()
  }
  unlockPiste(id: string) {
    const ok = this.apply(sim.unlockPiste(this.state, id), 'Nouvelle piste ouverte !')
    if (ok) { this.select(null); openTrail(this.state, id) }
  }
  buyLot(id: string) { this.apply(sim.buyLot(this.state, id), `${placeOf(id)?.name ?? 'Le terrain'}, c’est à toi ! Choisis quoi y construire`) }
  construct(id: string, b: Constructible) {
    const ok = this.apply(sim.construct(this.state, id, b), gesture('chantier'))
    if (ok) sfx('build')
    if (ok) this.select({ type: 'building', id: b })
  }
  rushBuild(id: string) { this.apply(sim.rushBuild(this.state, id), gesture('presse')) }
  careDog(id: Care) { const r = careDog(this.state, id); if (r) { this.notify(); this.save() } return r }
  planParty(slot: Slot, choice: number) { if (planParty(this.state, slot, choice)) { this.notify(); this.save() } }
  announceFeat(id: string, dare: number) { if (announce(this.state, id, dare)) { this.notify(); this.save() } }
  cancelFeat() { cancelFeat(this.state); this.notify(); this.save() }
  seatDinner(plan: number[]) { const r = seatDinner(this.state, plan); if (r) { haptic(r.ok ? 'success' : 'light'); sfx(r.ok ? 'level' : 'tap'); this.notify(); this.save() } return r }
  /** Rien tant que le camp n'est pas juste. */
  pitchCamp(tents: number[]) { const r = pitchCamp(this.state, tents); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  trySafe(guess: number[]) { const r = trySafe(this.state, guess); if (r) { haptic(r.open ? 'success' : 'light'); sfx(r.open ? 'level' : 'tap'); this.notify(); this.save() } return r }
  sortLockers(turns: number) { const r = sortLockers(this.state, turns); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  /** Rien tant qu'un panneau reste à l'ombre. */
  lightPanels(moves: number[]) { const r = lightPanels(this.state, moves); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  /** Rien tant que la table penche. */
  setTable(right: number[]) { const r = setTable(this.state, right); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  closeFile(answers: string[], helped: boolean) { const r = closeFile(this.state, answers, helped); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  serveFlavor(picks: number[]) { const r = serveFlavor(this.state, picks); if (r) { haptic(r.yes ? 'success' : 'light'); sfx(r.yes ? 'level' : 'tap'); this.notify(); this.save() } return r }
  buryCapsule(i: number) { const r = bury(this.state, i); if (r) { haptic('success'); sfx('build'); this.notify(); this.save() } return r }
  digCapsule() { const r = digUp(this.state); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  endQuiz(good: number) { const r = finishQuiz(this.state, good); if (r) { haptic(r.gems ? 'success' : 'light'); sfx(r.gems ? 'level' : 'tap'); this.notify(); this.save() } return r }
  replyAd(i: number) { if (sendReply(this.state, i)) { this.notify(); this.save() } }
  sendBus(id: string, bag: Bag) { if (sendBus(this.state, id, bag)) { this.notify(); this.save() } }
  accuse(who: number) { const r = accuse(this.state, who); if (r) { haptic(r.right ? 'success' : 'light'); sfx(r.right ? 'level' : 'tap'); this.notify(); this.save() } return r }
  host(pick: number) { const r = host(this.state, pick); if (r) { haptic(r.right ? 'success' : 'light'); sfx(r.friend ? 'level' : 'tap'); this.notify(); this.save() } return r }
  /** Rend visite au repreneur d'un ancien parc, avec un cadeau. */
  visitHeir(no: number, way: number) { const r = payVisit(this.state, no, way); if (r) { haptic('success'); sfx('level'); this.notify(); this.save() } return r }
  judge(says: boolean) { const r = judge(this.state, says); if (r) { this.notify(); this.save() } return r }
  teach(tip: number) { const r = teach(this.state, tip); if (r) { this.notify(); this.save() } return r }
  /** Un coup de cloche au bord de la piste, une fois par passage. */
  ringBell(): boolean {
    if (!ring(this.state)) return false
    this.notify()
    return true
  }
  /** Montre la finale : un coureur en pleine descente, ou à défaut le milieu de la piste. */
  watchRace() {
    const c = this.state.competition
    if (!c) return
    const pros = this.state.riders.filter((r) => r.pro && r.phase === 'riding').sort((a, b) => a.dist / a.pathLen - b.dist / b.pathLen)
    const path = PISTES.find((p) => p.id === c.pisteId)?.path ?? []
    const at = pros[0] ?? path[Math.floor(path.length / 2)]
    if (at) this.focusOn(at.x, at.y)
    this.chasing = true
  }
  setTraining(st: Style) { if (setTraining(this.state, st)) { this.notify(); this.save() } }
  counterPloy(i: number) {
    if (!counterPloy(this.state, i)) return
    const right = ployOf(this.state)?.right
    haptic(right ? 'success' : 'light'); sfx(right ? 'cheer' : 'error')
    this.notify(); this.save()
  }
  setProno(name: string) { if (setProno(this.state, name)) { this.notify(); this.save() } }
  sponsorPro(name: string) { this.apply(sponsorPro(this.state, name), `${name} court sous tes couleurs !`) }
  organizeCompetition(pisteId: string, tier: number, format?: string) { this.apply(sim.organizeCompetition(this.state, pisteId, tier, format), gesture('course')) }
  lightPiste(id: string) { if (this.apply(sim.lightPiste(this.state, id), 'Piste éclairée : ouverte en nocturne jusqu’à 21 h') && lightUp(this.state, id)) this.save() }
  repairPiste(id: string) { this.apply(sim.repairPiste(this.state, id), gesture('repare')) }
  hireCrew() { this.apply(sim.hireCrew(this.state), gesture('equipe')) }
  buyBoost() { if (this.apply(sim.buyBoost(this.state), `Campagne lancée : +50 % d’affluence pendant ${campaignDays(this.state)} jours`)) { launchCampaign(this.state); this.save() } }
  exchangeGems() { this.apply(sim.exchangeGems(this.state), gesture('gemmes')) }
  claimRounds() {
    const gems = claimRounds(this.state)
    if (gems) { haptic('success'); sfx('coin'); this.showToast(`Tour du parc terminé : +${gems} gemmes${lastPage(this.state) ? ' et une page à lire' : ''}`); this.notify(); this.save() }
  }
  claimMonth() {
    const done = monthGoal(this.state)?.done, gems = claimMonthGoal(this.state)
    if (gems) { haptic('success'); sfx('coin'); this.showToast(`${done} +${gems} gemmes`); this.notify(); this.save() }
  }
  claimDaily() {
    if (claimDaily(this.state)) { this.keepPlaced(); haptic('success'); this.showToast(gesture('defi')); this.save() }
    this.notify()
  }
  claim(id: string) {
    if (claim(this.state, id)) { this.keepPlaced(); this.showToast(BRAVOS[id] ?? 'Récompense obtenue !'); this.save() }
    this.notify()
  }
  claimAll() {
    const s = this.state, money = s.money, gems = s.gems
    const n = claimAll(s).n + Number(claimDaily(s))
    this.taken(n, `${n} récompenses : +${Math.round(s.money - money).toLocaleString('fr-FR')} € et ${s.gems - gems} gemmes`)
  }
  claimAllTrophies() {
    const r = claimAllTrophies(this.state)
    this.taken(r.n, `${r.n} paliers : +${r.gems} gemmes et +${r.n} % de recettes`)
  }
  /** Une récompense est prise : la dernière pose devient définitive. */
  private keepPlaced() { if (this.placed) this.placed = { ...this.placed, undo: undefined } }
  private taken(n: number, text: string) {
    if (n) { this.keepPlaced(); haptic('success'); sfx('coin'); this.showToast(text); this.save() }
    this.notify()
  }
  /** Répond à la décision en attente et renvoie ce qui s'est passé. */
  decide(choice: number): Resolution | null {
    const r = resolveDilemma(this.state, choice)
    if (r) { haptic('success'); sfx('buy'); this.structVersion++; this.save() } else { haptic('light'); sfx('error') }
    this.notify()
    return r
  }
  finishChronicle(): Chapter | null {
    const c = finishChronicleChapter(this.state)
    if (c) { haptic('heavy'); sfx('cheer'); this.save() }
    this.notify()
    return c
  }
  claimAlbum(id: string) {
    const gems = claimAlbum(this.state, id)
    if (gems) { haptic('success'); sfx('coin'); this.showToast(`+${gems} gemmes pour ton album`); this.save() }
    this.notify()
  }
  finishStory(id: string): Chapter | null {
    const c = finishChapter(this.state, id, starDef(id).name)
    if (c) { haptic('heavy'); sfx('cheer'); this.save() }
    this.notify()
    return c
  }
  setPriceHalf(p: number) { this.state.autoPrice = false; sim.setPriceHalf(this.state, p); this.notify() }
  buyUpgrade(b: BuildingId, up: string) {
    const before = houseStage(this.state, b)
    const r = sim.buyUpgrade(this.state, b, up)
    const max = BUILDINGS[b].upgrades.find((u) => u.id === up)!.costs.length
    const tale = r.ok ? upgradeTale(b, up, this.state.buildings[b].levels[up], max) : undefined
    if (this.apply(r, tale ?? gesture(upgradeGesture(up)))) noteHouse(this.state, b, before)
  }
  hireManager(b: BuildingId) { if (this.apply(sim.hireManager(this.state, b), 'Gérant engagé : il récolte pour toi')) introduce(this.state, b) }
  signContract(kind: ContractKind) { this.apply(signContract(this.state, kind), gesture('contrat')) }
  acceptBooking(id: number) { this.apply(acceptBooking(this.state, id), gesture('groupe')) }
  moveBuilding(b: BuildingId, lotId: string) {
    const to = LOTS.find((l) => l.id === lotId)
    if (!this.apply(sim.moveBuilding(this.state, b, lotId), suits(b, lotId) ? 'Bien placé ! +40 % sur ce terrain' : 'Bâtiment déménagé')) return
    if (to) this.focusOn(to.x, to.y)
  }
  storeBuilding(b: BuildingId) { if (this.apply(sim.storeBuilding(this.state, b), 'Bâtiment rangé : reconstruis-le où tu veux, ses améliorations sont gardées')) this.select(null) }
  trainManager(b: BuildingId) { if (this.applyTraining(b)) introduce(this.state, b) }
  /** Le compte rendu dépend du niveau atteint : il s'écrit après l'achat. */
  private applyTraining(b: BuildingId) {
    const r = sim.trainManager(this.state, b)
    return this.apply(r, r.ok ? courseDone(this.state, b) : undefined)
  }
  upgradeElement(pisteId: string, slot: number) {
    const r = sim.upgradeElement(this.state, pisteId, slot)
    const st = this.state.pistes[pisteId]
    this.apply(r, r.ok ? workDone(st.slots[slot]!, st.lv[slot]) : undefined)
  }
  buyGemPerk(id: PerkId) { this.apply(buyGemPerk(this.state, id), PERK_LINES[id]) }
  buyTalent(id: TalentId) { this.apply(buyTalent(this.state, id), TALENT_LINES[id]) }
  claimTrophy(id: string) {
    const title = trophyTitle(id, (this.state.trophies[id] ?? 0) + 1)
    this.apply(claimTrophy(this.state, id), `${title ? `« ${title[0]} »` : 'Trophée obtenu'} : +1 % de recettes`)
  }
  /** Vend le parc et repart de zéro avec des étoiles (une copie de la partie est faite avant). */
  async prestige() {
    if (!canPrestige(this.state).ok) return
    await snapshotNow(this.state, 'Avant le nouveau parc')
    const gain = prestigeStars(this.state)
    closeSeason(this.state, this.state.year, true)
    const page = writePage(this.state, true)
    if (!this.apply(applyPrestige(this.state, newGame()))) return
    this.lastLevel = 1
    this.selection = null
    this.building.clear()
    this.showBanner('Nouveau parc !', `Ta renommée te suit : +${gain} étoiles à dépenser dans les talents.`)
    handKeys(this.state)
    announceTheme(this.state, true)
    if (page?.awards?.length) this.state.news.push({ title: ceremony(this.state), text: `Avant de partir, ton ancien parc a remis ses prix. ${page.awards[0].prize} : ${page.awards[0].winner}. La suite est dans le livre du parc (Gestion, onglet Vie).`, img: 'histoires/casques-or' })
    this.state.news.push({ title: 'Un panneau à repeindre ?', text: 'Nouveau parc, même nom ou nouveau nom : il s’écrit en haut du Menu. L’ancien garde le sien, et t’enverra des cartes postales.', img: 'histoires/panneau' })
  }
  collect(b: BuildingId) {
    const n = sim.collect(this.state, b)
    if (n > 0) {
      // La toute première récolte appartient au tutoriel.
      const found = this.collects++ ? tillFind(this.state) : ''
      if (found) this.showToast(found)
      haptic('light'); sfx('coin'); this.notify()
    }
    return n
  }
  /** Vide tous les coffres d'un coup : une seule pièce qui sonne, un seul message. */
  collectAll() {
    let total = 0, n = 0
    for (const b of sim.fullTills(this.state, 0)) {
      const got = sim.collect(this.state, b)
      if (got > 0) { total += got; n++; this.collects++ }
    }
    if (!n) return 0
    this.showToast(`+${total.toLocaleString('fr-FR')} € récoltés dans ${n} coffre${n > 1 ? 's' : ''}`)
    haptic('light'); sfx('coin'); this.notify()
    return total
  }
  setPrice(p: number) { this.state.autoPrice = false; sim.setPrice(this.state, p); this.notify() }
  setOnline(i: number) { this.apply(sim.setOnline(this.state, i), i ? `Vente en ligne : ${sim.ONLINE_SHARE[i]} % des riders` : 'Vente en ligne arrêtée') }
  setOffPeak(on: boolean) { this.apply(sim.setOffPeak(this.state, on), on ? 'Tarif heures creuses lancé' : 'Tarif heures creuses arrêté') }
  setAutoPrice(on: boolean) { this.state.autoPrice = on; sim.applyAutoPrice(this.state); this.save(); this.notify() }
  setSpeed(s: number) { this.speed = s; this.notify() }
  dismissWelcome() { this.welcome = null; this.notify() }
  /** Remplace la partie par une partie restaurée (copie automatique). */
  async load(st: GameState) {
    await snapshotNow(this.state, 'Avant restauration')
    this.state = st
    this.lastLevel = levelOf(st.xp)
    this.selection = null
    this.structVersion++
    this.save()
    this.showToast('Partie restaurée !')
  }
  async reset() {
    await clearSave(this.state)
    this.state = newGame()
    this.lastLevel = 1
    this.selection = null
    this.structVersion++
    this.notify()
  }
}
