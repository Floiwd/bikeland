import type { GameState } from '../state'
import { teamRider } from './team'

/** Le discours du sacre, un par coureur : les champions du circuit par leur nom, l'équipe du parc par son étoile. Tout nouveau coureur doit y être (testé). */
export const CROWNS: Record<string, string> = {
  'Noa Lambert': 'J’avais prévu ce moment à 17 h 12. Il est 17 h 13. Je suis très ému.',
  'Jules Ferrand': 'Tout ou rien, et c’est tout ! Où est l’abreuvoir ?',
  'Inès Caron': 'Je dédie ce titre au rocher du troisième virage. Il se reconnaîtra.',
  'Sam Okafor': 'Merci pour la coupe. L’anse, c’est moi. Pardon.',
  'Lou Garnier': 'Cette coupe a une bosse. Moi aussi. On est faits pour s’entendre.',
  'Matteo Bruni': 'Je voulais remercier mes freins. Ils ne m’ont pas dérangé de la saison.',
  'Ava Lindqvist': 'La coupe penche de deux degrés. Ne la touchez pas, je m’en occupe.',
  'Kenji Mori': 'J’ai préparé un discours à l’envers. Merci beaucoup, donc bonjour.',
  'Rafa Ortiz': 'On m’avait dit d’abandonner en mai. J’étais dans la montée, je n’ai pas entendu.',
  'Elsa Brun': 'Bernard, si tu m’écoutes : c’est notre titre. Bernard est un virage.',
  'Tom Ricard': 'Un roi du départ qui arrive premier. Ma mère demande une photo, comme preuve.',
  'Maya Petit': 'C’est à moi ? Pour de vrai ? Il y a mon nom ! Et il est bien écrit !',
  'Björn Halvorsen': 'Merci. Il a plu trois fois. Belle saison.',
  'Zélie Moreau': 'Le discours est en trois couplets. Asseyez-vous, je vous en prie.',
  'Dario Conti': 'Je salue le public, le jury, l’arbre du dernier saut, et sa famille.',
  'Naomi Clarke': 'Un tout petit peu d’avance, toute la saison. Je m’excuse auprès de chacun.',
  'Pablo Reyes': 'J’ai doublé tout le monde. J’en ai profité pour prendre des nouvelles.',
  'Solène Dubois': 'Le socle bougeait. J’ai resserré. Maintenant, on peut applaudir.',
  star1: 'Quatre centièmes d’avance au total. Enfin dans le bon sens.',
  star2: 'Je l’accroche dans le garage, à côté de l’ancienne. Elles parleront du bon vieux temps.',
  star3: 'JE SUIS CHAMPION ! Est-ce que ça compte pour le bac ?',
  star4: 'C’était prévu page quarante. J’ai quand même une page quarante et une.',
  star6: 'La coupe contient deux litres de compote. Le club a vérifié. Merci au club !',
  star8: 'C’est le plus beau jour de ma vie depuis mon anniversaire. Papa, réveille-toi !',
  star9: 'J’ai eu peur à chaque départ. Je partage donc ce titre avec elle.',
  star10: 'Elle n’entre pas dans mes sacoches. Gardez-la, cela me fera revenir.',
  star11: 'J’ai démonté la coupe pour voir. Elle est remontée. Il ne reste qu’une vis.',
  star12: 'Elle sonne en sol. C’est ma sœur qui la porte, et c’est elle qui pleure.',
  star13: 'Une coupe, à remettre en main propre. Destinataire : moi. Attendez, je relis l’étiquette.',
  star14: 'J’avais répété la chute, pas la victoire. Je vais donc tomber un peu, pour ne pas perdre la main.',
}
export const crownWords = (name: string): string | null => CROWNS[teamRider(name)?.id ?? name] ?? null

/** Avant de transmettre le parc : qui sera sacré, ou rien si aucune course n'a compté. */
export function crownAhead(s: GameState): { name: string; points: number } | null {
  const [first] = Object.entries(s.content.championship.points).filter((x) => Number.isFinite(x[1])).sort((a, b) => b[1] - a[1])
  return first ? { name: first[0], points: first[1] } : null
}
