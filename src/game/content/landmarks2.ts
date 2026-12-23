// Le paysage n'est pas le même selon l'heure et le temps : trois phrases de plus par endroit, dans l'ordre de landmarks.ts.
import type { WorldId } from '../data'

export type Moment = 'pluie' | 'soir' | 'encore'
/** Sous la pluie, en fin de journée, et un jour comme un autre. Les noms des endroits sont dans treasure.ts et treasure2.ts. */
export const MOMENTS: Record<WorldId, Record<Moment, string>[]> = {
  alpes: [
    { pluie: 'Mille ronds dans l’eau. Le lac compte les gouttes, il en est à beaucoup.', soir: 'La montagne se couche dedans, la tête en bas. Elle a l’habitude.', encore: 'Un ricochet, deux, cinq. Le caillou a fini de l’autre côté, vexé d’être mouillé.' },
    { pluie: 'Six randonneurs sous un auvent prévu pour deux. Ils se connaissent bien, maintenant.', soir: 'Une bougie à la fenêtre. Quelqu’un lit, ou compte ses bûches.', encore: 'Le banc a une nouvelle planche. Les trois autres font semblant de ne rien voir.' },
    { pluie: 'Il coupe les nuages en deux. Chaque moitié pleut de son côté.', soir: 'Son ombre traverse la vallée et vient dire bonsoir au village.', encore: 'Une cordée est au sommet. On le sait parce qu’on l’entend chanter faux.' },
    { pluie: 'Il a pris du volume et il raconte tout plus fort.', soir: 'Il baisse la voix quand le soir tombe. Ou bien c’est nous.', encore: 'Un bâton descend le courant, très sérieux, comme s’il avait rendez-vous.' },
    { pluie: 'Une voiture tourne au pas. Ses essuie-glaces font non, non, non.', soir: 'Les phares y dessinent un grand éventail, puis s’en vont.', encore: 'Quelqu’un a peint « COURAGE » sur le goudron. En descendant, on le lit à l’envers.' },
    { pluie: 'Il brille comme une dent. Personne n’ira la vérifier aujourd’hui.', soir: 'Le dernier rayon est pour lui. Il ne remercie jamais, mais il rougit.', encore: 'Un choucas y a posé un bout de pain. Il surveille l’horizon et le pain.' },
    { pluie: 'Les gouttières chantent en canon. Celle de gauche part toujours trop tôt.', soir: 'Seize fenêtres s’allument une à une. La dernière cherche ses lunettes.', encore: 'On y repeint un volet en vert. Tout le village a un avis sur le vert.' },
    { pluie: 'L’eau descend les marches une par une, sans se tenir à la rampe.', soir: 'La pierre rend la chaleur de la journée. Un lézard signe le reçu.', encore: 'Un botaniste est à quatre pattes. Il a trouvé une fleur, ou perdu une clé.' },
    { pluie: 'La falaise a disparu dans le gris. L’écho répond quand même, il travaille à l’intérieur.', soir: 'Elle reste dorée dix minutes de plus que tout le reste. C’est son privilège.', encore: 'Un rapace tourne sans bouger une aile. Il vérifie que tout est à sa place.' },
    { pluie: 'Un troupeau entier sous un seul arbre. L’arbre ne sait plus où se mettre.', soir: 'Les cloches rentrent, une par une. La plus petite traîne derrière.', encore: 'Un papillon hésite entre deux fleurs. Il prendra les deux.' },
    { pluie: 'Ici il pleut, là-haut il neige. Il refait sa coiffure.', soir: 'Rose, orange, violet, puis bleu. Il essaie tout avant de dormir.', encore: 'Un nuage en forme de chapeau s’y est posé. Exactement à la bonne taille.' },
    { pluie: 'Chaque voiture arrive avec sa propre petite rivière.', soir: 'Une file de feux rouges rentre à la maison. Tu les as tous fait sourire, ou presque.', encore: 'Un cycliste de route t’a doublé en montée. Il parlait au téléphone.' },
  ],
  canyon: [
    { pluie: 'Enfin de l’eau ! Elle tombe à côté. Le château d’eau la regarde passer.', soir: 'Il devient tout noir sur le ciel orange. Le corbeau rentre et ferme derrière lui.', encore: 'Quelqu’un a repeint une planche sur trois. Il reviendra pour les autres, dit-on depuis 1987.' },
    { pluie: 'L’arche fait parapluie. Trois riders dessous attendent que quelqu’un propose de partir.', soir: 'Le soleil passe dessous en dernier, comme quelqu’un qui éteint la lumière.', encore: 'Un vieux monsieur la mesure tous les ans. Elle a perdu un grain. Il est inconsolable.' },
    { pluie: 'La voilà qui coule ! Tout le monde a couru voir. Elle est très intimidée.', soir: 'Les cailloux refroidissent en faisant « tic ». Il y en a beaucoup, c’est un vrai concert.', encore: 'Une barque est attachée à la rive. L’optimisme, ici, est une tradition.' },
    { pluie: 'L’odeur de la pluie sur le goudron chaud. Si on pouvait la mettre en bouteille…', soir: 'Un point lumineux, tout au fond. Il arrivera dans vingt minutes.', encore: 'Un panneau indique la prochaine station, à cent trente kilomètres. Il a l’air désolé.' },
    { pluie: 'Elle encadre un orage lointain. C’est son plus beau tableau de l’année.', soir: 'Pendant une minute, on dirait une porte avec de la lumière derrière.', encore: 'Un photographe attend depuis l’aube. Il attend quoi ? Il le saura, dit-il.' },
    { pluie: 'La table est mise pour les nuages. Ils se sont tous servis.', soir: 'Dessus, il fait encore jour. En bas, on allume déjà les lampes.', encore: 'Un aigle y mange tranquille. C’est la table la mieux placée de la région.' },
    { pluie: 'La terre du mur fonce et sent bon. La maison a l’air plus jeune de cent ans.', soir: 'On a sorti les chaises devant la porte. On ne dit rien, et c’est une bonne conversation.', encore: 'Une dame balaie le seuil. Le désert revient. Elle balaie le seuil.' },
    { pluie: 'L’eau dessine un rideau dans l’ouverture. On se croirait au théâtre avant le lever.', soir: 'Son ombre s’allonge vers sa jumelle. Ce soir, il ne manquait que quelques mètres.', encore: 'Le vent y joue une note très grave. Les chiens du village répondent, une octave au-dessus.' },
    { pluie: 'La poussière est devenue de la peinture rouge. Un coyote a laissé quatre signatures.', soir: 'À cette heure-ci, elle appartient aux lièvres. Ils roulent à droite.', encore: 'On y a retrouvé un fer à cheval. Le cheval, consulté, dit que ce n’est pas le sien.' },
    { pluie: 'Des cascades sur tous les remparts. La forteresse a enfin ses douves.', soir: 'Rouge sombre, puis violette. On attend presque de voir s’allumer une fenêtre.', encore: 'Un nuage passe derrière et lui fait un drapeau. Il ne représente aucun pays.' },
    { pluie: 'Mouillés, ils brillent comme des cerises. Un géant pourrait revenir.', soir: 'Ils se serrent les uns contre les autres. C’est peut-être seulement la lumière.', encore: 'Un enfant essaie d’en faire le tour en se tenant la main. Il lui manque onze copains.' },
    { pluie: 'Le toit fait enfin son métier. Il en est si fier qu’il goutte à peine.', soir: 'Le soleil entre par tous les murs à la fois. C’est l’avantage de ne pas en avoir.', encore: 'Un courant d’air y habite. Il ne reçoit que sur rendez-vous.' },
  ],
  ile: [
    { pluie: 'Il tombe de l’eau sur la cascade. Elle prend ça pour un compliment.', soir: 'La bruine garde un peu d’or, puis la lâche en rentrant.', encore: 'Une grenouille s’est installée derrière le rideau. Elle a la plus belle fenêtre de l’île.' },
    { pluie: 'Sous la pluie, il chante une quatrième note. On ne la connaissait pas.', soir: 'Deux amoureux au milieu, une file polie de chaque côté.', encore: 'Une planche neuve parmi les vieilles. Elles lui apprennent la chanson.' },
    { pluie: 'Les bateaux se balancent, les pêcheurs aussi. Chacun attend que l’autre propose un café.', soir: 'Les lanternes s’allument sur l’eau. Il y en a deux fois plus qu’il n’y en a.', encore: 'Un pélican est assis sur la caisse de poisson. Il dit qu’il la garde.' },
    { pluie: 'On ne sait plus où finit le ciel et où commence la chute. Elle non plus.', soir: 'Le vent du soir la pousse un peu. Elle se laisse faire, elle a bien travaillé.', encore: 'En bas, la pierre est polie comme un galet. Il a suffi de dix mille ans de patience.' },
    { pluie: 'La pluie s’évapore avant de toucher le sommet. Il a horreur des douches.', soir: 'Une petite lueur rouge sous la fumée. Il lit avant de dormir.', encore: 'Il a fait « hum ». Toute l’île s’est arrêtée. Il s’éclaircissait la gorge.' },
    { pluie: 'La pluie y tombe tout droit, sans un bruit. On dirait qu’elle descend un escalier.', soir: 'La nuit commence ici. Elle remplit le fond, puis elle déborde sur l’île.', encore: 'Une chèvre broute au milieu. Personne ne sait par où elle est entrée. Elle non plus.' },
    { pluie: 'Le linge est rentré juste à temps. Le chat, un peu après.', soir: 'Une radio, une odeur d’oignons, un rire. On resterait bien dîner.', encore: 'Le toit a été repeint, du même rouge. Le marin est passé vérifier.' },
    { pluie: 'Toute la plage pour toi. Il suffit d’aimer la pluie.', soir: 'Un feu, trois personnes, une guitare à laquelle il manque une corde. Ça suffit.', encore: 'Un château de sable avec quatre tours et un parking à vélos. Un bel esprit.' },
    { pluie: 'Elles grossissent ensemble, chacune sans perdre une goutte sur l’autre.', soir: 'Elles deviennent roses au même instant. Elles ont dû se mettre d’accord.', encore: 'Un rider jure que celle de gauche lui a fait signe. Il n’avait pas mangé.' },
    { pluie: 'Pour une fois, on la voit de loin. Elle en profite et se tient très droite.', soir: 'Un seul fil d’or dans la falaise. Puis quelqu’un le coupe, et c’est la nuit.', encore: 'On a voulu la mesurer. Le mètre est tombé dedans.' },
    { pluie: 'Chaque feuille est un tambour. Le chemin a un très bon rythme.', soir: 'Les lucioles ouvrent la route, cinquante mètres à la fois.', encore: 'Une racine a poussé en forme de banc. On s’assoit, elle ne bouge pas.' },
    { pluie: 'Les crabes ont suspendu la séance. Ils ont l’air soulagés.', soir: 'La mer monte et le laisse tout petit. Il a vu pire, il attend.', encore: 'Une mouette y tient un discours. Un seul crabe écoute, par politesse.' },
  ],
}
