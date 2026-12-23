// Le soir, quelqu'un reparle de ce que le joueur a fait de ses mains dans la journée.
import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { lastDescent } from './descent'
import { KEEPERS } from './keepers'
import { NOTE, playedNote, type PlayId } from './played'
import { SHAPERS } from './shapers'
import { STAFF } from './staff'

type Mood = 0 | 1 | 2 // à revoir, bien, parfait
/** Trois soirs différents par activité et par résultat. */
export const PLAYED: Record<PlayId | 'descente', Record<Mood, [string, string, string]>> = {
  descente: {
    0: ['J’ai rebouché l’endroit où tu es tombé. Il avait gardé la forme.', 'La piste te demande pardon. Enfin, c’est moi qui le dis, elle est timide.', 'On a retrouvé ta sonnette. Elle sonnait encore, très bas.'],
    1: ['Une petite hésitation, et j’en ai parlé toute la journée. Excuse-moi.', 'Ta ligne d’aujourd’hui, je l’ai gardée en tête. Presque toute.', 'Tu regardes loin, maintenant. Il reste à croire ce que tu vois.'],
    2: ['J’ai suivi ta trace ce soir, à pied. Pas un écart. J’ai refait le tour pour vérifier.', 'Ta descente d’aujourd’hui, je vais la montrer aux apprentis. Avec un bâton.', 'Ce soir, la piste a l’air fière. Moi aussi, mais ne le répète pas.'],
  },
  atelier: {
    0: ['J’ai repris tes trois vélos. L’un d’eux m’a remercié. Discrètement.', 'Demain, je t’apprends où se trouve la chaîne. C’est un bon début.', 'J’ai rangé la clé de dix en hauteur. Rien de personnel.'],
    1: ['Deux vélos sur trois repartis grâce à toi. Le troisième boude, ça lui passera.', 'Tu écoutes bien. Il te manque un peu de cambouis derrière l’oreille.', 'Pas mal, aujourd’hui. J’ai presque fait une pause.'],
    2: ['Trois pannes trouvées à l’oreille. J’ai rentré mon diplôme dans le tiroir.', 'Les vélos ont demandé si tu revenais demain. J’ai dit que je demanderais.', 'Tu m’as fait gagner une heure. Je l’ai passée à regarder un pédalier tourner. Merci.'],
  },
  snack: {
    0: ['Un client a reçu trois compotes. Il en a parlé à toute la région. En bien !', 'J’ai retrouvé une commande dans l’évier. Je ne pose pas de question.', 'Tu sers avec le cœur. On va travailler la mémoire.'],
    1: ['Deux tables ravies, une table curieuse. C’est un très bon service.', 'Tu n’as rien écrit et presque rien oublié. Ma mère t’aurait adopté.', 'Il manquait une sauce. On m’a dit que c’était mieux sans. Voilà.'],
    2: ['Pas une erreur à midi. J’ai vérifié les assiettes : vides. J’ai vérifié les clients : pleins.', 'On a laissé un mot pour toi sur une serviette : « Encore. »', 'J’ai pensé à t’embaucher. Puis je me suis rappelé que c’est toi qui embauches.'],
  },
  secours: {
    0: ['J’ai laissé le petit manuel sur ton bureau. Il y a des images.', 'Tout le monde va bien. J’étais juste derrière toi, tu sais.', 'On n’apprend pas sans se tromper. Mieux vaut ici, avec moi, qu’ailleurs et sans moi.'],
    1: ['Deux bons gestes aujourd’hui. J’ai dormi sept minutes, assise. Un luxe.', 'Tu ne trembles plus en ouvrant la trousse. Je l’ai remarqué.', 'Un blessé t’a appelé « docteur ». Je n’ai pas corrigé tout de suite.'],
    2: ['Trois bons gestes. Ce soir, je ferme la trousse sans la recompter.', 'La petite au pansement voulait te dire bonne nuit. Je transmets.', 'Avec toi au poste, je pourrais prendre un dimanche. Je ne saurais pas quoi en faire.'],
  },
  photo: {
    0: ['J’ai développé tes photos. Il y a un très beau pouce sur la deuxième.', 'Tu as photographié tout ce qu’il y avait autour. C’est un style, on m’a dit.', 'Le sujet te cherche encore. Demain, attends-le.'],
    1: ['Deux tirages partis en vitrine. Le troisième, je le garde pour rire.', 'Tu commences à voir les bords de l’image. C’est là que tout se joue.', 'Une dame a voulu acheter ta photo. J’ai dit que tu étais en voyage, ça fait monter le prix.'],
    2: ['Trois photos, trois bonnes. J’ai caché mon appareil, par prudence.', 'J’ai mis ton nom sous les tirages. En petit, mais bien droit.', 'Quelqu’un s’est arrêté devant ta photo sans rien dire. C’est le meilleur compliment.'],
  },
  lavage: {
    0: ['Tu as pris un nain pour un escarpin. Il l’a très bien vécu.', 'La boue t’a bien eu aujourd’hui. Elle s’en vante dans tout le bac.', 'J’ai essoré l’éponge. Elle m’a tout raconté.'],
    1: ['Deux objets reconnus. Le troisième, je l’ai mis au sec, il se remet.', 'Tu frottes au bon endroit. Pas toujours, mais au bon.', 'Il restait un peu d’eau dans ton seau. Turbo a pris un bain.'],
    2: ['Trois objets, trois noms. La boue n’a plus de secrets, la pauvre.', 'Avec un seul seau ! Moi, il m’en faut deux, et je triche.', 'J’ai rangé ton éponge à côté de la mienne. Voilà, c’est dit.'],
  },
  musee: {
    0: ['Tu as rangé 1903 après 1990. J’ai trouvé cela très moderne.', 'J’ai remis la frise dans l’ordre. Elle avait un peu le vertige.', 'Le passé est têtu. Toi aussi, je vous laisse vous entendre.'],
    1: ['Deux dates sur trois. J’ai gardé la troisième pour demain, elle ne vieillira pas.', 'Une visiteuse t’a pris pour le guide. Je n’ai rien dit, j’écoutais.', 'Tu as hésité devant une date. C’est ainsi que l’on devient historien.'],
    2: ['Trois dates, trois bonnes. J’ai rangé mon encyclopédie, elle était vexée.', 'J’ai voulu te piéger. Je n’avais plus de siècle en réserve.', 'Le grand-bi a grincé à ton départ. Chez lui, c’est un compliment.'],
  },
  pumptrack: {
    0: ['Aujourd’hui, on a surtout pompé de travers. Les bosses n’ont rien dit.', 'Un élève a mis pied à terre onze fois. On a tout compté, c’est déjà du rythme.', 'J’ai balayé vos traces. Elles n’étaient pas d’accord entre elles.'],
    1: ['Deux beaux tours. Au troisième, quelqu’un a pensé à son goûter.', 'On t’a entendu crier jusqu’au portail. Au bon moment, presque toujours.', 'Il manque un creux ou deux. Je les ai balayés, ils t’attendent.'],
    2: ['Trois tours, zéro coup de pédale. J’ai rangé mon balai sans faire de bruit.', 'L’élève du jour est rentré à la maison en pompant. Sur le trottoir.', 'Tu bats mieux la mesure que ma montre. Je l’ai rangée dans un tiroir.'],
  },
}
const SPEAKER = {
  atelier: { who: STAFF.atelier!.name, img: 'gerants/atelier' },
  snack: { who: STAFF.snack!.name, img: 'gerants/snack' },
  secours: { who: KEEPERS.secours!.name, img: 'gerants/secours' },
  photo: { who: STAFF.photo!.name, img: 'gerants/photo' },
  lavage: { who: STAFF.lavage!.name, img: 'gerants/lavage' },
  musee: { who: STAFF.musee!.name, img: 'gerants/musee' },
  pumptrack: { who: KEEPERS.pumptrack!.name, img: 'gerants/pumptrack' },
  descente: { who: SHAPERS[WORLD_ID].name, img: 'shapers/' + WORLD_ID },
}
/** Un soir sur deux au plus, et chacun son tour parmi ce qui a été joué. */
export function playedWord(s: GameState): { who: string; img: string; text: string } | null {
  const n = Math.max(0, Math.floor(s.totalDays))
  if (n % 2) return null
  const all: { id: PlayId | 'descente'; mood: Mood }[] = []
  const run = lastDescent(s)
  if (run) all.push({ id: 'descente', mood: (2 - run.medal) as Mood })
  for (const id of Object.keys(NOTE) as PlayId[]) {
    const good = playedNote(s, id)
    if (good !== null) all.push({ id, mood: good === 3 ? 2 : good === 2 ? 1 : 0 })
  }
  if (!all.length) return null
  const rank = n / 2, { id, mood } = all[rank % all.length]
  return { ...SPEAKER[id], text: PLAYED[id][mood][Math.floor(rank / all.length) % 3] }
}
