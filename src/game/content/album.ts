// Album : tout ce que le joueur a découvert, rangé par pages, avec une récompense tous les quarts de page.
import { DUOS, duoSeen, duoWith } from './duos'
import { MEMOIRS, chapterHeard } from './memoirs'
import { ENCOUNTERS } from './encounters'
import { CRAFTS, CRAFT_AT, PLAYS, craftRank } from './crafts'
import { hasMet } from './descent'
import { LEAP_BOOK, bestOf } from './leap'
import { HEIRS } from './heirs'
import { FEASTS, HOLIDAY_GEMS, feastYear } from './holidays'
import { VISITS, visitKey, visited } from './visits'
import { FIRST_CARDS, PENPALS, POSTCARDS, cardSays, cardsFrom, penName } from './postcards'
import { dozers, jumpedOver } from './wheelJumps'
import { WHEEL_BOOK, riderBest } from './wheelRiders'
import { RACE_BOOK, RACE_M, raceBest } from './wheelRaces'
import { LODGE, LODGE_AT, lodgeOpen } from './lodge'
import { DELIVERIES } from './parcel'
import { POSTS, isPassed, postName } from './freewheelRun'
import { TOY_TALES, toldToy } from './toys'
import { receipt, receiptText } from './receipts'
import { ALL_KINDS, KINDS, WALL, markName, type RecordKind } from './wall'
import { SKY as CONSTELLATIONS, skyFound } from './sky'
import { caseBack } from './detective'
import { HOSTING, isFriend } from './hosting'
import { CASES, isClosed } from './mystery'
import { ALL_SHOTS, keptPhoto, photoBack, type Point, type Shot } from './photos'
import { COMBO_LINES } from './comboLines'
import type { ContractKind } from '../contracts'
import { dealsWith, PARTNERS, partnerImg } from './partners'
import { elementById, BUILDINGS, COMBOS, CONSTRUCTIBLES, ELEMENTS, EVENTS, MONTHS, PISTES, WORLD_ID, type BuildingId, type Weather, type WorldId } from '../data'
import { elementFile } from '../houseArt'
import { STARS } from '../events'
import type { GameState } from '../state'
import { isBuilt, pisteCombos } from '../sim'
import { DILEMMAS, dilemmaById, type Dilemma } from './dilemmas'
import { SEASON_THEMES } from './seasons'
import { ANIMALS, PHOTO_GEMS, caption, photos } from './animals'
import { TALE_PHOTOS } from './animalTales'
import { AUTOGRAPHS, SIGN_GEMS, signed } from './autographs'
import { EXCUSES, EXCUSE_DAILY, hasExcuse } from './excuses'
import { FEATS, featRank } from './feats'
import { GROUPS } from '../bookings'
import { GROUP_PHOTOS, groupPhotos } from './groupPhoto'
import { letterImg } from './letters'
import { REGULARS, storyDone } from './regulars'
import { NOTES, noteSent, who } from './littleNotes'
import { LISTENERS, convinced } from './tailored'
import { HERE, found, tagsRead } from './surprises'
import { TAGS } from './tags'
import { PODIUM_NOTES, podiumImg, podiums } from './podiums'
import { FORMATS } from './races'
import { TRIPS, tripRank } from './trips'
import { NIGHTS, hasSeenNight, nightAgain } from './nights'
import { NIGHTS_AGAIN } from './nightsAgain'
import { CLAIMS, claimsDone } from './monitors'
import { secretsRead } from './dog'
import { SECRET } from './dogSecret'
import { DIPLOMA_GEMS, LESSON_CARDS, farewell, lessonsDone } from './pupils'
import { PARTY_DAY, PUBLICS, hasPoster } from './festival'
import { ELEMENT_LORE, SOUVENIR_LORE } from './lore'
import { MILESTONES, milestoneImg, milestonesSeen } from './milestones'
import { ALL_ITEMS, LOST_ITEMS, RETURN_GEMS, isFound, isReturned, isThanked } from './lostfound'
import { THANKS } from './thanks'
import { DINNERS, dinnerTold } from './seating'
import { VERSES, campsDone } from './pitchCamp'
import { SAFES, safesOpened } from './safes'
import { WHISPERS, lockersDone } from './lockers'
import { STORED, panelsDone } from './panels'
import { CARVED, tablesSet } from './tilt'
import { WORDS, wordKnown } from './lexicon'
import { WHOLE, WOOD, pieceGot, wholeSeen } from './puzzleEnds'
import { CRAVINGS, onMenu } from './flavors'
import { KEEPSAKES, unearthed } from './capsule'
import { EATERS, napkinUp } from './eaters'
import { SOUVENIRS, SOUVENIR_DEMAND, hasSouvenir } from './souvenirs'

export interface AlbumItem { key: string; name: string; img: string; hint: string; back?: string | ((s: GameState) => string | undefined); print?: { shot: Shot; at: (s: GameState) => Point | null }; sky?: string } // sky : une constellation à dessiner ; print : un tirage cadré par le joueur ; back : le verso, lu en touchant une carte trouvée
export interface AlbumPage { id: string; name: string; note?: string; items: AlbumItem[]; found: (s: GameState, key: string) => boolean }

