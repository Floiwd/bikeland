// « Où tu en étais » : au retour d'une absence, ce qui était commencé ou attendu, du plus pressé au moins pressé.
import { competToday } from '../sim'
import { groupDef } from '../bookings'
import { STARS } from '../events'
import type { GameState } from '../state'
import { daysLeft, monthGoal } from './monthGoals'
import { formatOf } from './races'
import { noteToday } from './littleNotes'
import { REGULAR_FROM, chaptersOf, regularToday, storyDone } from './regulars'
import { currentHunt, hasMap, riddle } from './treasure'
import { away } from './trips'

export interface Recap { id: string; img: string; text: string }
export const RECAP_MAX = 3
const inDays = (n: number) => (n <= 1 ? 'demain' : `dans ${n} jours`)
const oClock = (h: number) => `${Math.floor(h)} h${h % 1 ? ' ' + String(Math.round((h % 1) * 60)).padStart(2, '0') : ''}`

export function recap(s: GameState): Recap[] {
  const out: Recap[] = [], today = s.totalDays, race = s.competition
  const add = (id: string, img: string, text: string) => out.push({ id, img, text })
  const star = STARS.find((x) => x.id === s.starToday)
  if (competToday(s)) add('course', 'ico-competition', `C’est jour de course : ${formatOf(race!.format).name}. Le départ se prépare.`)
  if (star) add('star', 'portraits/' + star.id, `${star.name} est au parc aujourd’hui.`)
  const group = s.bookings.accepted.find((b) => b.day === today && !b.arrived)
  if (group) add('groupe', 'ico-riders', `Groupe attendu à ${oClock(groupDef(group).hour)} : ${groupDef(group).name}, ${group.size} personnes.`)
  const project = monthGoal(s), left = daysLeft(s)
  if (project && !project.paid) {
    if (project.reached) add('projet', 'ico-objectifs', 'Projet du mois réussi : la récompense t’attend dans Gestion, Bilan.')
    else if (project.value > 0 && left <= 2) add('projet', 'ico-objectifs', `Projet du mois : ${project.value.toLocaleString('fr-FR')} sur ${project.goal.toLocaleString('fr-FR')}, ${left > 1 ? 'encore deux jours' : 'c’est le dernier jour'}.`)
  }
  const who = today >= REGULAR_FROM ? regularToday(s) : null
  // une histoire déjà commencée : la première rencontre garde sa surprise
  if (who && chaptersOf(s, who.id) && !storyDone(s, who)) add('habitue', who.img, `${who.name} a une suite à raconter, chapitre ${chaptersOf(s, who.id) + 1} sur ${who.chapters.length}.`)
  if (who && noteToday(s) >= 0) add('habitue', who.img, `${who.name} a un petit mot à faire passer. Cherche le cœur au-dessus de sa tête.`)
  if (race && !race.done && race.day > today) add('course-bientot', 'ico-competition', `Prochaine course ${inDays(race.day - today)} : ${formatOf(race.format).name}.`)
  if (hasMap(s) && riddle(s)) {
    const h = currentHunt(s)
    if (h.found) add('tresor', 'tresor/carte', `Chasse au trésor : ${h.found} énigme${h.found > 1 ? 's' : ''} sur ${h.hunt.riddles.length}, la suivante t’attend.`)
  }
  const bus = away(s)
  if (bus) add('minibus', 'voyages/' + bus.trip.id, `Le minibus du club rentre ${inDays(bus.left)}. Voyage en cours : ${bus.trip.name}.`)
  return out.slice(0, RECAP_MAX)
}
