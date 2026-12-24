// L'accueil des stars : le jour de sa visite, deux petites attentions à choisir. Tout se devine en l'écoutant.
import { WORLD_ID } from '../data'
import type { GameState } from '../state'
import { starDef } from '../events'
import { addJournal, count } from './state'
import { scenesHere } from './hostingHere'

export const HOST_GEMS = 2 // par attention réussie
export const HOST_TURNS = 2 // attentions par visite
/** `ask` : la situation ; `picks` : la bonne idée d'abord, l'écran les mélange ; `yes` et `no` : ce que répond la star. */
export interface Scene { ask: string; picks: [string, string, string]; yes: string; no: string }
export interface Hosting { friend: string; scenes: [Scene, Scene, Scene, Scene] }
export const HOSTING: Record<string, Hosting> = {
  star1: { friend: 'Léa t’a laissé un gant, le gauche. Elle dit qu’elle reviendra chercher sa main.', scenes: [
    { ask: 'Léa regarde sa montre, puis la pente, puis sa montre.', picks: ['Lui prêter un chronomètre', 'Lui proposer une sieste', 'Lui montrer la boutique'], yes: 'Au centième ? Tu me connais déjà trop bien.', no: 'C’est gentil. J’ai perdu huit secondes à dire non.' },
    { ask: 'Avant de rouler, elle veut voir les virages de près.', picks: ['Marcher la piste avec elle', 'Lui résumer la piste', 'Lui dire de foncer et de voir ensuite'], yes: 'À pied, on voit tout. Même le caillou qui ment.', no: 'Je ne crois que mes yeux. Et encore, je les vérifie.' },
    { ask: 'Elle a battu son temps de quatre centièmes.', picks: ['Lui donner la feuille de temps', 'Lui dire que c’est très peu', 'Lui offrir un ballon'], yes: 'Quatre centièmes ! Je vais l’encadrer.', no: 'Quatre centièmes, c’est immense. Je t’expliquerai. Longtemps.' },
    { ask: 'Elle repart. Elle tend une main, avec son gant.', picks: ['Serrer le gant', 'Lui demander d’enlever le gant', 'Lui faire une bise surprise'], yes: 'Tu as compris. Chez moi, le gant, c’est de l’affection.', no: 'Le gant reste. C’est lui qui décide.' },
  ] },
  star2: { friend: 'Gus a accroché sa plus vieille affiche dans le local. De travers. N’y touche pas.', scenes: [
    { ask: 'Gus arrive en se tenant le genou. Il ne se plaint pas, il commente.', picks: ['Approcher une chaise, sans un mot', 'Lui demander des nouvelles de son genou', 'Lui proposer la course du matin'], yes: 'Une chaise. Comme ça. Par hasard. T’es quelqu’un de bien.', no: 'Mon genou a tout entendu. Il boude.' },
    { ask: 'Son vélo a trente ans et grince à chaque tour de roue.', picks: ['Lui prêter la burette d’huile', 'Lui louer un vélo neuf', 'Lui indiquer la casse la plus proche'], yes: 'De l’huile. Voilà. On ne remplace pas la famille, on la graisse.', no: 'Chut ! Il est vieux, il n’est pas sourd.' },
    { ask: 'Un jeune rider lui demande qui il est.', picks: ['Montrer la vieille affiche', 'Répondre « un client »', 'Changer de sujet'], yes: 'J’avais des cheveux, hein ? Regarde-moi ces cheveux.', no: 'Pas grave, petit. Moi aussi, certains matins, je me demande.' },
    { ask: 'La journée finit. Il traîne près du comptoir.', picks: ['Lui servir un café bien noir', 'Lui offrir un jus de céleri', 'Lui faire remplir un questionnaire'], yes: 'Noir, brûlant, dans une tasse ébréchée. Je reste cinq minutes. Ou deux heures.', no: 'De mon temps, on finissait la journée avec un café. De ton temps aussi, normalement.' },
  ] },
  star3: { friend: 'Théo t’a dédicacé son cahier de maths. Il en aura besoin lundi. Il ne le sait pas encore.', scenes: [
    { ask: 'Théo veut essayer un tour qui n’existe que dans sa tête.', picks: ['Installer le matelas d’abord', 'Lui dire de tenter sur la terre', 'Lui interdire de sauter'], yes: 'Un matelas ! Trop bien ! Je peux rater vingt fois !', no: 'Hmm. Même moi, je sens que ce n’est pas l’idée du siècle.' },
    { ask: 'Il vient de réussir. Il se retourne : tu as vu ?', picks: ['Lui demander de le refaire', 'Lui dire que tu regardais ailleurs', 'Lui parler de ses devoirs'], yes: 'OUI ! Attends ! Regarde bien ! Tu regardes ?', no: 'Ah. Bon. Je le refais quand même, au cas où.' },
    { ask: 'Seize heures. Son ventre fait plus de bruit que ses roues.', picks: ['Lui préparer un quatrième goûter', 'Lui proposer un grand café bien serré', 'Lui dire d’attendre le dîner'], yes: 'Quatre goûters, record battu ! Tu peux l’écrire quelque part ?', no: 'Le dîner, c’est dans trois heures. J’aurai vieilli.' },
    { ask: 'Sa mère appelle. Il te tend le téléphone, très pâle.', picks: ['Dire qu’il porte son casque', 'Raconter le saut en détail', 'Imiter la voix de Théo'], yes: 'Tu m’as sauvé la vie. Et mon week-end. Surtout mon week-end.', no: 'Elle arrive. Elle a dit « j’arrive » avec la voix calme.' },
  ] },
  star4: { friend: 'Claire t’a recopié la page quatre de son carnet. En plus grand, pour toi.', scenes: [
    { ask: 'Claire cherche où s’installer pour observer les riders toute la matinée.', picks: ['Un banc face au virage', 'Une table au fond du snack', 'Le premier rang du parking'], yes: 'On voit l’entrée, la corde et la sortie. C’est mieux qu’un théâtre.', no: 'D’ici, je vois très bien des voitures. Elles freinent juste.' },
    { ask: 'Son crayon vient de casser. Elle regarde la mine comme un drame.', picks: ['Lui tendre un taille-crayon', 'Lui conseiller de tout retenir par cœur', 'Lui prêter un gros feutre'], yes: 'Un taille-crayon. Tu es une personne organisée. J’en connais trois.', no: 'J’écris petit. Très petit. Ça ne va pas aller.' },
    { ask: 'Elle te montre une courbe : onze coups de frein dans le même virage.', picks: ['Demander où ils regardent', 'Conseiller des freins neufs', 'Répondre que onze est un beau chiffre'], yes: 'Exactement la bonne question. Ils regardent l’obstacle, bien sûr.', no: 'Onze est surtout un beau problème. On va le régler.' },
    { ask: 'Elle veut remercier l’équipe avant de partir.', picks: ['Réunir l’équipe autour du carnet', 'Lui conseiller d’envoyer un courrier', 'La pousser vers la sortie'], yes: 'Une question chacun, et je réponds à toutes. J’ai prévu un quart d’heure. Précisément.', no: 'Dommage. J’avais préparé trois schémas.' },
  ] },
  star5: { friend: 'Malik t’a mis au générique de son film, juste après le papillon.', scenes: [
    { ask: 'Malik cherche la meilleure lumière de la journée.', picks: ['Lui garder la piste en fin d’après-midi', 'Allumer pour lui tous les néons du local', 'Lui proposer midi pile'], yes: 'La lumière rasante, la poussière, le silence. Tu viens de faire la moitié du film.', no: 'À cette lumière-là, tout le monde a l’air d’attendre le dentiste.' },
    { ask: 'Il te demande de passer derrière lui « avec l’air de rien ».', picks: ['Marcher en regardant le paysage', 'Faire de grands coucous à la caméra', 'Réciter les tarifs'], yes: 'Parfait. On jurerait que tu travailles.', no: 'C’était très… présent. On la refait. Sans les mains.' },
    { ask: 'La batterie du drone est vide, en plein tournage.', picks: ['Lui trouver une prise', 'Lancer le drone à la main', 'Lui raconter la scène'], yes: 'Une prise ! Le vrai trésor du coin.', no: 'On va appeler ça un plan court. Très court. Vertical, aussi.' },
    { ask: 'Il construit aussi des pistes, et il a un avis sur les tiennes.', picks: ['Prendre une pelle et l’écouter', 'Lui dire que tout est parfait', 'Couper le micro'], yes: 'Tu m’écoutes avec une pelle à la main. C’est la plus belle image du jour.', no: 'D’accord, d’accord. Je le mettrai dans les commentaires.' },
  ] },
  star6: { friend: 'Yuna t’a inscrit sur la liste du club. Tu apportes les barres de céréales la prochaine fois.', scenes: [
    { ask: 'Yuna cherche une montée qui fait taire les bavards.', picks: ['Lui montrer le chemin le plus raide', 'Lui réserver la navette', 'Lui indiquer la descente'], yes: 'Oh, elle est affreuse. Elle est parfaite. Les vingt vont adorer.', no: 'Moi, je monte à la pédale. Exprès ! Personne ne me croit.' },
    { ask: 'Une débutante hésite tout en haut de la piste verte.', picks: ['Proposer à Yuna de rouler devant', 'Crier « vas-y » très fort depuis le bas', 'Ouvrir la piste d’à côté'], yes: 'Viens, tu suis ma roue. On dit bonjour à chaque virage.', no: 'Attends, je remonte la chercher. On ne laisse personne en haut.' },
    { ask: 'Elle distribue ses barres de céréales. Il n’en reste qu’une.', picks: ['La couper en deux avec elle', 'La prendre très vite', 'La mettre sous verre, dans la vitrine'], yes: 'Moitié-moitié ! Tu es du club. C’est officiel.', no: 'Oh. Bon. Je mangerai le paquet, il sent encore bon.' },
    { ask: 'Le club viendra dimanche. Ils seront vingt, et ils auront faim.', picks: ['Prévoir une grande table', 'Prévoir vingt petites tables', 'Prévoir de fermer dimanche'], yes: 'Une seule table ! C’est là que se font les vraies courses : celle du dernier morceau.', no: 'Ils vont tout rapprocher en dix secondes. Je les connais.' },
  ] },
  star7: { friend: 'Marguerite a corrigé ton panneau d’accueil au stylo rouge. Tu as quinze sur vingt.', scenes: [
    { ask: 'Marguerite veut rendre ses genouillères dans l’état où elle les a trouvées.', picks: ['Lui proposer la piste verte', 'Lui proposer la plus raide', 'Lui louer un deuxième casque'], yes: 'La verte. Très bien. On apprend à lire avant d’écrire des romans.', no: 'Jeune personne, relisez l’énoncé.' },
    { ask: 'Elle freine beaucoup. Derrière elle, la file s’allonge.', picks: ['Lui montrer où s’arrêter pour admirer', 'Lui demander d’accélérer un petit peu', 'Klaxonner gentiment'], yes: 'Un arrêt avec vue ! Et les pressés passent. Tout le monde a une bonne note.', no: 'Je regarde le paysage. Il est au programme.' },
    { ask: 'Elle a trouvé une faute sur le menu du snack.', picks: ['Lui donner la craie', 'Dire que c’est fait exprès', 'Effacer tout le menu'], yes: '« Frites » n’a qu’un t. Voilà. On se sent mieux, non ?', no: 'Exprès ! On me l’a faite pendant quarante ans, celle-là.' },
    { ask: 'Ses petits-enfants la croient au jardin. Elle a de la terre partout.', picks: ['Lui offrir un petit pot de fleurs', 'Lui offrir une photo d’elle à vélo', 'Lui offrir un klaxon'], yes: 'Un alibi en pot ! Vous auriez fait un élève redoutable.', no: 'Et je l’explique comment, à la maison ? Enfin. Je dirai que je l’ai gagné à la tombola.' },
  ] },
  star8: { friend: 'Capucine t’a donné sa dent. Elle dit que tu peux la montrer aux visiteurs, pour deux euros.', scenes: [
    { ask: 'Capucine te défie : le premier à la barrière a gagné.', picks: ['Courir pour de vrai', 'La laisser gagner, ça se voit', 'Refuser, tu travailles'], yes: 'Tu as couru en vrai ! J’ai gagné en vrai ! C’est le plus beau jour !', no: 'Tu n’as même pas essayé. Ça compte pour zéro. Et j’ai gagné.' },
    { ask: 'Sur le circuit à bosses, un grand donne des coups de pédale.', picks: ['Lui demander de montrer sans pédaler', 'Applaudir le grand', 'Conseiller à Capucine de pédaler aussi'], yes: 'Regarde bien : que les bras ! Et hop ! Et hop ! Il fait moins le malin.', no: 'Pédaler, c’est TRICHER. Je l’ai déjà dit à tout le monde. Deux fois.' },
    { ask: 'Son père se repose sur un banc depuis deux heures.', picks: ['Lui apporter un verre d’eau', 'L’inscrire à la course', 'Le chronométrer'], yes: 'Il a dit merci. Il a dit aussi : « Elle est encore en forme ? » Oui !', no: 'Papa a fait non avec un seul doigt. Il économise.' },
    { ask: 'Elle dit qu’elle aura un parc plus grand que le tien.', picks: ['Lui demander de dessiner le plan', 'Lui dire que c’est très difficile', 'Lui vendre le tien'], yes: 'Là, c’est la bosse géante. Là, c’est la glace gratuite. Et là, c’est ton bureau à toi.', no: 'Je suis sérieuse. J’ai déjà le nom. Je ne te le dis plus.' },
  ] },
  star9: { friend: 'Samuel a laissé sa vieille trousse de secours au local, avec un mot : « En espérant qu’elle s’ennuie. »', scenes: [
    { ask: 'En arrivant, Samuel cherche quelque chose des yeux.', picks: ['Lui montrer où sont les secours', 'Lui montrer la boutique', 'Lui montrer le podium et les coupes'], yes: 'Merci. Maintenant que je sais, je peux l’oublier.', no: 'Joli. Et les secours ? Vieille habitude, je dors mieux quand je sais.' },
    { ask: 'Un chemin étroit et bosselé mène au départ.', picks: ['Le faire élargir et aplanir', 'Proposer de le porter', 'Lui dire que ça passe'], yes: 'Large et plat. Tu viens d’inviter beaucoup de monde sans le savoir.', no: 'Moi, ça passe. Je pense à ceux qui ont fait demi-tour sans te le dire.' },
    { ask: 'Trois jeunes le regardent. L’un d’eux ose : « Ça fait quoi ? »', picks: ['Le laisser répondre', 'Gronder le jeune', 'Répondre à sa place'], yes: 'Bonne question. Assieds-toi. Alors, d’abord, un seul pied qui a froid…', no: 'Laisse, il a raison de demander. On ne parle pas assez de chaussettes.' },
    { ask: 'Avant le départ, il avoue qu’il a toujours peur.', picks: ['Vérifier les casques ensemble', 'Lui dire qu’il n’y a aucun risque', 'Lui dire de penser à autre chose'], yes: 'Voilà. La peur vérifie, et nous, on roule.', no: 'Je l’écoute, au contraire. Elle m’a évité beaucoup de plâtre.' },
  ] },
  star10: { friend: 'Solveig t’a confié son caillou d’Islande. Il aime la fenêtre du bureau.', scenes: [
    { ask: 'Solveig pose son sac de vingt-deux kilos. Le sol fait un bruit.', picks: ['Lui garder le sac au sec', 'Lui demander de le vider', 'Le peser devant tout le monde'], yes: 'Au sec, sous clé, avec vue. Il n’a jamais été si bien logé.', no: 'Tout sert ! Même la petite cuillère. Surtout la petite cuillère.' },
    { ask: 'Ce soir, elle ne sait pas encore où dormir.', picks: ['Lui montrer un coin plat pour sa tente', 'Lui donner la liste complète des hôtels', 'Lui conseiller de rouler de nuit'], yes: 'Plat, abrité, avec un robinet. J’ai connu des palais moins bien.', no: 'C’est gentil. Moi, il me faut des étoiles, mais pas celles des hôtels.' },
    { ask: 'Elle déplie sa carte. Il y a un trou à l’endroit exact de ton parc.', picks: ['Dessiner le parc dans le trou', 'Lui en vendre une neuve', 'Lui dire de suivre la route'], yes: 'Te voilà sur la carte. Au sens propre. À la main, c’est encore mieux.', no: 'Oh non, je garde celle-ci. On a traversé trop de pluies ensemble.' },
    { ask: 'Elle devait repartir ce matin. Il est dix-sept heures.', picks: ['Lui mettre une assiette de plus', 'Lui rappeler l’heure', 'Lui ouvrir le portail'], yes: 'Bon. Je pars demain matin. Je dis ça depuis Lisbonne.', no: 'Oui, oui. J’y vais. Le caillou n’est pas pressé, lui.' },
  ] },
  star11: { friend: 'Nour a réglé toutes tes pendules. Le parc a gagné deux minutes par jour.', scenes: [
    { ask: 'Nour fixe la pendule de l’accueil sans cligner des yeux.', picks: ['La laisser régler la pendule', 'Lui dire que deux minutes, ce n’est rien', 'Cacher la pendule'], yes: 'Deux minutes de retard depuis mars. C’est fini. Respire.', no: 'Je l’entends quand même. Elle se trompe à voix haute.' },
    { ask: 'Elle tient en équilibre sur une poutre. Elle ne bouge plus du tout.', picks: ['Continuer à parler normalement', 'Retenir son souffle', 'Lui crier « attention »'], yes: 'Et donc, ce fournisseur ? Continue. J’ai encore six minutes.', no: 'Ne t’inquiète pas pour moi. C’est toi qui as l’air de tomber.' },
    { ask: 'Une vis dépasse d’un panneau. Elle l’a vue. Tu l’as vue la voir.', picks: ['Lui tendre le petit tournevis', 'Se mettre devant la vis', 'Donner un coup de marteau'], yes: 'Le petit. Pas le moyen, le petit. Nous allons bien nous entendre.', no: 'Je la vois à travers toi.' },
    { ask: 'On lui propose la piste la plus rapide.', picks: ['Lui montrer plutôt les gros rochers', 'Insister pour la vitesse', 'Lui prêter un vélo électrique, plus rapide'], yes: 'Trois rochers, un vide, aucun élan. Quel bel après-midi.', no: 'Aller vite, c’est rater les détails. J’en ai compté neuf, d’ici.' },
  ] },
  star12: { friend: 'Iñaki a enregistré le bruit de ton parc. Il l’écoute le soir, avec sa sœur.', scenes: [
    { ask: 'Iñaki voudrait connaître la piste avant de rouler.', picks: ['La décrire à voix haute, virage après virage', 'Lui donner le plan imprimé', 'Lui montrer du doigt'], yes: 'Gauche longue, bosse, droite serrée. Continue, je la vois très bien.', no: 'Ma sœur rit. Elle me dit ce que tu viens de faire. Je ris aussi.' },
    { ask: 'Il tend l’oreille : un vélo passe, avec un petit bruit sec.', picks: ['Demander ce qu’il entend', 'Monter la musique', 'Dire que tout va bien'], yes: 'La chaîne a soif. Et le rider a une pièce dans la poche gauche.', no: 'Dommage, j’allais te dire quelque chose sur cette chaîne.' },
    { ask: 'Sa sœur le guide à la voix. Au départ, il y a beaucoup de bruit.', picks: ['Demander un peu de silence', 'Lui prêter un sifflet', 'Commenter au micro'], yes: 'Là, j’entends sa voix, le vent et le sol. J’ai tout ce qu’il me faut.', no: 'Trop de voix ! J’ai failli tourner à cause d’un marchand de gaufres.' },
    { ask: 'En haut, il te demande comment est la vue.', picks: ['Prendre le temps de la raconter', 'Répondre « très belle »', 'Changer de sujet, par gêne'], yes: 'Tu parles bien des ombres. Ma sœur, elle, oublie toujours les ombres.', no: 'C’est court ! Demande-moi, je te la raconte, moi.' },
  ] },
  star13: { friend: 'Fatou a ajouté ton parc à sa tournée. Rien à livrer : elle a écrit « pause » sur le bon.', scenes: [
    { ask: 'Fatou arrive en trombe, un paquet sous le bras. Elle cherche quelqu’un dans la foule.', picks: ['Faire une annonce au micro', 'Lui dire de repasser demain', 'Poser le paquet aux objets trouvés'], yes: 'Trouvé en quarante secondes ! Si tu cherches du travail, le dépôt recrute.', no: 'Demain ? Ce mot n’existe pas dans mon métier.' },
    { ask: 'Elle garde son gros sac sur le dos, même devant la piste.', picks: ['Lui offrir un casier fermé à clé', 'Lui dire que le sac est moche', 'Porter le sac sans demander'], yes: 'Une clé ! Mon dos te remercie, il avait oublié la position debout.', no: 'Pas touche au sac. Il y a la confiance de douze personnes dedans.' },
    { ask: 'Elle regarde le plan du parc et fronce les sourcils.', picks: ['Lui demander ce qu’elle changerait', 'Retourner le plan', 'Lui en vendre un plus grand'], yes: 'Ici, une flèche. Là, un détour qui ne sert à rien. De rien, c’est gratuit.', no: 'Le problème n’est pas la taille. Le problème, c’est la flèche.' },
    { ask: 'Quatorze heures. Elle n’a rien mangé et regarde sa montre.', picks: ['Lui apporter un repas, là où elle est', 'Lui conseiller de manger plus tôt', 'Lui réciter la carte du jour'], yes: 'On m’a livrée ? Moi ? Attends, je m’assois. C’est la première fois.', no: 'Tu as raison. Je note le conseil, et je le livrerai à mon estomac.' },
  ] },
  star14: { friend: 'Wassim t’a donné sa première balle de jonglage. Elle est cabossée, elle est tombée dix mille fois.', scenes: [
    { ask: 'Wassim tombe devant l’accueil, se relève et attend.', picks: ['Applaudir', 'Appeler le secours', 'Faire semblant de n’avoir rien vu'], yes: 'Merci ! Une chute sans public, ce n’est qu’une chute.', no: 'C’était le numéro d’ouverture. On le refera, avec un tambour.' },
    { ask: 'Un enfant pleure : il est tombé et n’ose plus remonter.', picks: ['Demander à Wassim de tomber avec lui', 'Dire à l’enfant que ce n’est rien', 'Ranger le petit vélo jusqu’à demain'], yes: 'À trois, on tombe ensemble. Un, deux… Tu vois ? Il rit déjà.', no: 'Ce n’est pas rien, une chute. C’est même la moitié du métier.' },
    { ask: 'Il cherche un endroit pour répéter, loin des vélos.', picks: ['Lui prêter un coin d’ombre, avec des tapis', 'Lui proposer le toit de la caisse', 'Lui montrer le milieu de la piste'], yes: 'De l’ombre, des tapis, du calme. C’est mieux que l’Olympia.', no: 'Même moi, je trouve ça imprudent. Et j’ai dormi sur un fil.' },
    { ask: 'Avant de partir, il pose son vieux monocycle devant toi.', picks: ['Essayer, et tomber de bon cœur', 'Demander où est l’autre roue', 'Le mettre à la benne'], yes: 'Deux secondes ! Moi, le premier jour, j’en ai tenu une.', no: 'Il a tout entendu. Je vais devoir lui parler ce soir.' },
  ] },
}

