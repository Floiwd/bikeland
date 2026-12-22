// Le petit guide du parc, dans le menu : ce qu'il faut savoir, par questions, avec une image pour s'y retrouver.
export interface HelpPage { id: string; title: string; img: string; rows: [what: string, how: string][] }
export const HANDBOOK: HelpPage[] = [
  { id: 'gestes', title: 'Les gestes', img: 'ico-objectifs-liste', rows: [
    ['Se déplacer', 'Fais glisser la carte. Pince pour zoomer.'],
    ['Récolter', 'Touche les bulles jaunes au-dessus des bâtiments. Un gérant le fera pour toi, plus tard.'],
    ['Aménager', 'Touche une pastille + sur une piste, puis choisis un élément.'],
    ['Regarder', 'Touche le parking, un élément de piste ou un rider : il s’y passe toujours quelque chose.'],
    ['Explorer', 'Touche le paysage : douze endroits par montagne ont quelque chose à dire, et une gemme à donner.'],
    ['Construire', 'Touche un panneau « À vendre », achète le terrain, puis choisis le bâtiment.'],
  ] },
  { id: 'signes', title: 'Les signes au-dessus des têtes', img: 'ico-sat-bon', rows: [
    ['Un cœur qui revient', 'C’est l’habitué du jour. Touche-le, son histoire avance.'],
    ['Un visage perplexe', 'Ce visiteur a une question. Réponds-lui bien.'],
    ['Un visage souriant', 'Son groupe attend une photo. Touche-le pour la prendre.'],
    ['Un visage triste, par terre', 'Il vient de tomber et prépare une excuse. Va l’écouter.'],
    ['Rien du tout', 'Touche quand même : chaque rider dit ce qu’il pense de ton parc.'],
  ] },
  { id: 'monde', title: 'Faire venir du monde', img: 'ico-riders', rows: [
    ['Le fun des pistes', 'Plus une piste est amusante, plus elle attire. Deux éléments bien assortis font un combo.'],
    ['L’état des pistes', 'Elles s’usent à chaque passage. Une piste abîmée amuse moins et fait plus de chutes.'],
    ['Le prix', 'Dans Gestion, Forfaits. Le tarif automatique suit le prix juste.'],
    ['Le ciel', 'Le temps change chaque jour. Celui de demain se lit dans Gestion, Bilan.'],
  ] },
  { id: 'contents', title: 'Les rendre contents', img: 'ico-reputation', rows: [
    ['Leurs envies', 'Manger, souffler, réparer, passer aux toilettes. Chaque service qui manque fait baisser la satisfaction.'],
    ['Les files', 'Gestion, Flux montre où l’on attend. Améliore ce qui est marqué « Saturé ».'],
    ['Leur avis', 'Touche une étape dans Flux pour écouter quelqu’un qui s’y trouve.'],
  ] },
  { id: 'gemmes', title: 'Gagner des gemmes', img: 'ico-gemme', rows: [
    ['Les objectifs et le défi du jour', 'Ils se prennent dans Objectifs, d’un geste.'],
    ['Le tour du parc', 'Gestion, Vie : la liste des rencontres du jour. Termine-la pour une récompense de plus.'],
    ['Le projet du mois', 'Gestion, Bilan : un but pour quatre jours, différent chaque mois.'],
    ['L’album et les trophées', 'Ils se remplissent tout seuls. Pense à y passer.'],
    ['Les plaques et les clients', 'Chaque piste compte ses descentes, chaque service ses clients. Les grands nombres se fêtent le soir.'],
    ['À toi de jouer', 'Gestion, Vie : toutes les activités du jour au même endroit, de la descente au musée.'],
    ['La carte de tournée', 'Une activité sans faute donne un tampon. La carte pleine rapporte des gemmes, et un secret.'],
    ['Ta descente', 'Une fois par jour, dans Pistes : touche « Rouler », lis l’indice de chaque passage et choisis ton allure.'],
    ['Le diagnostic', 'Une fois par jour, sur la fiche de l’atelier : trois vélos à écouter, trois pannes à trouver.'],
    ['Le coup de feu', 'Une fois par jour, sur la fiche du snack : retiens la commande de trois clients. Certains se ravisent !'],
    ['Le bon geste', 'Une fois par jour, sur la fiche du poste de secours : trois blessés, et les vrais premiers gestes.'],
    ['La bonne photo', 'Une fois par jour, sur la fiche du studio photo : trouve le sujet décrit et cadre-le bien au milieu.'],
    ['Sous la boue', 'Une fois par jour, sur la fiche du lavage : frotte du doigt et reconnais l’objet, avec un seul seau.'],
    ['La frise', 'Une fois par jour, sur la fiche du musée : range trois vraies dates de l’histoire du vélo.'],
    ['La descente à fond', 'Après trois sans-faute : neuf secondes par passage, et un sans-faute compte double pour la piste.'],
    ['Les versions corsées', 'Atelier, snack, studio, lavage, musée : dès ton deuxième titre, plus dur, mais ça compte double.'],
    ['Le fond du coffre', 'Une fois par jour, une récolte à la main cache une trouvaille.'],
    ['Les niveaux', 'Chaque niveau du parc en offre aussi.'],
  ] },
  { id: 'absence', title: 'Quand tu n’es pas là', img: 'ico-gerant', rows: [
    ['Les gérants', 'Seuls les bâtiments qui en ont un travaillent en ton absence, huit heures au plus au départ.'],
    ['Ta partie', 'Elle s’enregistre toute seule sur cet appareil. Exporte un fichier de temps en temps : c’est ta copie de secours.'],
  ] },
]
