// Ce que les gérants racontent de leur journée : un jour sur deux, à la place de leur dernière confidence.
import type { BuildingId } from '../data'

export const STAFF_DAYS: Partial<Record<BuildingId, string[]>> = {
  caisse: [
    'Quelqu’un a dit « gardez la monnaie ». Il y avait deux centimes. Je les ai gardés, avec respect.',
    'Bonjour, un forfait, merci, bonne journée. J’ai dit « bon appétit » à un monsieur. Il a dit « vous aussi ».',
    'La file avance quand on lui sourit. J’ai testé avec la queue de midi. Je souriais beaucoup.',
    'J’ai compté la caisse deux fois. Le compte est bon les deux fois. C’est presque décevant.',
  ],
  cafe: [
    'Quelqu’un a demandé un café léger. J’ai fait semblant de ne pas entendre, pour son bien.',
    'J’ai dessiné un vélo dans la mousse. On m’a dit : « Oh, un hibou ! » Je progresse.',
    'Le premier café du matin, je le bois debout, porte ouverte. Le parc fait déjà son bruit de roue libre.',
    'Un client a laissé un mot sous sa tasse : « Je suis réveillé jusqu’à jeudi. » Affiché.',
  ],
  location: [
    'On m’a rendu un vélo plus propre qu’au départ. Je me méfie, mais je dis merci.',
    'J’ai baptisé le nouveau Philibert. Il freine bien. Il a le caractère d’un Philibert.',
    'Régler une selle, c’est écouter quelqu’un parler de ses genoux. J’ai tout mon temps.',
    'On me demande lequel est le plus rapide. Celui qu’on lave, monsieur. Personne n’a jamais vérifié.',
  ],
  snack: [
    'Une dame a commandé « comme d’habitude ». C’était sa première fois. J’ai improvisé, elle revient demain.',
    'Les frites, il faut les écouter. Quand elles chantent plus aigu, c’est prêt.',
    'J’ai fait un sandwich à un gars qui n’osait plus remonter. Il est remonté. Avec le sandwich.',
    'On m’a demandé un menu léger. J’ai enlevé la feuille de salade.',
  ],
  atelier: [
    'Un client voulait « juste un coup de graisse ». On a changé la roue. Il a trouvé ça juste aussi.',
    'J’ai entendu un clic. Deux heures plus tard, c’était ma montre.',
    'La vis qui reste à la fin, je la garde dans un bocal. Le bocal est plein, les vélos roulent.',
    'Quand un rider me ment sur sa chute, je regarde le guidon. Le guidon raconte tout.',
  ],
  boutique: [
    'Un monsieur a essayé six casques et acheté des chaussettes. Il avait trouvé son style.',
    'J’ai dit la vérité à une cliente sur un short fluo. Elle m’a prise dans ses bras.',
    'Le gant gauche se vend mieux que le droit. J’ai une théorie. Elle est triste, je la garde.',
    'On m’a demandé si le maillot faisait aller plus vite. J’ai répondu : « Dans le regard des autres, oui. »',
  ],
  hebergement: [
    'Un client a demandé le réveil à cinq heures. J’ai frappé. Il m’a remercié à neuf heures.',
    'J’ai compté les serviettes : il en manque une. J’ai compté les clients : il y en a un qui est tout emmitouflé.',
    'Les vélos dorment au chaud. J’ai trouvé une couverture sur l’un d’eux. Je n’ai pas demandé.',
    'On a glissé un mot sous ma porte : « Silence parfait. » J’ai failli applaudir.',
  ],
  ecole: [
    'On regarde loin, on plie les coudes, on respire. Dans cet ordre. Et on respire encore.',
    'Mon élève a freiné devant une coccinelle. J’ai noté : excellent regard.',
    'J’ai appris à une dame à lever la roue avant. Elle a dit un mot que je ne répéterai pas en classe.',
    '« Kévin, tu tombes, toi ? » Tous les jours. Je leur montre comment. C’est au programme.',
  ],
  lavage: [
    'Un vélo propre fait dix pour cent de bruit en moins, et trente pour cent de sourire en plus.',
    'Turbo a traversé tout le comptoir ce matin. Il était parti hier. On a applaudi à la fin.',
    'Un monsieur voulait garder la boue de sa première noire. Je lui en ai mis un peu en pot.',
    'J’ai lavé un vélo, un casque, et un petit frère qui était devant. Il a demandé un deuxième tour.',
  ],
  camping: [
    'Quelqu’un a planté sa tente à l’envers. On entre par le toit. Il dit qu’il préfère.',
    'J’ai prêté mon maillet à huit heures. Il a fait tout le camping, et il est revenu avec une part de gâteau.',
    'Le matin, j’écoute les fermetures éclair. À la troisième, je lance le café.',
    'On m’a demandé où était le bruit des étoiles. J’ai dit : « Plus tard. Plus haut. Et chut. »',
  ],
  ebike: [
    'Quelqu’un a monté la grande côte en sifflant. Son compagnon, sans batterie, a sifflé aussi. Autrement.',
    'Celle du 14 ne boude plus. J’ai changé son emplacement : elle voulait la fenêtre.',
    'Mode éco, mode sport, mode « je suis en retard pour le goûter ». Le dernier, je l’ai ajouté à la main.',
    'On m’a rendu un vélo à zéro pour cent, et une cliente à cent pour cent.',
  ],
  glacier: [
    'Trois boules, un petit cornet, grand soleil : j’ai vu l’accident venir. J’avais déjà préparé la deuxième.',
    'J’ai testé menthe et frite. Momo ne me parle plus. Il avait fourni les frites.',
    'Un enfant a réfléchi onze minutes devant la vitrine. Il a pris vanille. J’ai applaudi le chemin.',
    'On m’a demandé une glace chaude. J’ai demandé cinq minutes et du soleil.',
  ],
  photo: [
    'Aujourd’hui, trois personnes avaient les yeux fermés en plein saut. Je vends ça « moment intérieur ».',
    'Un rider a demandé une photo sans son vélo. On voyait quand même qu’il manquait quelqu’un.',
    'J’ai attendu la bonne lumière une heure. Elle est venue avec un cycliste flou. Je garde les deux.',
    '« Je suis moche là-dessus. » Non, monsieur, vous êtes concentré. C’est la même tête, en mieux.',
  ],
  musee: [
    'Un enfant a demandé si j’étais dans la collection. J’ai demandé à réfléchir.',
    'J’époussette la salle deux dans le sens des années. Le dix-neuvième siècle prend beaucoup la poussière.',
    'Quelqu’un a fait sonner la vieille sonnette. Je devais gronder. J’ai demandé qu’il recommence.',
    'J’ai vu une dame parler tout bas à un vélo. C’était le même que celui de son père.',
  ],
  resto: [
    'Un client a renvoyé la soupe : trop chaude. Je l’ai rapportée dix minutes plus tard. « Parfaite. »',
    'La nappe de la six a un trou de brûlure. Je mets toujours le pain dessus. Vous n’avez rien entendu.',
    'On m’a commandé « ce que mange le monsieur ». Le monsieur a commandé « ce que regarde la dame ».',
    'J’ai plié quatre-vingts serviettes en forme de vélo. On m’a félicité pour les escargots.',
  ],
  tyrolienne: [
    'Un petit m’a demandé si le câble avait déjà cassé. Jamais. Il a semblé un peu déçu.',
    'J’ai entendu un cri dans une langue que je ne connais pas. Ça voulait dire « encore ».',
    'On me dit « je ferme les yeux ». Je réponds : « Ouvrez-les au milieu, c’est là que c’est beau. »',
    'Un chapeau est parti avant sa propriétaire. Il a très bien volé. Elle aussi.',
  ],
  observatoire: [
    'La Lune était si nette, hier soir, que quelqu’un a dit « bonsoir » dans l’oculaire.',
    'On a cherché Saturne pendant vingt minutes. J’avais laissé le bouchon. J’en ai fait une leçon sur la patience.',
    'Un enfant a compté cent quatre étoiles, puis il a éternué. Il a tout repris depuis un.',
    'Le jour, je nettoie les lentilles et je dors peu. Le Soleil est une étoile, il faut bien le surveiller.',
  ],
  spa: [
    'On m’a demandé si les bulles étaient naturelles. J’ai répondu qu’elles avaient l’air sincères.',
    'Un groupe est entré en criant. Au bout de dix minutes, ils chuchotaient. Au bout de vingt, ils ronflaient.',
    'J’ai posé un galet chaud sur une épaule. Elle est descendue de trois centimètres. Je l’ai vue.',
    'Le bain froid, on y entre d’un coup, ou jamais. Un monsieur a choisi « jamais » pendant une heure.',
  ],
}
/** Le petit mot du jour, ou rien les jours où le gérant redit sa grande histoire. */
export function staffDay(id: BuildingId, totalDays: number): string | null {
  const days = STAFF_DAYS[id]
  return days && totalDays % 2 === 0 ? days[(totalDays / 2) % days.length] : null
}
