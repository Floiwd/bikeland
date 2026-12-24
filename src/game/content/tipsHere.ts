// Les modes d'emploi du canyon et de l'île : le même geste à apprendre, d'autres mots pour qui l'a déjà lu dans les Alpes.
import { WORLD_ID, type WorldId } from '../data'

type Words = [title: string, text: string]
export type Far = Exclude<WorldId, 'alpes'>

/** Trois par geste, au même rang que TIP_WORDS (tips.ts). `{x}` : une piste. */
export const TIPS_FAR: Record<Far, Record<string, Words[]>> = {
  canyon: {
    objet: [
      ['Le vent a déposé quelque chose', 'Il l’a laissé sur « {x} », et il est reparti sans laisser d’adresse. Cherche sur la carte et touche l’objet.'],
      ['Ce n’est pas un mirage', 'Trois riders ont vérifié : cela ne s’éloigne pas quand on avance. C’est sur « {x} ». Touche l’objet sur la carte.'],
      ['Un coyote monte la garde', 'Il tourne autour d’une chose posée sur « {x} », et il ne sait pas quoi en faire. Toi, touche l’objet sur la carte.'],
    ],
    descente: [
      ['Ton vélo a fait de l’ombre toute la matinée', 'Un lézard s’y est installé. Il va falloir le déranger : dans Pistes, ouvre la fiche « {x} » et touche « Rouler ».'],
      ['La poussière est retombée', 'Personne devant, personne derrière, on voit jusqu’en bas. Fiche « {x} », bouton « Rouler ».'],
      ['Un pari circule à la caisse', 'Deux contre un que tu ne descendras pas toi-même. Dans Pistes, la fiche « {x} » a un bouton « Rouler ».'],
    ],
    roue: [
      ['Rien devant toi sur un kilomètre', 'Une pente, du vent dans le dos, et pas besoin de pédaler. Gestion, onglet Vie, « Roue libre ».'],
      ['Même les buissons roulent mieux', 'Ils ont compris le principe : on se laisse aller dans les descentes. À toi, avec « Roue libre », dans Gestion, onglet Vie.'],
      ['Une minute de vent frais', 'C’est tout ce que l’on a trouvé contre la chaleur. « Roue libre », dans Gestion, onglet Vie.'],
    ],
    question: [
      ['Trois fois le tour du même rocher', 'À la quatrième, on n’ose plus demander. Un visage perplexe flotte sur la carte : touche-le pour renseigner ce visiteur.'],
      ['Une boussole montre le snack', 'Elle n’a pas tort, mais ce n’était pas la question. Touche le visage perplexe sur la carte, et réponds.'],
      ['Quelqu’un parle à un cactus', 'Le cactus n’a pas la réponse. Toi, peut-être : touche le visage perplexe sur la carte.'],
    ],
    coureurs: [
      ['Des coureurs à l’ombre de leur vélo', 'C’est peu, mais ils partagent. Touche-les sur la carte pour faire connaissance avant le départ.'],
      ['Ils comptent les cailloux', 'Un par un, en remontant la piste. Touche les coureurs sur la carte : chacun a un mot à te dire.'],
      ['Tant qu’ils ont encore de la salive', 'Après la course, ils ne parleront plus, ils boiront. Touche-les sur la carte pour récolter leurs autographes.'],
    ],
    photo: [
      ['La lumière sera belle dans une heure', 'Le groupe attend que les rochers rougissent. Guette le visage souriant sur la carte et touche-le pour prendre la photo.'],
      ['Tout le monde secoue son chapeau', 'C’est pour la photo de groupe, dans une heure environ. Un visage souriant apparaîtra sur la carte : touche-le.'],
      ['Personne ne veut être face au soleil', 'On négocie les places. D’ici une heure, le groupe fera signe sur la carte, d’un visage souriant : touche-le avant le premier éternuement.'],
    ],
  },
  ile: {
    objet: [
      ['La marée n’y est pour rien', 'Et pourtant, il y a quelque chose sur « {x} », bien trop haut pour une vague. Cherche sur la carte et touche l’objet.'],
      ['Les crabes font un détour', 'Ils passent tous du même côté, sur « {x} ». Au milieu, il y a une chose qui n’était pas là hier. Touche-la sur la carte.'],
      ['Le perroquet répète « c’est à qui ? »', 'Il a dû l’entendre toute la matinée, sur « {x} ». Personne n’a répondu. Touche l’objet sur la carte.'],
    ],
    descente: [
      ['Une fleur a poussé dans ton guidon', 'C’est joli, mais c’est un reproche. Dans Pistes, ouvre la fiche « {x} » et touche « Rouler ».'],
      ['La pluie vient de passer', 'La terre est souple et personne n’a encore tracé. Fiche « {x} », bouton « Rouler », et la première trace est à toi.'],
      ['L’équipe a gardé une noix de coco', 'Elle est pour qui descendra avant midi. Tu as tes chances : dans Pistes, fiche « {x} », bouton « Rouler ».'],
    ],
    roue: [
      ['Le vent pousse, la pente aussi', 'Il ne reste rien à faire, et cela s’apprend. Gestion, onglet Vie, « Roue libre ».'],
      ['Comme une vague, mais en terre', 'On appuie quand ça descend, on lâche quand ça monte. « Roue libre », dans Gestion, onglet Vie.'],
      ['Le bateau part dans une minute', 'Juste assez pour une « Roue libre ». Elle t’attend dans Gestion, onglet Vie. Le bateau aussi, en général.'],
    ],
    question: [
      ['Quelqu’un interroge une tortue', 'Elle a commencé à répondre, mais cela va durer. Touche le visage perplexe sur la carte, tu iras plus vite.'],
      ['Un plan est tombé dans le lagon', 'On l’a repêché. On y voit surtout du bleu. Touche le visage perplexe sur la carte pour montrer le chemin.'],
      ['On a suivi le perroquet', 'Le perroquet aussi était perdu. Un visage perplexe flotte sur la carte : touche-le, on compte sur toi.'],
    ],
    coureurs: [
      ['Les coureurs sont descendus du bateau', 'Leurs jambes tanguent encore un peu. Touche-les sur la carte pour faire connaissance avant le départ.'],
      ['Ils goûtent la terre du premier virage', 'Il paraît que cela aide à choisir les pneus. Touche les coureurs sur la carte : chacun a un mot à te dire.'],
      ['Après la course, ils iront se baigner', 'Et un autographe mouillé ne se lit plus. Touche les coureurs sur la carte pendant qu’ils sont secs.'],
    ],
    photo: [
      ['Ils cherchent le bon côté du lagon', 'Le groupe voudra sa photo dans une heure environ. Guette le visage souriant sur la carte et touche-le.'],
      ['Un collier de fleurs par personne', 'C’est pour la photo de groupe. D’ici une heure, un visage souriant apparaîtra sur la carte : touche-le.'],
      ['On a dit « sans grimace »', 'Personne n’a promis. Dans une heure, le groupe fera signe sur la carte, d’un visage souriant : touche-le vite, avant l’averse.'],
    ],
  },
}

