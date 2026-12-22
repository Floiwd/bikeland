// La revanche : un champion déjà battu revient avec un meilleur temps. Tout nouveau coureur de RIVALS doit y être (testé).
/** `dare` : il revient ; `beaten` : battu encore ; `wins` : il tient sa revanche. */
export interface Again { dare: string; beaten: string; wins: string }
export const REMATCH: Record<string, Again> = {
  noa: { dare: 'J’ai refait exactement le même temps. En un peu mieux. Ne le dis pas.', beaten: 'Deux fois. C’est régulier, au moins. Je respecte.', wins: 'La moyenne est rétablie. Je dormirai huit heures, comme d’habitude.' },
  jules: { dare: 'Cette fois, j’ai évité l’abreuvoir. Imagine tout ce temps gagné !', beaten: 'J’aurais dû garder l’abreuvoir. Il me portait chance.', wins: 'Gagné et sec ! Personne ne me reconnaît, mais gagné !' },
  ines: { dare: 'Les cailloux et moi, on a répété. Ils connaissent leur texte.', beaten: 'Ils ont oublié leur texte. Un caillou, ça a le trac aussi.', wins: 'Un à un. Le gros caillou du milieu a voté pour moi.' },
  sam: { dare: 'J’ai poussé moins fort, donc plus vite. On m’a expliqué ça hier.', beaten: 'Encore toi ! Je te porte jusqu’en haut ? C’est de bon cœur.', wins: 'J’ai gagné sans rien casser. Presque rien. La sonnette, c’est moi.' },
  lou: { dare: 'Aucune chute ! Je ne sais pas quoi faire de mes coudes.', beaten: 'Je le savais : sans tomber, je perds mes repères.', wins: 'Debout du début à la fin. Ma famille ne me croit pas.' },
  matteo: { dare: 'J’ai démonté mes freins. Comme ça, plus de tentation.', beaten: 'Battu sans freins. Ma mère demande ton numéro.', wins: 'Tu vois ? Sans freins, on ne s’arrête pas de gagner. Ni de rouler.' },
  ava: { dare: 'La feuille n’y est plus. J’ai repris mes mesures.', beaten: 'J’ai tout mesuré, sauf toi. C’est une erreur de méthode.', wins: 'Deux millimètres. Pour moi, c’est une avance confortable.' },
  kenji: { dare: 'J’ai fait toute la descente à l’endroit. C’était très étrange.', beaten: 'À l’endroit, je ne sais pas perdre. Laisse-moi me retourner.', wins: 'J’ai gagné à l’endroit. Je ne le referai pas, c’est trop facile à comprendre.' },
  rafa: { dare: 'Tu te souviens de moi ? Je suis toujours là. Voilà mon plan.', beaten: 'Très bien. Je reviens. Je ne suis d’ailleurs pas vraiment parti.', wins: 'La première fois, j’apprends. La deuxième, je m’installe.' },
  elsa: { dare: 'J’ai corrigé la faute du troisième virage. À toi la dictée.', beaten: 'Sans faute. Je te rends ta copie, et je garde le stylo.', wins: 'Il te manque une virgule, à la sortie du virage. Bernard l’a vue aussi.' },
  tom: { dare: 'J’ai travaillé le reste. Il paraît que ça compte.', beaten: 'J’ai mené pendant six secondes. C’est le double de la dernière fois.', wins: 'J’ai gagné au départ, et cette fois personne ne me l’a repris.' },
  maya: { dare: 'C’est ma première revanche ! On serre la main avant ou après ?', beaten: 'Perdu deux fois contre toi ! Je collectionne. Une photo ?', wins: 'J’ai gagné une revanche ! Il faut que je m’assoie, je suis très célèbre.' },
  bjorn: { dare: 'Refait. Mieux.', beaten: 'Hm. Bien. Encore.', wins: 'Voilà.' },
  zelie: { dare: 'J’ai changé de tonalité. Cette descente se roule en mineur.', beaten: 'Tu as pris le contre-chant. Je n’avais rien vu venir, c’était joli.', wins: 'Juste du premier au dernier virage. Tu as applaudi au bon moment.' },
  dario: { dare: 'Cette fois, j’ai salué une seule fois. Un sacrifice immense.', beaten: 'La prochaine fois, je salue six fois. Quitte à perdre, qu’on me voie.', wins: 'Une révérence, un record. Garde le chrono, je garde les fleurs.' },
  naomi: { dare: 'Je t’ai laissé la largeur d’un pneu. Aujourd’hui, c’est un pneu de route.', beaten: 'Tu es passé dans la largeur d’un pneu de route. Je suis presque fière.', wins: 'De très peu, encore. On finira par croire que je le fais exprès.' },
  pablo: { dare: 'Je suis parti à l’heure. Je n’ai trouvé personne à qui dire bonjour.', beaten: 'Tu me doubles, je te salue. Finalement, c’est comme ça que je préfère.', wins: 'Premier ! C’est désert, ici. Tu restes un peu ?' },
  solene: { dare: 'J’ai réparé ton troisième virage en passant. Il grinçait.', beaten: 'Battue par un vélo que j’ai réparé moi-même. C’est du travail soigné.', wins: 'Je gagne, et il me reste une vis. Elle vient de chez toi, je crois.' },
}