const levels = new Set(PISTES.map((p) => p.level))
const elements = ELEMENTS.filter((e) => e.levels.some((l) => levels.has(l)))
const elIds = new Set(elements.map((e) => e.id))
const elName = (id: string) => elements.find((e) => e.id === id)?.name ?? ''
const names = (ids: string[]) => ids.filter((x) => elIds.has(x)).map((x) => elName(x).toLowerCase()).join(' ou ')
const recipe = (c: (typeof COMBOS)[number]) => `Recette : ${names(c.a)}, puis ${names(c.b)}. Fun de la piste : +${c.bonus}.`
const noted = (s: GameState, key: string) => !!s.content.album[key]

const SKY: Record<Weather, string> = { soleil: 'de grand soleil', nuageux: 'nuageux', pluie: 'de pluie', orage: 'd’orage' }
/** Un indice honnête sur ce qu'il faut pour vivre une histoire ou un événement. */
export function clue(d: { needs?: BuildingId; weather?: Weather[]; months?: number[]; level?: number; priority?: boolean; parks?: number; theme?: string; star?: string; element?: string; after?: string }): string {
  if (d.parks) return d.parks > 1 ? `Après ${d.parks} nouveaux parcs` : 'Après un nouveau parc'
  if (d.star) return `Finis l’histoire de ${STARS.find((x) => x.id === d.star)!.name}`
  if (d.theme) return SEASON_THEMES.find((t) => t.id === d.theme)!.name
  if (d.priority) return 'Un jour de course'
  if (d.after) return `Après « ${dilemmaById(d.after)!.title} »`
  if (d.element) return `Sur une piste : ${elementById(d.element).name}`
  if (d.needs) return `Avec : ${BUILDINGS[d.needs].name}`
  if (d.weather?.length === 1) return `Un jour ${SKY[d.weather[0]]}`
  if (d.months) {
    const m = d.months.map((i) => MONTHS[i].toLowerCase())
    const inRow = d.months.every((x, i) => !i || x === d.months![i - 1] + 1)
    return 'Mois : ' + (inRow && m.length > 2 ? `${m[0]} à ${m[m.length - 1]}` : m.join(', '))
  }
  return (d.level ?? 1) > 1 ? `Dès le niveau ${d.level}` : 'Un jour ou l’autre'
}
const story = (d: Dilemma): AlbumItem => ({ key: d.id, name: d.title, img: d.img, hint: clue(d), back: d.text })
const lived = (s: GameState, k: string) => s.content.seen[k] !== undefined

