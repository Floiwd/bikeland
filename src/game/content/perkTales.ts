// Les avantages permanents et les talents : ce que cela change dans la vie du parc, avant l'achat, après, et tout au bout.
import type { PerkId, TalentId } from '../progress'

type Tale = [string, string, string]
export const PERK_TALES: Record<PerkId, Tale> = {
  horsligne: ['La nuit, le parc attend. Il paraît qu’il s’ennuie.', 'Trois personnes, une lampe, un jeu de cartes. Tout roule jusqu’au matin.', 'L’équipe de nuit a son hymne. On l’entend parfois, très bas, vers quatre heures.'],
  sponsor: ['Tes maillots sont unis. C’est élégant, et cela ne rapporte rien.', 'Une marque de fromage sur l’épaule gauche. Elle est très fière.', 'Il ne reste plus un centimètre de tissu. On reconnaît quand même tes couleurs.'],
  campagne: ['Les affiches se décollent au bout de deux jours. C’est la pluie, ou la colle.', 'Nouvelle colle, nouveaux murs. Les affiches vieillissent bien.', 'Au village, on règle les rendez-vous d’après tes affiches.'],
  groupes: ['Un seul téléphone, posé sur un seul annuaire.', 'Deux téléphones. Ils sonnent en même temps, exprès.', 'Le carnet de réservations a son propre fauteuil.'],
}
export const TALENT_TALES: Record<TalentId, Tale> = {
  partenaires: ['Ils te suivraient, si tu leur donnais des nouvelles.', 'Ils arrivent avant toi sur chaque nouvelle montagne, avec des croissants.', 'Ils ont demandé ta prochaine adresse avant que tu la connaisses.'],
  renom: ['Pour l’instant, on te demande encore comment s’écrit ton nom.', 'On t’a cité dans un train. Le contrôleur a hoché la tête.', 'Une montagne voisine a envoyé une lettre de motivation.'],
  fonds: ['Le premier jour, on compte les pièces. Deux fois.', 'Une enveloppe t’attend dans la première caisse. Ton écriture est dessus.', 'Le banquier te vouvoie, et il apporte lui-même la plante verte.'],
  equipe: ['On se dit au revoir sur le parking, avec les yeux qui piquent.', 'Maurice a fait sa valise en silence. Elle était prête depuis mardi.', 'Personne ne reste derrière. Même l’escargot a sa boîte.'],
  traces: ['Chaque départ efface tes lignes. La terre oublie vite.', 'Les plans voyagent dans un tube, contre ta poitrine.', 'Les plans voyagent dans un tube, contre ta poitrine.'],
  chantiers: ['Un quart du temps, on cherche le mètre.', 'Le mètre est accroché à un clou. Tout le monde respecte le clou.', 'L’équipe finit parfois avant d’avoir commencé. On ne pose pas de question.'],
  nuit: ['Loin des yeux, le parc fait ce qu’il peut.', 'Tu as laissé une liste. Elle est suivie, et un peu améliorée.', 'Le parc t’envoie des nouvelles. Elles sont toujours bonnes, c’en est presque vexant.'],
  formation: ['On parle un peu de toi. Surtout Papi Roger.', 'Une dame l’a dit à sa sœur, qui l’a dit à un club entier.', 'La rumeur fait le tour de la vallée en onze minutes. Elle revient plus belle.'],
  entretien: ['Ta terre est bonne, mais elle est susceptible.', 'Un peu d’argile, un peu d’eau, beaucoup de râteau. Elle tient.', 'On a retrouvé la trace d’un pneu de la saison passée. Bien nette.'],
  mecene: ['Quelqu’un admire ton travail, de loin, et n’ose pas le dire.', 'Une gemme sur le bureau, un mot : « Continuez. »', 'Le mécène signe maintenant d’une initiale. Les paris sont ouverts.'],
}
/** Avant l'achat, en cours, ou au niveau maximum. */
export const tale = (t: Tale, lvl: number, max: number) => t[lvl <= 0 ? 0 : lvl >= max ? 2 : 1]
