import type { WorldId } from '../data'
import type { Case } from './mystery'

/** Trois affaires de plus, communes aux trois montagnes. */
export const MORE_CASES: Case[] = [
  { id: 'maillot', title: 'Le maillot numéro sept', img: 'histoires/maillots', ask: 'Le maillot numéro sept a disparu du portant. Le six et le huit ne se parlent plus.',
    suspects: [{ name: 'Le géant du village', trait: 'Il fait craquer tout ce qui n’est pas à sa taille.' }, { name: 'La joueuse de loto', trait: 'Le sept lui porte malheur, elle change de trottoir.' }, { name: 'Le repasseur', trait: 'Il ne laisse jamais un pli derrière lui.' }, { name: 'Le petit du club', trait: 'Il aura sept ans samedi.' }],
    clues: ['C’était la plus petite taille.', 'La personne a choisi le sept exprès, au milieu des autres.', 'Le cintre était par terre, avec une chaussette en boule.'], out: [0, 1, 2],
    truth: 'C’était le petit du club. Il voulait « juste l’essayer jusqu’à samedi ». Le maillot est à lui. La chaussette aussi, hélas.' },
  { id: 'dore', title: 'Le casque doré', img: 'histoires/casques-or', ask: 'Un casque ordinaire est revenu entièrement doré. Il brille tellement que les oiseaux le contournent.',
    suspects: [{ name: 'La décoratrice', trait: 'Elle ne peint qu’en bleu, par conviction.' }, { name: 'Le mécène', trait: 'Il fait tout faire par les autres, même ses lacets.' }, { name: 'Le loueur de casques', trait: 'Il tremble un peu, il a bu onze cafés.' }, { name: 'Le pâtissier', trait: 'Il pose des feuilles d’or sur ses éclairs.' }],
    clues: ['La personne a travaillé elle-même. Elle a de l’or sous les ongles.', 'Il n’y a pas une goutte de bleu dans tout l’atelier.', 'Le travail est d’une précision parfaite, sans un tremblement.'], out: [1, 0, 2],
    truth: 'C’était le pâtissier. Il avait un reste d’or et une journée calme. Le casque est superbe. Il sent encore la vanille.' },
  { id: 'traces', title: 'Des traces jusqu’au plafond', img: 'histoires/traceplafond', ask: 'Des traces de boue traversent le local, montent au mur, et s’arrêtent au plafond. Tout le monde lève la tête.',
    suspects: [{ name: 'Le cascadeur', trait: 'Il roule toujours sur deux roues, jamais à pied.' }, { name: 'L’étourdie', trait: 'Elle lace ses chaussures ensemble une fois sur deux.' }, { name: 'La peintre en bâtiment', trait: 'Elle a une grande échelle et beaucoup d’humour.' }, { name: 'Le chat de l’accueil', trait: 'Il passe partout, et il s’en vante.' }],
    clues: ['Ce sont des traces de semelles, pas de pneus.', 'Pointure quarante-deux. Aucun animal ne chausse du quarante-deux.', 'Il fallait une échelle, et de très bons lacets.'], out: [0, 3, 1],
    truth: 'C’était la peintre. Elle a fait marcher ses bottes au plafond avec les mains, pour rire. On a voté : les traces restent.' },
]
/** Trois affaires par montagne. */
export const LOCAL_CASES: Record<WorldId, Case[]> = {
  alpes: [
    { id: 'cloche', title: 'La cloche de trois heures', img: 'histoires/cloche', ask: 'Cette nuit, à trois heures, la cloche a sonné trois coups. Très juste. Trop juste.',
      suspects: [{ name: 'Le sacristain', trait: 'Il dort dans la vallée d’à côté, chez sa sœur.' }, { name: 'La bergère', trait: 'Elle se lève avant tout le monde.' }, { name: 'Le chamois', trait: 'Il saute très bien, mais il ne sait pas compter.' }, { name: 'Le fêtard', trait: 'Il chante si fort qu’on le suit à l’oreille.' }],
      clues: ['Personne n’est venu de la vallée : la route était fermée.', 'Trois coups, ni deux ni quatre. Quelqu’un savait compter.', 'Avant et après la cloche, pas un bruit. Pas une chanson.'], out: [0, 2, 3],
      truth: 'C’était la bergère. Une agnelle venait de naître, et il fallait bien l’annoncer à quelqu’un. Elle s’appelle Trois-Heures.' },
    { id: 'champignons', title: 'Le panier de champignons', img: 'histoires/champignons', ask: 'Un panier de cèpes a été posé devant la caisse. Pas de mot, pas de nom. Une omelette se prépare.',
      suspects: [{ name: 'Le restaurateur', trait: 'Il garde les bons coins, et surtout les bons cèpes, pour lui.' }, { name: 'La citadine', trait: 'Elle confond les cèpes et les marrons.' }, { name: 'Le garde', trait: 'Il ramasse tout au couteau, coupé bien net.' }, { name: 'Le vieux du sentier', trait: 'Il ne dit jamais bonjour, il hoche la tête.' }],
      clues: ['Que des cèpes. Pas une seule erreur dans le panier.', 'Les pieds sont tournés à la main, aucun n’est coupé.', 'C’est un cadeau. Quelqu’un a donné ses plus beaux.'], out: [1, 2, 0],
      truth: 'C’était le vieux du sentier. L’équipe lui avait tenu une barrière au printemps. Chez lui, un merci met six mois à pousser.' },
    { id: 'vache', title: 'La vache au bonnet', img: 'histoires/vache', ask: 'La vache du pré voisin porte un bonnet rouge, tricoté main. Il lui va bien, et elle le sait.',
      suspects: [{ name: 'La grand-mère', trait: 'Elle tricote, mais elle n’y voit plus sans ses lunettes, perdues lundi.' }, { name: 'Le moniteur', trait: 'Il a peur des vaches depuis l’enfance.' }, { name: 'Le fermier', trait: 'Il a rentré les foins sans parler de rien.' }, { name: 'La marchande de laine', trait: 'Elle ne vend que du vert cette année.' }],
      clues: ['Pas une maille de travers. Le tricot a été surveillé de près.', 'La vache s’est laissé faire. Elle avait confiance.', 'La laine vient d’un vieux pull rouge, défait patiemment.'], out: [0, 1, 3],
      truth: 'C’était le fermier. Il tricote le soir, depuis vingt ans, et personne ne le savait. Il prend maintenant les commandes.' },
  ],
  canyon: [
    { id: 'os', title: 'L’os de trop', img: 'histoires/fossile', ask: 'Les fouilles comptaient quarante os hier soir. Ce matin, quarante et un. Le squelette n’a rien demandé.',
      suspects: [{ name: 'Le chien du motel', trait: 'Il prend les os, il ne les rend jamais.' }, { name: 'Le boucher', trait: 'Ses os sentent encore le barbecue.' }, { name: 'Le sculpteur', trait: 'Il ne travaille que le bois.' }, { name: 'La professeure', trait: 'Elle voulait que ses élèves trouvent quelque chose.' }],
      clues: ['L’os a été posé là exprès, avec délicatesse.', 'Il ne sent rien, à part la poussière.', 'C’est du plâtre, très bien fait.'], out: [0, 1, 2],
      truth: 'C’était la professeure. Ses élèves ont creusé trois heures et crié de joie. Le squelette garde l’os : il lui manquait un cousin.' },
    { id: 'chili', title: 'Le chili trop fort', img: 'histoires/chili', ask: 'Quelqu’un a triplé le piment du chili. Le shérif a bu dans l’abreuvoir. Le cheval a compris.',
      suspects: [{ name: 'La serveuse', trait: 'Elle était en salle toute la matinée, vingt témoins.' }, { name: 'Le cow-boy', trait: 'Il dit que rien n’est jamais assez relevé.' }, { name: 'Le client pressé', trait: 'Il a mangé son chili, puis il a pleuré dix minutes.' }, { name: 'Le cuisinier', trait: 'Il est allergique au piment et porte des gants.' }],
      clues: ['Le coupable est entré en cuisine pendant le service.', 'Il a pris le piment à pleine main, sans gants.', 'Lui, il a fini son assiette sans une larme.'], out: [0, 3, 2],
      truth: 'C’était le cow-boy. Il a repris trois fois du plat, puis il a demandé s’il y avait une version pour adultes.' },
    { id: 'rodeo', title: 'Le taureau de minuit', img: 'histoires/rodeo', ask: 'Le taureau mécanique a tourné toute la nuit. Le compteur affiche un record : quatre minutes et onze secondes.',
      suspects: [{ name: 'Le champion de rodéo', trait: 'Son record est de huit secondes, et il en est fier.' }, { name: 'La bibliothécaire', trait: 'Elle est petite, calme, et elle a un très bon équilibre.' }, { name: 'Le forain', trait: 'Il a rendu la clé hier, il n’en a pas d’autre.' }, { name: 'Le lutteur', trait: 'Il pèse cent quarante kilos sans son chapeau.' }],
      clues: ['Le record a été battu avec beaucoup de marge.', 'La balance de la machine indique moins de soixante kilos.', 'La machine a été lancée avec la clé de l’accueil.'], out: [0, 3, 2],
      truth: 'C’était la bibliothécaire. Elle lisait en même temps. Elle s’est arrêtée à la fin du chapitre.' },
  ],
  ile: [
    { id: 'bouteille', title: 'Une bouteille à la mer', img: 'histoires/bouteille', ask: 'Un message dans une bouteille : « Au secours, je n’ai plus de tarte. » L’écriture est pressante.',
      suspects: [{ name: 'Le naufragé', trait: 'Il n’existe pas, on a vérifié : aucun bateau ne manque.' }, { name: 'La doyenne', trait: 'Elle habite juste au-dessus de la plage.' }, { name: 'Le plongeur', trait: 'Tout ce qu’il touche est trempé.' }, { name: 'Le pâtissier du port', trait: 'Des tartes, il en a quarante au frais.' }],
      clues: ['Aucun bateau n’est passé cette semaine.', 'Le papier est parfaitement sec, la bouteille aussi.', 'La personne n’a vraiment plus une seule part.'], out: [0, 2, 3],
      truth: 'C’était la doyenne. Elle a lancé la bouteille depuis son balcon. On lui a livré une tarte, dans une bouteille un peu plus grande.' },
    { id: 'coco', title: 'Les noix bien rangées', img: 'histoires/noixrangees', ask: 'Toutes les noix de coco tombées ont été alignées cette nuit, de la plus petite à la plus grosse.',
      suspects: [{ name: 'Le crabe', trait: 'Il pousse les noix, mais toujours de travers.' }, { name: 'Le surfeur', trait: 'Il ne range rien. Sa mère confirme.' }, { name: 'Le comptable en vacances', trait: 'Le bureau lui manque un peu.' }, { name: 'La cueilleuse', trait: 'Elle emporte toutes les noix qu’elle touche.' }],
      clues: ['La ligne est droite. Absolument droite.', 'Pas une noix ne manque.', 'Quelqu’un aime vraiment, vraiment ranger.'], out: [0, 3, 1],
      truth: 'C’était le comptable. Il a aussi fait un tableau. L’île possède cent douze noix, dont trois en retard.' },
    { id: 'chapeau', title: 'Le chapeau qui rétrécit', img: 'histoires/chapeaux', ask: 'Chaque matin, le chapeau du capitaine est un peu plus petit. Ou bien c’est sa tête. Il est inquiet.',
      suspects: [{ name: 'Le perroquet', trait: 'Il déchiquette, il ne tresse pas.' }, { name: 'Le soleil', trait: 'Il a plu toute la semaine.' }, { name: 'La tresseuse', trait: 'Elle connaît le capitaine depuis l’école.' }, { name: 'Le mousse', trait: 'Il ne sait pas encore faire un nœud.' }],
      clues: ['Il n’y a pas eu un rayon de soleil depuis lundi.', 'La paille est intacte, retressée, serrée.', 'C’est un travail d’expert, fait en une nuit.'], out: [1, 0, 3],
      truth: 'C’était la tresseuse. Une rangée de moins par nuit, pour qu’il vienne enfin se plaindre. Il est venu. Il est resté dîner.' },
  ],
}
