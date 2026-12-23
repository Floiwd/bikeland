// Les riders savent aussi l'heure et le jour qu'il est de ton côté de l'écran.
import { from, shuffled } from './crowdLines'
import { holidayOf } from './holidays'
import { MONTH_LINES } from './realMonths'

export const REAL_LINES = {
  matin: [
    'Tu te lèves tôt, dis donc. Ici, le café coule déjà.',
    'Il fait à peine jour chez toi, non ? Moi, j’ai mis mon casque avant mes chaussettes.',
    'On a frappé à la grille de bonne heure. C’était toi. Bonjour, toi.',
    'Si tôt ? Tu as rêvé des pistes, avoue. Moi aussi. Je tombais, mais avec élégance.',
  ],
  midi: [
    'C’est l’heure de manger, chez toi. Pose le parc deux minutes, il ne va pas refroidir. Ton assiette, si.',
    'Tu nous regardes en mangeant ? Fais voir. Oh, ça a l’air bon.',
    'La pause de midi, au parc, c’est la meilleure. Je dis ça à tout le monde, la bouche pleine.',
  ],
  soir: [
    'Tu passes nous voir après ta journée ? C’est gentil. Assieds-toi, on s’occupe de rouler.',
    'Le soir, chez toi, ça sent quoi ? Ici, ça sent la frite et le pneu tiède.',
    'Longue journée ? La mienne aussi. J’ai remonté quatre fois la même côte.',
  ],
  nuit: [
    'Il est tard, de ton côté. Le parc garde tout au chaud, tu peux aller dormir.',
    'Tu ne dors pas ? Compte les riders. Un, deux… Celui-là, je le recompte.',
    'Chez toi, il fait nuit noire. Chuchote, alors. Bonne descente.',
    'Encore debout ? Moi, j’ai une excuse : ici, le soleil fait ce qu’il veut.',
  ],
  lundi: [
    'C’est lundi, chez toi ? Courage. Ici, on a décidé que non.',
    'Je devrais être en réunion. J’ai mis « réunion en pente » dans mon agenda.',
    'Un lundi, un forfait. C’est le médecin qui l’a dit. Enfin, mon cousin. Il est presque médecin.',
  ],
  vendredi: [
    'On est vendredi ! Mon vélo le sait. Il s’est nettoyé tout seul. Presque.',
    'Vendredi, je suis parti du travail avec mon casque sur la tête. Personne n’a posé de question.',
    'Le vendredi, tout descend mieux. C’est prouvé. Par moi.',
  ],
  weekend: [
    'Le week-end, je ne fais rien. Et je le fais ici, avec de la terre partout.',
    'Tu passes ton week-end avec nous ? On devrait te faire un badge.',
    'Deux jours de libres, trois jours de courbatures. Le compte est bon.',
  ],
  noel: [
    'J’ai demandé des pneus cette année. J’ai été très sage dans les virages.',
    'J’ai enroulé une guirlande autour de mon guidon. On me voit arriver de loin. C’est mieux pour tout le monde.',
    'Un cadeau rond, avec des rayons, dans du papier. Ma famille se demande encore ce que c’est.',
    'Le barbu a pris la rouge avec sa hotte. Il descend très bien. Il a l’habitude des toits.',
    'Je suis venu digérer. Trois desserts, quatre descentes. Je suis encore en retard.',
    'Ma tante m’a tricoté un cache-casque. Il a des oreilles. Je le porte. C’est ma tante.',
  ],
  fin: [
    'Dernières descentes de l’année ! J’essaie de les faire un peu mieux que les premières.',
    'Ma résolution : moins freiner. Ma résolution de secours : moins tomber.',
    'On compte à rebours, en haut. À zéro, on lâche les freins. On s’entraîne depuis ce matin.',
    'Cette année, j’ai roulé, j’ai ri, j’ai perdu deux gants. Une bonne année.',
    'Il paraît que vous avez fait un film de l’année. Si on me voit tomber, c’était une cascade.',
    'J’ai fait le bilan : douze mois, quarante descentes, un seul regret. Il était en bois, et je l’ai pris de face.',
    'L’année finit, et je n’ai toujours pas appris à tourner à gauche. J’aurai fait beaucoup de tours.',
    'Je garde la dernière descente pour minuit. Enfin, pour seize heures. À minuit, je dors.',
  ],
  nouvelan: [
    'Bonne année ! Et bonne santé, surtout aux coudes.',
    'Première descente de l’année, première chute de l’année. C’est fait, on n’en parle plus.',
    'J’ai tenu ma résolution jusqu’au deuxième virage. C’est mieux que l’an dernier.',
    'Je te souhaite du soleil, des files courtes et des pneus qui tiennent.',
    'J’ai embrassé tout le monde dans la file. Je ne connaissais personne. Maintenant, si.',
    'On m’a souhaité « tout de bon ». J’ai pris la rouge pour vérifier.',
  ],
  janvier: [
    'J’avais promis d’arrêter les raccourcis. J’ai pris un raccourci pour y arriver plus vite.',
    'Ma résolution tient toujours. C’est moi qui suis tombé.',
    'Le parc a pris des résolutions aussi ? Alors on se surveille. Tu commences.',
    'Nouvelle année, nouveau casque, même tête dedans.',
    'J’ai promis de sourire en montant. Ça tire un peu, mais les gens répondent.',
    'Cette année, je note mes chutes. J’ai pris un petit carnet. J’aurais dû prendre un grand.',
    'J’ai jusqu’au dix-sept pour abandonner ma résolution. Après, il paraît que ça devient une habitude.',
  ],
  fete: [
    'Tu as vu le calendrier ? « {x} ». J’ai mis ma belle chambre à air.',
    '« {x} », aujourd’hui. Chez moi, on fête tout. Ça fait beaucoup de gâteaux.',
    'J’ai souhaité « {x} » à toute la file. On m’a répondu « toi aussi ». Alors, merci.',
  ],
}
/** Ce que dit le calendrier de la personne qui joue, du plus rare au plus courant. */
export function realTalk(now: Date): string[] {
  const m = now.getMonth() + 1, d = now.getDate(), h = now.getHours(), w = now.getDay()
  const feast = holidayOf(now)
  if (m === 12 && d >= 22 && d <= 26) return REAL_LINES.noel
  if (m === 12 && d >= 27) return REAL_LINES.fin
  if (m === 1 && d <= 3) return REAL_LINES.nouvelan
  if (feast) return REAL_LINES.fete.map((t) => t.replace('{x}', feast.name))
  if (m === 1 && d <= 17) return REAL_LINES.janvier
  if (h >= 23 || h < 5) return REAL_LINES.nuit
  if (h < 8) return REAL_LINES.matin
  if (w === 1) return REAL_LINES.lundi
  if (w === 5) return REAL_LINES.vendredi
  if (w === 0 || w === 6) return REAL_LINES.weekend
  if (h >= 12 && h < 14) return REAL_LINES.midi
  return h >= 18 ? REAL_LINES.soir : MONTH_LINES[m - 1]
}
/** Un rider sur six commence par là. */
export function realLine(r: { id: number }, now: Date): string | null {
  const k = shuffled(r).id, list = realTalk(now)
  return list.length && k % 6 === 0 ? from(list, { id: Math.floor(k / 6) })[0] : null
}