export const ALBUM: AlbumPage[] = [
  {
    id: 'souvenirs', name: 'Vitrine des souvenirs', found: (s, k) => hasSouvenir(s, k),
    note: `Certaines décisions laissent un objet au parc. Chacun attire ${SOUVENIR_DEMAND} % de visiteurs en plus, pour toujours.`,
    items: SOUVENIRS.filter((x) => !x.world || x.world.includes(WORLD_ID)).map((x) => ({ key: x.from, name: x.name, img: 'souvenirs/' + x.img, hint: x.hint, back: SOUVENIR_LORE[x.from] })),
  },
  {
    id: 'objets', name: 'Objets trouvés', found: (s, k) => isFound(s, k),
    note: `Touche les riders sur la carte : l’un d’eux a peut-être ramassé quelque chose, une fois par jour au plus. Chaque objet rendu rapporte ${RETURN_GEMS} gemmes.`,
    items: LOST_ITEMS.map((x) => ({ key: x.id, name: x.name, img: 'objets/' + x.id, hint: 'Dans la poche d’un rider', back: (s: GameState) => `${x.found} ${isReturned(s, x.id) ? x.back : 'Personne ne l’a encore réclamé.'}${isThanked(s, x.id) ? ` Plus tard, un colis : ${THANKS[x.id].charAt(0).toLowerCase()}${THANKS[x.id].slice(1)}` : ''}` })),
  },
  {
    id: 'animaux', name: 'Carnet nature', found: (s, k) => photos(s, k) > 0,
    note: `Un animal sauvage se montre chaque jour quelque part sur la carte. L’onglet Vie dit où chercher. Une nouvelle espèce rapporte ${PHOTO_GEMS} gemmes, et son histoire se raconte en quatre photos.`,
    items: ANIMALS.map((a) => ({ key: a.id, name: a.name, img: 'animaux/' + a.id, hint: a.rain ? 'Un jour de pluie' : 'Quelque part sur la carte', back: (s) => Array.from({ length: Math.max(1, Math.min(TALE_PHOTOS, photos(s, a.id))) }, (_, i) => caption(a, i + 1)).join(' ') })),
  },
  {
    id: 'excuses', name: 'Le livre des excuses', found: (s, k) => hasExcuse(s, k),
    note: `Un rider qui vient de tomber a un visage au-dessus de la tête. Touche-le avant la fin de sa descente : il t’expliquera tout. ${EXCUSE_DAILY} nouvelles excuses par jour au plus.`,
    items: EXCUSES.map((x) => ({ key: x.id, name: x.name, img: 'histoires/' + x.img, hint: 'Après une chute', back: `« ${x.text} »` })),
  },
  {
    id: 'nuits', name: 'Carnet de nuit', found: (s, k) => hasSeenNight(s, k),
    note: 'Éclaire une piste : certains soirs, vers 19 h, il se passe quelque chose que le jour ne voit pas. Une fois le carnet plein, chaque soirée a une suite.',
    items: NIGHTS.map((n) => ({ key: n.id, name: n.name, img: n.img, hint: n.clear ? 'Un soir de ciel dégagé' : n.rain ? 'Un soir de pluie' : 'Un soir de nocturne', back: (s) => (nightAgain(s, n.id) ? `${n.text} Un autre soir : ${NIGHTS_AGAIN[n.id].text}` : n.text) })),
  },
  {
    id: 'surprises', name: 'Posé là', found: (s, k) => found(s, k),
    note: 'Un jour sur deux, vers 10 h, quelque chose attend au bord d’une piste. Cherche sur la carte et touche l’objet.',
    items: HERE.map((x) => ({ key: x.id, name: x.name, img: 'surprises/' + x.id, hint: x.world ? 'Seulement sur cette montagne' : 'Au bord d’une piste', back: `${x.found} ${x.after}` })),
  },
  {
    id: 'etiquettes', name: 'Qui pose tout ça ?', found: (s, k) => tagsRead(s) > Number(k),
    note: 'Quand tous les objets posés au bord des pistes sont trouvés, ils reviennent avec une étiquette.',
    items: TAGS.map((x, i) => ({ key: String(i), name: x.name, img: 'surprises/' + HERE[i].id, hint: `Étiquette ${i + 1} sur ${TAGS.length}`, back: x.text })),
  },
  {
    id: 'visites', name: 'Chez les repreneurs', found: (s, k) => visited(s, k),
    note: 'Quand un repreneur a envoyé ses quatre cartes, il t’invite. Ce que tu apportes change la visite.',
    items: HEIRS.flatMap((h) => VISITS[h.name].ways.map((v, i) => ({ key: visitKey(h, i), name: v.title, img: h.img, hint: `Une visite chez ${h.name}`, back: v.text }))),
  },
  {
    id: 'cartes', name: 'Cartes postales', found: (s, k) => { const [w, n] = k.split(':'); return cardsFrom(s, w as WorldId) > Number(n) },
    note: 'Les autres montagnes t’écrivent. Après deux cartes, il faut y avoir ouvert un parc pour recevoir la suite.',
    items: PENPALS.flatMap((w) => POSTCARDS[w].map((x, i) => ({ key: `${w}:${i}`, name: x.title, img: 'histoires/' + x.img, hint: `${penName(w)}, ${i < FIRST_CARDS ? 'par la poste' : 'une fois ton parc ouvert là-bas'}`, back: `${penName(w)} : ${cardSays(x)}` }))),
  },
  {
    id: 'habitues', name: 'Les habitués', found: (s, id) => storyDone(s, REGULARS.find((x) => x.id === id)!),
    note: 'Chaque jour, vers 10 h, un habitué arrive au parc, un cœur au-dessus de la tête. Touche-le : son histoire avance d’un chapitre.',
    items: REGULARS.map((x) => ({ key: x.id, name: x.name, img: x.img, hint: `${x.who}. Cinq rencontres.`, back: x.chapters[x.chapters.length - 1] })),
  },
  {
    id: 'duos', name: 'Quand ils se croisent', found: (s, k) => duoSeen(s, k),
    note: 'À partir de leur troisième chapitre, les habitués se rencontrent entre eux. Continue de leur parler.',
    items: REGULARS.map((x) => ({ key: x.id, name: `${x.name} et ${duoWith(x.id).name}`, img: duoWith(x.id).img, hint: 'Parle souvent aux deux', back: `${DUOS[x.id].title}. ${DUOS[x.id].text}` })),
  },
  {
    id: 'capsule', name: 'Dans la capsule', found: (s, k) => unearthed(s, Number(k)),
    note: 'Enterre un objet et un mot sur le parc, dans l’onglet Vie. Une saison plus tard, on déterre le tout.',
    items: KEEPSAKES.map((x, i) => ({ key: String(i), name: x.name, img: x.img, hint: 'À enterrer, puis à attendre', back: `${x.put} ${x.out}` })),
  },
  {
    id: 'tablees', name: 'Les grandes tablées', found: (s, k) => dinnerTold(s, k),
    note: 'Au restaurant, tous les trois jours, cinq stars à placer. Chaque table réussie laisse une histoire.',
    items: STARS.map((x) => ({ key: x.id, name: DINNERS[x.id]?.title ?? x.name, img: 'portraits/' + x.id, hint: 'Une table à réussir au restaurant', back: DINNERS[x.id]?.text ?? x.bio })),
  },
  {
    id: 'chansons', name: 'Le livre de chansons', found: (s, k) => campsDone(s) > Number(k),
    note: 'Au camping, tous les trois jours, un camp à monter. Chaque camp réussi ajoute un couplet au livre d’Aristide.',
    items: VERSES.map((x, i) => ({ key: String(i), name: x.by, img: x.img, hint: 'Un camp à monter au camping', back: `${x.lines.join(' ')} ${x.tale}` })),
  },
  {
    id: 'coffres', name: 'Les coffres du Bellevue', found: (s, k) => safesOpened(s) > Number(k),
    note: 'À l’hôtel, tous les quatre jours, un coffre du vieux palace à ouvrir. Dedans, ce que quelqu’un y a laissé.',
    items: SAFES.map((x, i) => ({ key: String(i), name: x.item, img: x.img, hint: 'Un coffre à ouvrir à l’hôtel', back: `Chambre ${x.room}. ${x.text}` })),
  },
  {
    id: 'confidences', name: 'Les confidences du spa', found: (s, k) => lockersDone(s) > Number(k),
    note: 'Au spa, tous les trois jours, des casiers à remettre en ordre. Chaque séance vaut une confidence, à ne pas répéter.',
    items: WHISPERS.map((x, i) => ({ key: String(i), name: x.by, img: x.img, hint: 'Des casiers à ranger au spa', back: x.text })),
  },
  {
    id: 'lumiere', name: 'De l’après-midi mis de côté', found: (s, k) => panelsDone(s) > Number(k),
    note: 'À la centrale solaire, tous les trois jours, neuf panneaux à remettre au soleil. Chaque réglage dit à quoi la lumière a servi.',
    items: STORED.map((x, i) => ({ key: String(i), name: x.title, img: x.img, hint: 'Des panneaux à régler à la centrale', back: x.text })),
  },
  {
    id: 'gravures', name: 'Gravé sous la table', found: (s, k) => tablesSet(s) > Number(k),
    note: 'À l’aire de pique-nique, tous les trois jours, une table à remettre à plat. En ramassant sa serviette, on lit dessous.',
    items: CARVED.map((x, i) => ({ key: String(i), name: x.words, img: x.img, hint: 'Une table à équilibrer', back: x.tale })),
  },
  {
    id: 'lexique', name: 'Le lexique d’Eugénie', found: (s, k) => wordKnown(s, Number(k)),
    note: 'Au bureau, tous les trois jours, trois mots du métier dont les lettres se sont mélangées. Eugénie écrit dans les marges.',
    items: WORDS.map((x, i) => ({ key: String(i), name: x.word, img: x.img, hint: 'Un dossier à classer au bureau', back: `${x.clue} ${x.note}` })),
  },
  {
    id: 'puzzle', name: 'Le puzzle en bois', found: (s, k) => (k === 'tout' ? wholeSeen(s) : pieceGot(s, k)),
    note: 'Un morceau pour chaque collection de casse-tête terminée. Personne ne sait qui l’a peint.',
    items: [
      ...WOOD.map((x) => ({ key: x.at as string, name: x.shows, img: x.img, hint: 'Une collection de casse-tête à terminer', back: `De la part de ${x.from}. ${x.text}` })),
      { key: 'tout', name: 'Le tableau entier', img: 'objets/carte', hint: 'Les huit morceaux', back: WHOLE.text },
    ],
  },
  {
    id: 'parfums', name: 'La carte de Luigi', found: (s, k) => onMenu(s, Number(k)),
    note: 'Au glacier, une envie tous les quatre jours. Réunis les trois goûts demandés, sans celui qui fâche : le parfum reçoit un nom.',
    items: CRAVINGS.map((x, i) => ({ key: String(i), name: x.cone, img: x.img, hint: 'À composer au glacier', back: `Pour ${x.who.charAt(0).toLowerCase()}${x.who.slice(1)}. ${x.happy}` })),
  },
  {
    id: 'serviettes', name: 'Le mur du snack', found: (s, k) => napkinUp(s, Number(k)),
    note: 'Au coup de feu, chaque client servi sans erreur laisse un mot sur sa serviette. On l’accroche au mur.',
    items: EATERS.map((x, i) => ({ key: String(i), name: x.who, img: x.img, hint: 'À servir sans erreur au snack', back: x.napkin })),
  },
  {
    id: 'surmesure', name: 'Excuses sur mesure', found: (s, id) => convinced(s, id),
    note: 'Quand le livre des excuses est complet, les riders tombés te demandent d’en souffler une. Choisis trois morceaux au goût de qui attend en bas.',
    items: LISTENERS.map((x) => ({ key: x.id, name: x.name, img: x.img, hint: 'À convaincre avec trois morceaux à son goût', back: `« ${x.all} »` })),
  },
  {
    id: 'mots', name: 'Petits mots', found: (s, k) => noteSent(s, Number(k)),
    note: 'Une fois leurs six histoires finies, les habitués s’écrivent. La pluie efface le nom : devine à qui remettre chaque mot.',
    items: NOTES.map((x, i) => ({ key: String(i), name: `De ${who(x.from).name} à ${who(x.to).name}`, img: who(x.to).img, hint: `Un mot de ${who(x.from).name}`, back: `« ${x.text} » Réponse : « ${x.back} »` })),
  },
  {
    id: 'groupes', name: 'Photos de groupe', found: (s, id) => groupPhotos(s, id) > 0,
    note: 'Un peu après son arrivée, un groupe réservé fait signe sur la carte, un visage souriant au-dessus de la tête. Touche-le pour prendre la photo. Trois photos par groupe, une par visite.',
    items: GROUPS.filter((g) => !g.world || g.world === WORLD_ID).map((g) => ({ key: g.id, name: g.name, img: letterImg(g.id), hint: `Réservation dès le niveau ${g.level}`, back: (s: GameState) => GROUP_PHOTOS[g.id][Math.max(0, groupPhotos(s, g.id) - 1)] })),
  },
  {
    id: 'descente', name: 'Croisés sur ta ligne', found: (s, k) => hasMet(s, k),
    note: 'Un animal t’attend à chacune de tes descentes. Trouve la bonne réaction, et la scène entre ici.',
    items: ENCOUNTERS[WORLD_ID].map((x) => ({ key: x.img, name: x.name, img: x.img, hint: 'Pendant ta descente', back: `${x.clue} ${x.good}` })),
  },
  {
    id: 'roue', name: 'Dépassés en roue libre', found: (s, id) => isPassed(s, id),
    note: 'Dans Gestion, onglet Vie, « Roue libre » se joue quand tu veux. Chaque champion a planté sa photo là où il s’est arrêté. Va plus loin.',
    items: POSTS.map((p) => ({ key: p.id, name: postName(p.id), img: 'coureurs/' + p.id, hint: `À ${p.at.toLocaleString('fr-FR')} mètres`, back: `Au dos de la photo : « ${p.say} »` })),
  },
  {
    id: 'coudes', name: 'Coude à coude', found: (s, k) => raceBest(s, k) > 0,
    note: `En « Roue libre », les champions t’attendent l’un après l’autre pour une course de ${RACE_M} mètres. Ils roulent à côté de toi.`,
    items: RACE_BOOK.map((x) => ({ key: x.id, name: x.name, img: 'coureurs/' + x.id, hint: x.rank === 1 ? 'La première course' : `La course numéro ${x.rank}`, back: (s: GameState) => `« ${x.text} » Ton meilleur temps : ${(raceBest(s, x.id) / 10).toLocaleString('fr-FR')} secondes.` })),
  },
  {
    id: 'sautes', name: 'Sautés en roue libre', found: (s, k) => jumpedOver(s, k) > 0,
    note: 'Sur la pente du jour, en « Roue libre », des animaux font la sieste derrière les bosses. Passe-leur par-dessus, sans les réveiller.',
    items: dozers().map((d) => ({ key: d.id, name: d.name, img: 'animaux/' + d.id, hint: 'Endormi derrière une bosse', back: (s: GameState) => `${d.tale} ${jumpedOver(s, d.id) > 1 ? `${jumpedOver(s, d.id)} sauts en tout.` : 'Un saut.'}` })),
  },
  {
    id: 'carnets', name: 'Carnets de roue libre', found: (s, k) => { const [id, at] = k.split(':'); return riderBest(s, id) >= Number(at) },
    note: 'En « Roue libre », choisis qui roule. Chaque élève a sa façon de descendre, son record, et trois pages à remplir.',
    items: WHEEL_BOOK.map((x) => ({ key: `${x.id}:${x.at}`, name: x.title, img: x.img, hint: `${x.at.toLocaleString('fr-FR')} mètres avec ${x.name}`, back: `${x.name} : ${x.text}` })),
  },
  {
    id: 'ciel', name: 'Carnet du ciel', found: (s, k) => skyFound(s, k),
    note: 'Tous les trois jours, à l’observatoire, Aïssatou te confie une constellation à retrouver. Ces étoiles existent vraiment, à la même place.',
    items: CONSTELLATIONS.map((c) => ({ key: c.id, name: c.name, img: 'histoires/nuitclaire', hint: 'Une séance à l’observatoire', back: c.tale, sky: c.id })),
  },
  {
    id: 'cris', name: 'Le cahier des cris', found: (s, key) => { const [id, at] = key.split(':'); return bestOf(s, id) >= Number(at) },
    note: 'Tous les trois jours, à l’airbag, Yolande note le cri d’un élève différent. Un vrai tour ouvre sa page, un dix la termine.',
    items: LEAP_BOOK.map((x) => ({ key: `${x.id}:${x.at}`, name: x.title, img: x.img, hint: x.at === 10 ? `Un cri à 10 avec ${x.name}` : `Un tour bien posé avec ${x.name}`, back: `Yolande : ${x.text}` })),
  },
  {
    id: 'jouets', name: 'En vrai, c’est quoi ?', found: (s, k) => toldToy(s, k),
    note: 'Tous les trois jours, au parc enfants, le coffre à jouets se renverse. Pour chaque objet que tu ranges, un enfant t’explique à quoi il sert vraiment.',
    items: ALL_ITEMS.map((x) => ({ key: x.id, name: x.name, img: 'objets/' + x.id, hint: 'À ranger dans le coffre', back: `${TOY_TALES[x.id].by} : « ${TOY_TALES[x.id].text.replace(/« /g, '“').replace(/ »/g, '”')} »` })),
  },
  {
    id: 'loge', name: 'Dans la loge', found: (s, k) => lodgeOpen(s, k),
    note: 'Tous les trois jours, à la scène de concert, un groupe attend un musicien de plus. Joue bien, et il te fait entrer dans sa loge.',
    items: LODGE.flatMap((g) => g.secrets.map((x, i) => ({ key: `${g.band}:${i}`, name: x.title, img: x.img, hint: `${g.band} : ${i ? 'le morceau entier' : `${LODGE_AT[i]} phrases`}`, back: `${g.band}. ${x.text}` }))),
  },
  {
    id: 'accuses', name: 'Accusés de réception', found: (s, to) => receipt(s, to) > 0,
    note: 'Tous les trois jours, à la tyrolienne, cinq colis partent par les airs. Chaque destinataire t’écrit un mot, et l’allonge si tu vises dans le mille.',
    items: DELIVERIES.map((d) => ({ key: d.to, name: BUILDINGS[d.to as BuildingId].name, img: 'objets/' + d.item, hint: 'Un colis à livrer par le câble', back: (s: GameState) => receiptText(s, d.to) })),
  },
  {
    id: 'mur', name: 'Le mur des records', found: (s, key) => { const [k, at] = key.split(':'); return KINDS[k as RecordKind].best(s) >= Number(at) },
    note: 'Aux rendez-vous de l’onglet Vie, l’équipe a laissé ses records au mur. Fais aussi bien, et la photo entre ici.',
    items: ALL_KINDS.flatMap((k) => WALL[k].map((m) => ({ key: `${k}:${m.at}`, name: markName(m), img: 'gerants/' + m.who, hint: `${KINDS[k].name} : ${KINDS[k].say(m.at)}`, back: `${KINDS[k].name}, ${KINDS[k].say(m.at)}. « ${m.beaten} »` }))),
  },
  {
    id: 'enquetes', name: 'Affaires classées', found: (s, key) => isClosed(s, CASES[Number(key)]),
    note: 'Dans Gestion, onglet Vie, Hippolyte ouvre une enquête de temps en temps. Le dossier refermé se range ici.',
    items: CASES.map((c, i) => ({ key: String(i), name: c.title, img: c.img, hint: 'Une enquête d’Hippolyte', back: (s: GameState) => caseBack(s, i) })),
  },
  {
    id: 'cliches', name: 'Tes photos au studio', found: (s, key) => !!keptPhoto(s, ALL_SHOTS[Number(key)]),
    note: 'Une fois par jour, au studio photo, Irma te confie l’appareil. Ton meilleur cadrage de chaque sujet se range ici.',
    items: ALL_SHOTS.map((shot, i) => ({ key: String(i), name: shot.subject.title, img: shot.scene.img, hint: 'Au studio photo', back: (s: GameState) => photoBack(s, shot), print: { shot, at: (s: GameState) => keptPhoto(s, shot) } })),
  },
  {
    id: 'titres', name: 'Tes titres au parc', found: (s, key) => craftRank(s, key.split(':')[0] as (typeof PLAYS)[number]) > Number(key.split(':')[1]),
    note: 'Joue aux activités du jour, dans Gestion puis Vie. À force de réussites, l’équipe te donne un titre.',
    items: PLAYS.flatMap((id) => CRAFTS[id].map(([name, line], i) => ({ key: `${id}:${i}`, name, img: 'b:' + id, hint: `${BUILDINGS[id].name} : ${CRAFT_AT[i]} réussites`, back: line }))),
  },
  {
    id: 'memoires', name: 'Mémoires et corrections', found: (s, k) => chapterHeard(s, k),
    note: 'Chaque tour du parc terminé, dans Gestion puis Vie, vaut une page. Un chapitre en compte quatre. Après les mémoires de Papi Roger, Marcel corrige.',
    items: MEMOIRS.map((c, i) => ({ key: c.id, name: c.name, img: c.img, hint: c.marcel ? 'Corrigé par Marcel, après les mémoires' : `${(i + 1) * 4} tours du parc`, back: c.pages.join(' ') })),
  },
  {
    id: 'visiteurs', name: 'Visiteurs mémorables', found: (s, id) => milestonesSeen(s) >= Number(id),
    note: 'Le centième, le millième… Chaque cap amène quelqu’un qui a une histoire à raconter.',
    items: MILESTONES.map((m, i) => ({ key: String(i + 1), name: m.title, img: milestoneImg(i), hint: `${m.riders.toLocaleString('fr-FR')} visiteurs depuis l’ouverture`, back: m.text })),
  },
  {
    id: 'partenaires', name: 'Carnet d’adresses', found: (s, k) => dealsWith(s, k as ContractKind) > 0,
    note: 'Dans Gestion, chaque contrat est signé par quelqu’un. Réussis-en un, et cette personne te laisse son numéro.',
    items: (Object.keys(PARTNERS) as ContractKind[]).map((k) => ({ key: k, name: PARTNERS[k].who, img: partnerImg(k), hint: PARTNERS[k].job, back: PARTNERS[k].note })),
  },
  {
    id: 'voyages', name: 'Voyages du club', found: (s, id) => tripRank(s, id) > 0,
    note: 'Dans Gestion, onglet Vie, envoie le minibus rouler ailleurs. Le bon bagage fait les bonnes histoires.',
    items: TRIPS.map((t) => ({ key: t.id, name: t.name, img: 'voyages/' + t.id, hint: 'Une destination du minibus', back: t.good })),
  },
  {
    id: 'farfelus', name: 'Records farfelus', found: (s, id) => featRank(s, id) > 0,
    note: 'Dans Gestion, onglet Vie, annonce un record la veille. Le notaire vient compter.',
    items: FEATS.map((f) => ({ key: f.id, name: f.name, img: f.img, hint: 'Un record à annoncer', back: f.win })),
  },
  {
    id: 'eleves', name: 'Carnet de pilotage', found: (s, k) => lessonsDone(s) > LESSON_CARDS.findIndex((c) => c.key === k),
    note: `Un jour sur deux, un élève te demande conseil dans l’onglet Vie. Chaque diplôme rapporte au moins ${DIPLOMA_GEMS} gemmes.`,
    items: LESSON_CARDS.map((c) => ({ key: c.key, name: c.lesson.tips[0], img: `eleves/${c.pupil.id}-${c.pose}`, hint: `Une leçon de ${c.pupil.name}`, back: (s: GameState) => (c.last ? `${c.lesson.why} ${farewell(s, c.pupil)}` : c.lesson.why) })),
  },
  {
    id: 'moniteurs', name: 'L’école de tes élèves', found: (s, k) => claimsDone(s) > CLAIMS.findIndex((c) => c.key === k),
    note: 'Après les cinq diplômes, tes anciens élèves enseignent à leur tour, et te demandent si leur conseil est juste.',
    items: CLAIMS.map((c) => ({ key: c.key, name: c.claim.title, img: `eleves/${c.pupil.id}-${c.last ? 'diplome' : 'roule'}`, hint: `Un cours donné par ${c.pupil.name}`, back: `${c.claim.right ? 'Juste.' : 'Faux.'} ${c.claim.why}` })),
  },
  {
    id: 'fetes', name: 'Affiches de fête', found: (s, k) => hasPoster(s, k),
    note: `Au milieu de chaque saison, le soir du jour ${PARTY_DAY}, le parc fait la fête. Trois bons choix pour le public du soir, et l’affiche est à toi.`,
    items: PUBLICS.map((p) => ({ key: p.id, name: p.name, img: 'fetes/' + p.id, hint: 'Réussis leur soirée', back: p.best })),
  },
  {
    id: 'calendrier', name: 'Calendrier des fêtes', found: (s, k) => feastYear(s, k) > 0,
    note: `Ces dates sont celles du vrai calendrier. Ouvre le jeu le bon jour : le parc fait la fête et tu reçois ${HOLIDAY_GEMS} gemmes. Ce que tu rates revient l’année suivante.`,
    items: FEASTS.map((f) => ({ key: f.key, name: f.feast.name, img: f.feast.img, hint: f.when, back: (s: GameState) => `${f.feast.text} ${feastYear(s, f.key) ? `Fêté ici en ${feastYear(s, f.key)}.` : ''}` })),
  },
  {
    id: 'elements', name: 'Éléments de piste', found: (s, k) => noted(s, k),
    items: elements.map((e) => ({ key: 'el-' + e.id, name: e.name, img: elementFile(e.id).slice(0, -4), hint: e.parkLevel ? `Niveau ${e.parkLevel}` : 'À poser sur une piste', back: ELEMENT_LORE[e.id] })),
  },
  {
    id: 'batiments', name: 'Bâtiments', found: (s, k) => noted(s, k),
    items: CONSTRUCTIBLES.map((b) => ({ key: 'ba-' + b.id, name: b.name, img: 'b:' + b.id, hint: `Niveau ${b.build.level}`, back: b.desc })),
  },
  {
    id: 'combos', name: 'Combos', found: (s, k) => noted(s, k),
    // un combo se devine : on donne le premier élément, pas le second
    items: COMBOS.filter((c) => c.a.some((x) => elIds.has(x)) && c.b.some((x) => elIds.has(x))).map((c) => {
      const first = c.a.find((x) => elIds.has(x))!
      return { key: 'co-' + c.name, name: c.name, img: first, hint: `Commence par : ${elName(first).toLowerCase()}`, back: `${recipe(c)} ${COMBO_LINES[c.name]}` }
    }),
  },
  {
    id: 'stars', name: 'Riders stars', found: (s, k) => !!s.stars[k],
    items: STARS.map((st) => ({ key: st.id, name: st.name, img: st.file.replace('.png', ''), hint: 'Attends sa visite', back: (s: GameState) => s.stars[st.id]?.review && `« ${s.stars[st.id].review} »${isFriend(s, st.id) ? ` ${HOSTING[st.id].friend}` : ''}` })),
  },
  {
    id: 'podiums', name: 'Photos de podium', found: (s, id) => podiums(s, id) > 0,
    note: 'Une photo par format de course. Les formats les plus étranges s’ouvrent quand le parc a déjà bien couru.',
    items: FORMATS.filter((f) => f.levels.some((l) => levels.has(l))).map((f) => ({ key: f.id, name: f.name, img: podiumImg(f.id), hint: `Course : ${f.name}`, back: (s: GameState) => `${PODIUM_NOTES[f.id]} ${podiums(s, f.id) > 1 ? `${podiums(s, f.id)} podiums ici.` : ''}` })),
  },
  {
    id: 'dedicaces', name: 'Dédicaces', found: (s, k) => signed(s, k) > 0,
    note: `Un coureur qui monte sur le podium chez toi signe une carte : +${SIGN_GEMS} gemmes. Change de format de course pour voir d’autres vainqueurs.`,
    items: AUTOGRAPHS.map((a) => ({ key: a.id, name: a.name, img: 'coureurs/' + a.id, hint: 'Sur le podium d’une course', back: (s: GameState) => `« ${a.note} » ${signed(s, a.id) > 1 ? `${signed(s, a.id)} podiums ici.` : 'Un podium ici.'}` })),
  },
  {
    id: 'evenements', name: 'Événements', found: (s, k) => lived(s, k),
    items: EVENTS.filter((e) => !e.world || e.world.includes(WORLD_ID)).map((e) => ({ key: 'ev-' + e.id, name: e.name, img: e.scene ? 'histoires/' + e.scene : 'ico-' + (e.icon ?? 'calendrier'), hint: clue(e), back: e.desc })),
  },
  {
    // sans les suites ni les histoires qu'un choix ou une construction peut faire manquer pour toujours
    id: 'histoires', name: 'Histoires du parc', found: (s, k) => lived(s, k),
    items: DILEMMAS.filter((d) => !d.followUp && !d.missing && !d.parks && (!d.world || d.world.includes(WORLD_ID))).map(story),
  },
  {
    id: 'derailleur', name: 'Le secret de Dérailleur', found: (s, k) => secretsRead(s) > Number(k),
    note: 'Quand il connaît ses huit tours, Dérailleur disparaît chaque soir. S’occuper de lui donne des indices.',
    items: SECRET.map((p, i) => ({ key: String(i), name: p.title, img: 'chien/' + p.img, hint: `Indice n° ${i + 1}`, back: p.text })),
  },
  {
    id: 'saga', name: 'Saga des parcs', found: (s, k) => lived(s, k),
    note: 'Ces histoires n’arrivent qu’à ceux qui ont déjà transmis un parc.',
    items: DILEMMAS.filter((d) => d.parks).map(story),
  },
]

