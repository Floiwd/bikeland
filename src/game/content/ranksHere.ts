// Le surnom du parc à chaque niveau, au canyon et sur l'île : mêmes niveaux que ranks.ts, dans le même ordre.
type Words = [name: string, word: string][]

const CANYON: Words = [
  ['Un bout de désert avec une idée', 'Pour l’instant, seuls les vautours sont au courant.'],
  ['Le bon coin du relais', 'La serveuse en parle à chaque table. Il y a quatre tables, mais quand même.'],
  ['Le détour du dimanche', 'Les gens disent « on y va ? » en remplissant déjà les gourdes.'],
  ['La fierté du comté', 'La route a son panneau. Quelqu’un l’a pris pour cible, c’est un honneur.'],
  ['Le parc dont on parle au saloon', 'Un vieux prétend qu’il y roulait en 1880. On lui a offert un café.'],
  ['L’arrêt qui vaut l’essence', 'Le GPS dit « tout droit pendant deux heures », puis il s’excuse et il te propose.'],
  ['Le repaire des desperados', 'On reconnaît tes habitués à la marque du casque sur le bronzage.'],
  ['L’adresse chuchotée au feu de camp', 'Un rider a juré de ne rien dire. Il l’a juré à onze personnes.'],
  ['La carte postale du désert', 'Ton parc est au présentoir de la station, entre un cactus et un autre cactus.'],
  ['Le grand parc de l’ouest', 'Le désert paraît plus petit depuis que tu es là. Il l’a bien pris.'],
  ['La capitale du virage poudré', 'Des géologues ont étudié tes virages. Ils ont oublié de regarder les roches.'],
  ['Le rêve des petits cow-boys', 'À la question du métier, trois enfants ont répondu : « Bike park, à cheval. »'],
  ['Le rodéo des champions', 'Les pros viennent sans prévenir, le chapeau baissé sur les yeux.'],
  ['Le monument', 'Un guide affirme que l’arche a été creusée pour aller avec le parc.'],
  ['La légende du comté', 'On raconte que tu as dompté une tempête de sable. Personne ne corrige.'],
  ['La légende tout court', 'Un car a traversé trois déserts pour venir. Le chauffeur s’est acheté un chapeau.'],
  ['Le chapitre du guide', 'Le guide du canyon te consacre douze pages. Le canyon en a onze.'],
  ['Le canyon qui sourit', 'Vu d’avion, il a l’air de sourire. Les pilotes penchent l’appareil pour montrer.'],
  ['Le pèlerinage', 'Chacun repart avec un peu de sable rouge, et le garde dans une chaussure.'],
  ['Le mythe', 'Une chanson parle de toi. Elle a neuf couplets, et un cheval au refrain.'],
  ['L’éternel', 'La roche s’use d’un cheveu par siècle. Le parc, lui, rajeunit.'],
  ['Celui que même le désert salue', 'Le vent se tait en passant la porte. Personne ne sait pourquoi.'],
]
const ILE: Words = [
  ['Une plage avec une idée', 'Pour l’instant, seuls les crabes sont au courant. Ils ont l’air pour.'],
  ['Le bon coin du port', 'Les pêcheurs en parlent. Ils exagèrent la taille des bosses.'],
  ['La sortie d’après la marée', 'Les gens disent « on y va ? » et personne ne pense à la baignade.'],
  ['La fierté du village', 'Le ponton a son panneau. Une mouette le garde, elle ne laisse passer que les riders.'],
  ['Le parc dont on parle à bord', 'Sur le bateau, un monsieur explique tes pistes. Il n’est encore jamais venu.'],
  ['L’escale qui vaut le mal de mer', 'Le capitaine fait un détour pour montrer l’entrée. Il dit que c’est le courant.'],
  ['Le repaire des pieds nus', 'On reconnaît tes habitués à leurs mollets et au sable dans leur sac.'],
  ['L’adresse glissée dans une bouteille', 'Un rider a tracé la carte du parc. Il a mis une croix, comme pour un trésor.'],
  ['La carte postale du lagon', 'Ton parc est au présentoir du port, entre la tortue et le coucher de soleil.'],
  ['Le grand parc de l’archipel', 'Les autres îles ont agrandi leur ponton, pour les correspondances.'],
  ['La capitale de la vague en terre', 'Une championne de surf a étudié tes virages. Elle a rangé sa planche une semaine.'],
  ['Le rêve des petits capitaines', 'À la question du métier, trois enfants ont répondu : « Bike park, avec un bateau. »'],
  ['Le lagon des champions', 'Les pros viennent sans prévenir, en chemise à fleurs. On les reconnaît aux mollets.'],
  ['L’institution', 'La doyenne prétend que le parc était là avant la mer. Personne n’ose la contredire.'],
  ['La légende de l’archipel', 'On raconte que tu parles au volcan. C’est lui qui a commencé.'],
  ['La légende tout court', 'Un voilier est venu de l’autre bout du monde. Il est toujours au mouillage.'],
  ['Le chapitre du guide', 'Le guide des îles te consacre douze pages. La plage en a une, avec une photo de toi.'],
  ['L’île qui sourit', 'Vue d’avion, elle a l’air de sourire. Les pilotes annoncent la dent du volcan.'],
  ['Le pèlerinage', 'Chacun laisse un coquillage à l’entrée. On a dû agrandir l’entrée.'],
  ['Le mythe', 'Des gens tombent amoureux ici, manquent le bateau, et ne le rattrapent jamais.'],
  ['L’éternel', 'La marée est passée des milliers de fois. Elle regarde toujours par-dessus la barrière.'],
  ['Celui que les baleines contournent', 'Elles font un cercle devant l’île, une fois par an. Tout le monde se tait.'],
]
export const RANKS_HERE = { canyon: CANYON, ile: ILE }

export const ranksHere = <R extends { name: string; word: string }>(list: R[], world: string): R[] =>
  world === 'canyon' || world === 'ile' ? list.map((r, i) => ({ ...r, name: RANKS_HERE[world][i][0], word: RANKS_HERE[world][i][1] })) : list