/** Les annonces qu'on ne lit qu'une fois par montagne. `{x}` : un nom, un endroit. */
export const ONCE: Record<'animal' | 'revoila' | 'voyage' | 'capsule', Record<WorldId, Words>> = {
  animal: {
    alpes: ['Un animal sauvage au parc', 'On l’a aperçu {x}. Cherche sur la carte et touche l’animal pour le photographier. Il en vient un chaque jour.'],
    canyon: ['Des traces fraîches dans la poussière', 'Les dernières étaient {x}. Cherche sur la carte et touche l’animal pour le photographier. Il en vient un chaque jour.'],
    ile: ['Deux yeux dans les fougères', 'Ils ont cligné une seule fois, {x}. Cherche sur la carte et touche l’animal pour le photographier. Il en vient un chaque jour.'],
  },
  revoila: {
    alpes: ['Revoilà {x}', 'Vous ne vous êtes pas encore parlé. Le cœur au-dessus d’un casque, sur la carte, c’est là : touche son vélo, et l’histoire commence.'],
    canyon: ['{x} est toujours là', 'Même place, même ombre, et un siège libre à côté. Cherche le cœur sur la carte et touche son vélo : l’histoire commence.'],
    ile: ['{x} t’a fait signe', 'De loin, avec une palme. Cherche le cœur sur la carte et touche son vélo : l’histoire commence.'],
  },
  voyage: {
    alpes: ['Le minibus du club', 'Trois riders du parc veulent rouler ailleurs, et revenir raconter. Choisis leur destination et leur bagage dans Gestion, onglet Vie.'],
    canyon: ['Trois riders et un pick-up', 'Ils veulent voir si, ailleurs, la terre est aussi rouge. Choisis leur destination et leur bagage dans Gestion, onglet Vie.'],
    ile: ['Trois places sur le prochain bateau', 'Des riders du parc veulent rouler ailleurs, et rapporter des histoires. Choisis leur destination et leur bagage dans Gestion, onglet Vie.'],
  },
  capsule: {
    alpes: ['Une boîte vide, et une idée', 'L’équipe veut enterrer quelque chose, et le ressortir dans une saison. Choisis quoi dans Gestion, onglet Vie.'],
    canyon: ['Un trou, et rien à mettre dedans', 'L’équipe a creusé pour voir. Autant s’en servir : on y enterre un souvenir, on le ressort dans une saison. Choisis lequel dans Gestion, onglet Vie.'],
    ile: ['Un coffre sans pirate', 'Il est vide, il ferme bien, et l’équipe a une idée : y enterrer un souvenir pour une saison. Choisis lequel dans Gestion, onglet Vie.'],
  },
}
export function onceWords(id: keyof typeof ONCE, x = '', world: WorldId = WORLD_ID): { title: string; text: string } {
  const [title, text] = ONCE[id][world]
  return { title: title.replace('{x}', x), text: text.replace('{x}', x) }
}
