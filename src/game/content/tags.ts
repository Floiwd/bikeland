// Qui pose tout ça ? Une fois tous les objets trouvés, ils reviennent avec une étiquette. Douze étiquettes, puis le joueur fait partie du Bureau.
// Seulement les textes : surprises.ts tient le compte. Lu par l'album : aucun import de sim.
export const TAGS: { name: string; text: string }[] = [
  { name: 'Au dos, une étiquette', text: 'Il est revenu, et cette fois il y a une étiquette, attachée avec une ficelle : « Merci de l’avoir trouvé. N’en parlez pas à Maurice. »' },
  { name: 'La même écriture', text: 'Même ficelle, même écriture penchée : « Vous vous demandez qui. La bonne question, c’est : pourquoi ici ? »' },
  { name: 'Un tampon effacé', text: 'Un tampon, à moitié lisible : « Bureau des Obj… Pos… » La mairie ne connaît pas ce bureau. Elle a cherché dans tous ses bureaux.' },
  { name: 'Un numéro', text: '« Objet n° 4 112. » L’équipe a compté tout ce qui a été ramassé ici. On en est loin. Il y en a donc ailleurs.' },
  { name: 'Une règle', text: '« Article 1 : ne jamais poser un objet là où l’on s’arrête déjà. » On a regardé la piste. Personne ne s’arrêtait jamais à cet endroit.' },
  { name: 'Une miette', text: 'Entre l’étiquette et la ficelle, une miette de biscuit au beurre. Le Bureau travaille donc à l’heure du goûter.' },
  { name: 'Le deuxième article', text: '« Article 2 : plus les gens vont vite, plus l’objet doit être bête. » Il a fallu admettre que c’était très bien réfléchi.' },
  { name: 'Une rature', text: '« Le piano, c’était trop lourd. Ne jamais recommencer le piano. » En dessous, d’une autre main : « Si. »' },
  { name: 'Un remerciement', text: '« Hier, deux inconnus se sont arrêtés pour regarder. Ils ont ri. Ils sont repartis ensemble. Objet n° 4 117 : mission accomplie. »' },
  { name: 'Une liste de membres', text: 'Il y a onze noms, tous barrés, sauf le premier : « Josiane, fondatrice, 1962. » Josiane, celle du piano. Celle qui jouait très bien.' },
  { name: 'Une clé et un plan', text: 'La clé ouvre une remise, derrière le parking. À l’intérieur : quarante étagères, un samovar, et une chaise vide avec une étiquette. « Réservée. »' },
  { name: 'La chaise réservée', text: 'Josiane était là. Elle a quatre-vingt-dix ans et de la ficelle dans chaque poche. « Chaque fois, tu as pris le temps de regarder. Assieds-toi. Le Bureau, c’est toi aussi. » Sur la chaise, il y avait ton nom.' },
]
/** Ensuite, on repose l'objet soi-même : ce que cela a donné. */
export const PLACED = [
  'Tu l’as reposé un virage plus bas. Trois personnes se sont arrêtées. L’une d’elles avait besoin de s’asseoir depuis mardi.',
  'Reposé au pied d’un panneau. On a demandé au panneau ce que cela voulait dire. Le panneau a gagné en autorité.',
  'Tu l’as tourné de l’autre côté, c’est tout. Les habitués ont cru à un nouveau. Article 9 : la paresse est un art.',
  'Un enfant t’a vu le poser. Il a mis un doigt sur sa bouche, puis il est allé chercher sa mère pour qu’elle « découvre » l’objet.',
  'Josiane trouvait l’angle mauvais. Elle est revenue avec un mètre, un niveau et une amie. L’angle est maintenant parfait.',
  'Deux amis fâchés sont tombés dessus en même temps. Il a bien fallu en parler. Objet rangé, affaire classée.',
  'Personne ne s’est arrêté. Tu as attendu une heure, puis tu as contemplé l’objet sans aide. Cela compte, article 12.',
  'Maurice s’est arrêté. Il a regardé autour de lui, il a souri, et il n’en a parlé à personne. Il croit que tu ne sais pas.',
  'Une dame y a laissé un petit mot : « Merci, c’était une longue journée. » Tu l’as rangé dans la remise, sur la bonne étagère.',
  'On l’a retrouvé avec une écharpe. Le Bureau n’a jamais posé d’écharpe. Il y a donc quelqu’un d’autre.',
]
export const TAG_LAST_GEMS = 8
