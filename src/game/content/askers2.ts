// Suite des questions des visiteurs (askers.ts) : l'équipe, la montagne où l'on est, et d'autres bons usages.
import { PISTES, WORLD_ID, pathLength, type BuildingId, type WorldId } from '../data'
import type { GameState } from '../state'
import type { Ask } from './askers'
import { STAFF } from './staff'

const always = (ok: string, no: [string, string]) => () => ({ ok, no })
const TEAM = Object.keys(STAFF) as BuildingId[]
const openOnes = (s: GameState) => PISTES.filter((p) => s.pistes[p.id].open)

/** Toutes les montagnes ; MORE_ASKS ne garde que ce qui se demande ici. */
export const ALL_MORE: (Ask & { world?: WorldId })[] = [
  { id: 'gerant', text: 'La personne qui tient la caisse m’a offert un sourire. Comment s’appelle-t-elle ?', build: (s) => {
    if (!s.buildings.caisse.manager) return null
    const others = TEAM.filter((b) => b !== 'caisse').map((b) => STAFF[b]!.name), k = s.totalDays % others.length
    return { ok: STAFF.caisse!.name, no: [others[k], others[(k + 1) % others.length]] }
  }, yes: 'Je suis retourné dire merci avec le bon prénom. J’ai eu un deuxième sourire.', miss: 'J’ai dit ce prénom très fort, à la caisse. Personne n’a répondu. Tout le monde a regardé.' },
  { id: 'nombre', text: 'Je veux tout descendre avant ce soir. Combien de pistes sont ouvertes ?', build: (s) => { const n = openOnes(s).length; return { ok: String(n), no: [String(n + 1), String(n + 3)] } }, yes: 'Fait ! Toutes ! Je ne sens plus mes mains, mais fait !', miss: 'J’ai cherché la dernière jusqu’au soir. Elle n’existe pas, et elle m’a épuisé.' },
  { id: 'longue', text: 'J’aime quand ça dure. Quelle est ta piste la plus longue ?', build: (s) => {
    const l = openOnes(s).map((p) => ({ name: p.name, n: pathLength(p.path) })).sort((a, b) => b.n - a.n)
    return l.length > 1 && l[0].n > l[1].n * 1.05 ? { ok: l[0].name, no: [l[l.length - 1].name, 'Celle du retour, surtout le dimanche'] } : null
  }, yes: 'J’ai eu le temps de penser à toute ma vie. Jolie vie. Joli virage, aussi.', miss: 'Déjà fini ? J’avais apporté un pique-nique.' },

  { id: 'eau', text: 'Je pars pour trois heures. Une petite gourde, ça suffit ?', build: always('Prends-en plus, et bois avant d’avoir soif', ['Oui, si tu ne transpires pas', 'L’eau, c’est lourd, laisse-la ici']), yes: 'J’en ai même donné à un inconnu. Nous sommes invités à son mariage.', miss: 'Ma langue a la texture d’une poignée de guidon.' },
  { id: 'selle', text: 'En descente, je mets ma selle comment ?', build: always('Basse, pour pouvoir reculer', ['Très haute, pour voir loin', 'À la maison, elle prend de la place']), yes: 'Tout a changé ! J’ai de la place pour avoir peur.', miss: 'Je suis descendu avec beaucoup de hauteur. Puis beaucoup moins.' },
  { id: 'gants', text: 'Il fait bon. Je peux rouler sans gants ?', build: always('Garde-les, les mains touchent le sol en premier', ['Oui, la peau repousse', 'Mets-en un seul, c’est un compromis']), yes: 'J’ai touché le sol. Les gants l’ont touché. Moi, non.', miss: 'Applaudis à ma place, s’il te plaît.' },
  { id: 'saut', text: 'Mon premier saut arrive ! Je le prends comment ?', build: always('Repère-le d’abord, puis roule-le doucement', ['Très vite, le vélo comprendra', 'En criant, ça allège']), yes: 'J’ai décollé de quatre centimètres. J’ai VOLÉ.', miss: 'J’ai décollé. Le vélo aussi. Pas dans la même direction.' },
  { id: 'croise', text: 'Des marcheurs traversent plus bas. Qui passe en premier ?', build: always('Eux : ralentis et dis bonjour', ['Le plus lourd', 'Celui qui klaxonne']), yes: 'Ils m’ont offert une figue. Dire bonjour rapporte beaucoup.', miss: 'Le bâton de marche a une portée étonnante.' },
  { id: 'arret', text: 'J’ai besoin de souffler au milieu de la piste. Je m’arrête où ?', build: always('Hors du tracé, là où l’on te voit de loin', ['Juste après la bosse, à l’abri', 'Au milieu, avec les bras en croix']), yes: 'J’ai soufflé, j’ai regardé passer les autres, j’ai applaudi. Belle place.', miss: 'Quatre personnes m’ont salué en l’air. Je me suis couché.' },
  { id: 'seul', text: 'Mes amis ont annulé. Je peux rouler seul ?', build: always('Oui, dis à quelqu’un où tu vas et garde ton téléphone', ['Oui, et surtout n’en parle à personne', 'Non, il faut être au moins sept']), yes: 'J’ai prévenu ma mère. Elle m’a appelé onze fois. Je me suis senti accompagné.', miss: 'Je me suis perdu. Heureusement, un écureuil prenait le même chemin.' },
  { id: 'dechet', text: 'Il me reste un emballage de barre. Je le mets où ?', build: always('Dans ta poche, jusqu’à la prochaine poubelle', ['Sous une pierre, elle gardera le secret', 'Au vent, il sait où aller']), yes: 'J’en ai ramassé deux autres en chemin. Mes poches sont très propres, en un sens.', miss: 'Une petite fille me l’a rapporté. Elle n’a rien dit. C’était pire.' },
  { id: 'fatigue', text: 'Je suis épuisé, mais il reste une heure. Encore une descente ?', build: always('Arrête-toi là, c’est fatigué qu’on tombe', ['Oui, et la plus dure pour finir', 'Oui, mais en dormant un peu']), yes: 'J’ai pris une boisson chaude et j’ai regardé le soleil descendre à ma place.', miss: 'Mes bras ont dit non au troisième virage. Ils l’ont dit clairement.' },

  { id: 'vaches', world: 'alpes', text: 'Il y a un troupeau en travers du chemin. On fait comment ?', build: always('Au pas, en les contournant de loin', ['On passe au milieu, elles adorent', 'On sonne la cloche plus fort qu’elles']), yes: 'Elles m’ont regardé passer. Je crois que j’ai été approuvé.', miss: 'Elles sont très curieuses. Elles ont mangé ma carte.' },
  { id: 'orage-alpes', world: 'alpes', text: 'Ça gronde derrière la crête. Je m’abrite sous le grand sapin ?', build: always('Non, redescends vite et loin des arbres isolés', ['Oui, il est haut, il protège bien', 'Oui, avec ton vélo sur la tête']), yes: 'J’étais au chaud quand ça a claqué. Merci, vraiment.', miss: 'Le pisteur est venu me chercher. Il ne riait pas du tout.' },
  { id: 'froid', world: 'alpes', text: 'Il fait bon en bas. Je monte en t-shirt ?', build: always('Emporte une veste, il fait plus froid en haut', ['Oui, la chaleur monte', 'Oui, tu courras un peu']), yes: 'La veste a servi à trois personnes. J’étais la troisième.', miss: 'Je n’ai plus d’oreilles. Je te lis sur les lèvres.' },
  { id: 'crotale', world: 'canyon', text: 'J’entends un petit bruit de maracas dans les cailloux. C’est joli. Je vais voir ?', build: always('Non, recule doucement : c’est un crotale', ['Oui, et danse un peu', 'Oui, il cherche un musicien']), yes: 'J’ai reculé de cinquante mètres. Doucement au début.', miss: 'Il ne cherchait pas un musicien. On s’est quittés vite, tous les deux.' },
  { id: 'chaleur', world: 'canyon', text: 'Il fait très chaud. À quelle heure vaut-il mieux rouler ?', build: always('Tôt le matin ou en fin de journée', ['À midi, l’ombre est plus courte', 'Quand la selle fume']), yes: 'Lumière dorée, air frais, personne. Je te dois un lever de soleil.', miss: 'J’ai cuit un œuf sur mon casque. Je n’avais pas prévu l’œuf.' },
  { id: 'crue', world: 'canyon', text: 'Le lit de la rivière est à sec. J’y pose mon hamac ?', build: always('Jamais : l’eau peut arriver d’un coup', ['Oui, le sable est moelleux', 'Oui, mais mets des palmes']), yes: 'Il est tombé trois gouttes, loin. Une heure après, le lit était plein. Merci.', miss: 'Le ranger m’a déplacé avec le hamac. Je dormais encore.' },
  { id: 'corail', world: 'ile', text: 'Baignade après la descente ! Je peux marcher sur le corail ?', build: always('Non, il est vivant et il coupe', ['Oui, en chaussures de vélo', 'Oui, il aime être massé']), yes: 'J’ai regardé de loin. Un poisson bleu m’a regardé aussi.', miss: 'Il se défend très bien, ce corail.' },
  { id: 'coco', world: 'ile', text: 'Je cherche de l’ombre pour la sieste. Sous ce cocotier ?', build: always('Regarde en l’air d’abord : ça tombe', ['Oui, avec le casque comme oreiller', 'Oui, secoue-le pour le vent']), yes: 'J’ai choisi le parasol. Une noix est tombée, juste là. Nous l’avons bue.', miss: 'Finalement, j’ai gardé mon casque. Finalement, il a servi.' },
  { id: 'volcan', world: 'ile', text: 'Il y a un joli sentier derrière la barrière du volcan. On peut ?', build: always('Non, la barrière est là pour une raison', ['Oui, en marchant très légèrement', 'Oui, il dort, ne parle pas fort']), yes: 'J’ai regardé depuis la barrière. Il a fumé un peu. Je l’ai pris pour un bonjour.', miss: 'Mes semelles ont changé de forme. Le garde a changé de couleur.' },
]
export const MORE_ASKS: Ask[] = ALL_MORE.filter((a) => !a.world || a.world === WORLD_ID)