const K = 'accueil:'
const num = (s: GameState, k: string) => { const v = s.content.counters[K + k]; return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0 }
const put = (s: GameState, k: string, v: number) => { s.content.counters[K + k] = v }
/** Le parc a-t-il déjà réussi un accueil complet avec cette star ? */
export const isFriend = (s: GameState, id: string) => num(s, 'ami:' + id) > 0
export const friends = (s: GameState) => Object.keys(HOSTING).filter((id) => isFriend(s, id)).length

export interface Hosted { id: string; turn: number; good: number; scene: Scene | null; order: number[]; friend: boolean }
/** L'accueil du jour, ou rien s'il n'y a pas de star. `scene` vide : tout est fait. */
export function hosting(s: GameState): Hosted | null {
  const id = s.starToday
  if (!id || !HOSTING[id]) return null
  const today = num(s, 'jour') === s.totalDays + 1, turn = today ? num(s, 'tour') : 0, visit = num(s, 'fois:' + id)
  const scenes = [...scenesHere(WORLD_ID, id), ...HOSTING[id].scenes]
  // les visites passent les scènes en revue, deux par deux, celles du pays d'abord ; `fois` monte à la fin d'un accueil
  const n = turn < HOST_TURNS ? (visit * HOST_TURNS + turn) % scenes.length : -1
  const shift = Math.abs(s.totalDays + n + id.length + Number(id.slice(4))) % 3
  return { id, turn, good: today ? num(s, 'bien') : 0, scene: scenes[n] ?? null, order: [0, 1, 2].map((i) => (i + shift) % 3), friend: isFriend(s, id) }
}
export interface HostReply { right: boolean; text: string; gems: number; last: boolean; friend: string | null }
/** `pick` : le rang dans `picks`, 0 étant la bonne idée. */
export function host(s: GameState, pick: number): HostReply | null {
  const now = hosting(s)
  if (!now?.scene?.picks[pick]) return null
  const right = pick === 0, good = now.good + Number(right), last = now.turn + 1 >= HOST_TURNS
  put(s, 'jour', s.totalDays + 1); put(s, 'tour', now.turn + 1); put(s, 'bien', good)
  if (right) s.gems += HOST_GEMS
  let friend: string | null = null
  if (last) {
    count(s, K + 'fois:' + now.id)
    if (good === HOST_TURNS) {
      if (!now.friend) friend = HOSTING[now.id].friend
      count(s, K + 'ami:' + now.id)
      if (friend) { count(s, K + 'amis'); addJournal(s, `L’accueil de ${starDef(now.id).name}`, friend, 'portraits/' + now.id) }
    }
  }
  return { right, text: right ? now.scene.yes : now.scene.no, gems: right ? HOST_GEMS : 0, last, friend }
}
