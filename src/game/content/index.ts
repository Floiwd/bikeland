// Point d'entrée du contenu : appelé par la simulation au fil des journées.
import { meetPeople } from './meetings'
import { quietMoment } from './quietDays'
import { startMonthGoal } from './monthGoals'
import { announceMonth } from './months'
import { checkFeat } from './feats'
import { EVENTS, WORLD_ID, type EventDef } from '../data'
import type { GameState } from '../state'
import { knowsWay } from './state'
import { isBuilt, monthIndex, parkLevel } from '../sim'
import { writeReviews } from './guestbook'
import { planDilemma, tickDilemma } from './dilemmas'
import { noteAlbum } from './album'
import { checkMilestones } from './milestones'
import { staffVisits } from './staffDilemmas'
import { tellLegends } from './legends'
import { overhear } from './banter'
import { announceAnimal } from './animals'
import { tickEpilogues } from './epilogues'
import { screwPlaques } from './plaques'
import { rememberClients } from './clients'
import { tickTrips } from './trips'
import { tickParty } from './festival'
import { announceTreasure } from './treasure'
import { announcePupil } from './pupils'
import { announceMonitors } from './monitors'
import { announceGuide, publishGuide } from './guide'
import { scheduleDeeds } from './deeds'
import { returnItem, thankYou } from './lostfound'
import { announceCapsule } from './capsule'
import { offerPiece } from './puzzleEnds'
import { visitPlace } from './placesAgain'
import { schedulePainter } from './parkname'
import { tickCards } from './heirs'
import { scheduleDog } from './dog'
import { inviteDescent } from './descent'
import { invitePlay } from './invites'
import { inviteWheel } from './freewheelRun'
import { inviteRace } from './wheelRaces'
import { tickPostcards } from './postbox'
import { tickDuel } from './duel'
import { tickMystery } from './mystery'
import { gazette, writeGazette } from './gazette'
import { roomForHint } from './tips'
import { tickPardons } from './pardons'
import { countRake } from './rakeStreak'
import { tickLooks } from './secondLook'
import { announceTheme } from './seasons'
import { writeReport } from './margaux'
import { checkVow } from './vows'

const EVENT_CHANCE = 0.4
const EVENT_REST = 6 // jours avant qu'un même événement revienne

const ECHO_WAIT = 3 // jours entre une histoire et son premier écho
export const eventPossible = (s: GameState, e: EventDef) =>
  (!e.months || e.months.includes(monthIndex(s)))
  && (!e.weather || e.weather.includes(s.weather))
  && (!e.world || e.world.includes(WORLD_ID))
  && (!e.needs || isBuilt(s, e.needs))
  && parkLevel(s) >= (e.level ?? 1)
  && (!e.after || (s.content.seen[e.after] !== undefined && s.content.dilemma !== e.after && s.totalDays - s.content.seen[e.after] >= ECHO_WAIT))

/** Tire l'événement du jour selon le mois, la météo, la montagne et le niveau du parc. */
export function rollEvent(s: GameState): string | null {
  if (Math.random() >= EVENT_CHANCE) return null
  const list = EVENTS.filter((e) => eventPossible(s, e) && s.totalDays - (s.content.seen['ev-' + e.id] ?? -99) >= EVENT_REST)
  // une quinzaine d'événements en 45 jours, sur plus de 130 : les jamais vus et les échos d'histoires vécues d'abord
  const w = (e: EventDef) => (e.weight ?? 1) * (s.content.seen['ev-' + e.id] === undefined ? 3 : 1) * (e.after ? 4 : e.needs || e.world ? 2 : 1)
  let k = Math.random() * list.reduce((a, e) => a + w(e), 0)
  const ev = list.find((e) => (k -= w(e)) <= 0)
  if (!ev) return null
  s.content.seen['ev-' + ev.id] = s.totalDays
  return ev.id
}

export function contentStartDay(s: GameState) {
  s.content.effects = s.content.effects.filter((e) => e.until >= s.totalDays)
  planDilemma(s)
  tickDuel(s)
  tickMystery(s)
  tickCards(s)
  scheduleDog(s)
  schedulePainter(s, parkLevel(s))
  returnItem(s)
  thankYou(s)
  tickLooks(s)
  tickPardons(s)
  visitPlace(s)
  announceCapsule(s)
  offerPiece(s)
  overhear(s)
  announceAnimal(s)
  announcePupil(s)
  announceMonitors(s)
  announceTreasure(s)
  tickPostcards(s)
  tickParty(s)
  tickTrips(s)
  tickEpilogues(s)
  meetPeople(s)
  scheduleDeeds(s)
  announceGuide(s)
  // les invitations passent en dernier, s'il reste de la place : deux découvertes par matin, le reste attend le lendemain
  for (const invite of [invitePlay, inviteDescent, inviteWheel, inviteRace]) if (roomForHint(s)) invite(s)
  const issue = writeGazette(s)
  if (issue) s.news.push({ title: `${gazette.name}, n° ${issue.no}`, text: `À la une : « ${issue.title.replace(/« /g, '“').replace(/ »/g, '”')} » ${knowsWay(s) ? 'Au dos, un grand jeu.' : 'À lire dans Gestion, onglet Vie, avec un grand jeu au dos.'}`, img: issue.img })
  startMonthGoal(s)
  announceMonth(s)
  if (s.day === 1) announceTheme(s)
}
/** À la fermeture, avant la remise à zéro de la journée. */
export function contentEndDay(s: GameState) {
  checkFeat(s, 'nuit')
  noteAlbum(s)
  writeReviews(s)
  checkMilestones(s)
  tellLegends(s)
  screwPlaques(s)
  rememberClients(s)
  staffVisits(s)
  publishGuide(s)
  writeReport(s)
  countRake(s)
  checkVow(s)
}
export function contentTick(s: GameState) {
  tickDilemma(s)
  quietMoment(s)
}