/** Note ce qui est posé et construit en ce moment : reste acquis même après un remplacement ou un nouveau parc. */
export function noteAlbum(s: GameState) {
  const a = s.content.album
  for (const p of PISTES) {
    for (const el of s.pistes[p.id].slots) if (el) a['el-' + el] = true
    for (const c of pisteCombos(s, p.id)) a['co-' + c.name] = true
  }
  for (const b of CONSTRUCTIBLES) if (isBuilt(s, b.id)) a['ba-' + b.id] = true
}

export const ALBUM_GEMS = [5, 10, 15, 40] // récompenses au quart, à la moitié, aux trois quarts et à la page complète
export const pageCount = (s: GameState, p: AlbumPage) => p.items.filter((i) => p.found(s, i.key)).length
/** Nombre de quarts atteints (0 à 4). */
const quarters = (s: GameState, p: AlbumPage) => Math.floor((pageCount(s, p) / p.items.length) * 4)
export const albumReady = (s: GameState, p: AlbumPage) => (s.content.albumClaimed[p.id] ?? 0) < quarters(s, p)
export const albumsReady = (s: GameState) => ALBUM.filter((p) => albumReady(s, p)).length
export const nextGems = (s: GameState, p: AlbumPage) => ALBUM_GEMS[s.content.albumClaimed[p.id] ?? 0] as number | undefined
export const nextGoal = (s: GameState, p: AlbumPage) => Math.ceil((p.items.length * ((s.content.albumClaimed[p.id] ?? 0) + 1)) / 4)
export function claimAlbum(s: GameState, id: string): number {
  const p = ALBUM.find((x) => x.id === id)
  if (!p || !albumReady(s, p)) return 0
  const gems = nextGems(s, p)!
  s.content.albumClaimed[id] = (s.content.albumClaimed[id] ?? 0) + 1
  s.gems += gems
  return gems
}
