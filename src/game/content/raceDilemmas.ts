// Décisions liées aux compétitions, et le tournage d'un documentaire en trois épisodes.
import type { GameState } from '../state'
import { competToday } from '../sim'
import type { Dilemma } from './dilemmas'

const raceDay = (s: GameState) => competToday(s) && !s.competition?.done
const afterRace = (s: GameState) => (s.content.counters.races ?? 0) > 0 && s.totalDays - s.lastCompetition <= 2 && !raceDay(s)

export const RACE_DILEMMAS: Dilemma[] = [
  // --- le jour de la course ---
  {
    id: 'course-dossard', title: 'Deux dossards numéro 7', img: 'histoires/sprint', priority: true, when: raceDay,
    text: 'Deux pros portent le même numéro, et chacun jure que c’est son chiffre porte-bonheur. Le départ est dans vingt minutes.',
    choices: [
      { label: 'Tirer au sort', text: 'Pile. Le perdant repart avec le 77 et déclare que c’est deux fois mieux.', out: { sat: [2, 2] } },
      { label: 'Garder les deux', text: 'Le speaker commente « le 7 » et « l’autre 7 » toute la journée. Le public adore.', out: { demand: [8, 3] }, risk: { chance: 0.3, text: 'Le chronométreur mélange tout. Il faut une heure et trois cafés pour refaire le classement.', out: { sat: [-2, 2] } } },
    ],
  },
  {
    id: 'course-sono', title: 'La sono a rendu l’âme', img: 'histoires/sono', priority: true, when: raceDay,
    text: 'Plus un son au pied des pistes, et cinq cents personnes attendent le départ. Le speaker propose de crier.',
    choices: [
      { label: 'Louer une sono', cost: 0.15, text: 'Elle arrive juste à temps, et elle s’entend jusqu’au village.', out: { sat: [4, 3], demand: [6, 3] } },
      { label: 'Laisser crier le speaker', text: 'Il tient jusqu’à la finale. On lui offre un pot de miel et une ovation.', out: { rep: 2 } },
      { label: 'Appeler la fanfare', cost: 0.05, text: 'Chaque arrivée a droit à son roulement de tambour. On se demande pourquoi on ne l’a pas fait avant.', out: { sat: [3, 3], rep: 1 } },
    ],
  },
  {
    id: 'course-ornieres', title: 'La piste a souffert cette nuit', img: 'ico-upgrade-outils', priority: true, when: raceDay,
    text: 'À l’échauffement, deux coureurs signalent des ornières dans le virage du bas. Les juges te laissent décider.',
    choices: [
      { label: 'Retarder et réparer', cost: 0.1, text: 'Une heure de retard, dix pelles et une piste comme neuve. Les pros applaudissent les shapers.', out: { cond: 12, rep: 3 } },
      { label: 'Maintenir l’horaire', text: 'Les pros s’adaptent, et le virage du bas devient la vedette du jour.', out: { demand: [6, 2] }, risk: { chance: 0.35, text: 'Trois chutes au même endroit, sans gravité. Le virage a maintenant un surnom peu flatteur.', out: { rep: -3 } } },
    ],
  },
  {
    id: 'course-gamin', title: 'Un ouvreur de neuf ans', img: 'histoires/fillette', priority: true, once: true, when: raceDay,
    text: 'Une fillette demande si elle peut descendre la piste juste avant les pros. Elle a son casque, l’accord de sa mère et un regard très sérieux.',
    choices: [
      { label: 'Lui donner un dossard', text: 'Elle passe la ligne sous un tonnerre d’applaudissements. Les pros viennent lui demander un autographe.', out: { sat: [5, 4], rep: 3 } },
      { label: 'Lui confier le drapeau', text: 'Elle donne tous les départs de la journée. Aucun retard : personne n’ose.', out: { sat: [3, 3], rep: 2 } },
    ],
  },
  {
    id: 'course-pari', title: 'Le pari du boulanger', img: 'histoires/benevoles', priority: true, once: true, when: raceDay,
    text: 'Le boulanger promet des croissants à tout le parc si le record de la piste tombe aujourd’hui. Il a l’air de le regretter déjà.',
    choices: [
      { label: 'L’annoncer au micro', text: 'Record battu de deux secondes ! Le boulanger n’a pas dormi, mais tout le monde a déjeuné.', out: { demand: [15, 3], sat: [4, 2] }, risk: { chance: 0.4, text: 'Raté pour un dixième. Le boulanger, soulagé, offre quand même les chouquettes.', out: { sat: [3, 2] } } },
      { label: 'Partager les frais', cost: 0.08, text: 'Croissants pour tous, record ou pas. La file d’attente sent le beurre.', out: { sat: [6, 3] } },
    ],
  },
  // --- le lendemain ---
  {
    id: 'course-trophee', title: 'Le trophée a disparu', img: 'histoires/trophee', once: true, when: afterRace,
    text: 'La coupe a été oubliée sur le toit de la navette. La navette, elle, a fait onze allers-retours depuis.',
    choices: [
      { label: 'Lancer une chasse au trésor', text: 'Un enfant la retrouve dans un buisson de myrtilles. Il l’a gardée le temps d’un selfie.', out: { sat: [4, 3], demand: [8, 3] } },
      { label: 'En commander une autre', cost: 0.1, text: 'La nouvelle est plus grande. L’ancienne réapparaît le lendemain, évidemment. Elle sert de vase.', out: { rep: 2 } },
    ],
  },
  {
    id: 'course-dechets', title: 'Le jour d’après', img: 'histoires/benevoles', when: afterRace,
    text: 'Le public est reparti, pas ses gobelets. Six bénévoles attendent tes consignes, une pince à la main.',
    choices: [
      { label: 'Payer une équipe', cost: 0.08, text: 'À midi, on croirait que rien n’a eu lieu. Les bénévoles, eux, ont dormi.', out: { rep: 2, sat: [2, 2] } },
      { label: 'Une entrée contre un sac plein', text: 'Trente riders ramassent tout en une heure. Certains redemandent un sac.', out: { rep: 3, demand: [-4, 1] } },
    ],
  },
  // --- le documentaire ---
  {
    id: 'docu', title: 'Une équipe de tournage', img: 'histoires/tournage', level: 5, when: (s) => s.content.seen.docu2 === undefined, months: [0, 1, 2, 3, 4],
    text: 'Une réalisatrice veut filmer la vie du parc pendant deux semaines. Pas les champions : les gens, la boue et le café du matin.',
    choices: [
      { label: 'Ouvrir toutes les portes', text: 'Elle filme déjà la machine à café. Elle dit que c’est la vraie vedette.', out: { sat: [2, 4], then: ['docu2', 5] } },
      { label: 'La loger et la nourrir', cost: 0.2, text: 'Elle dort sur place et ne rate aucun lever de soleil. L’équipe l’a adoptée.', out: { demand: [8, 5], then: ['docu2', 5] } },
      { label: 'Refuser poliment', text: 'Elle comprend et laisse sa carte. La machine à café ne saura jamais.', out: {} },
    ],
  },
  {
    id: 'docu2', title: 'La scène de trop', img: 'histoires/tournage', followUp: true, once: true,
    text: 'La caméra tournait quand tu as glissé dans la boue, devant trente visiteurs, un plateau de burgers à la main. La réalisatrice adore cette scène.',
    choices: [
      { label: 'La garder', text: 'Tu signes l’autorisation avec dignité, et un peu de moutarde sur la manche.', out: { sat: [4, 3], then: ['docu3', 8] } },
      { label: 'Demander une coupe', text: 'Elle coupe la scène. Elle garde le silence gêné qui suivait, il est magnifique.', out: { rep: 1, then: ['docu3', 8] } },
    ],
  },
  {
    id: 'docu3', title: 'Soir de première', img: 'histoires/cinema', followUp: true, once: true,
    text: 'Le film est prêt. Il s’appelle « Une colline et des gens ». Où veux-tu le projeter pour la première fois ?',
    choices: [
      { label: 'Sur la façade du parc', cost: 0.2, text: 'Des couvertures, des étoiles, et toute la vallée assise dans l’herbe. À la fin, personne ne se lève.', out: { rep: 6, demand: [20, 6], sat: [5, 5] } },
      { label: 'Au cinéma du village', text: 'Salle comble, trois séances de plus, et le projectionniste qui pleure à chaque fois.', out: { rep: 5, demand: [12, 5] } },
      { label: 'Au grand festival', text: 'Prix du public ! La réalisatrice remercie la machine à café.', out: { gems: 12, demand: [18, 5] }, risk: { chance: 0.4, text: 'Pas de prix, mais une salle debout et des dizaines de messages de futurs visiteurs.', out: { demand: [15, 5] } } },
    ],
  },
]
