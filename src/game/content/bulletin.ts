// Le temps de demain raconté par quelqu'un du coin, et le prix du forfait commenté par la caisse.
import { WORLD_ID, type Weather, type WorldId } from '../data'
import { fairPrice } from '../sim'
import type { GameState } from '../state'
import { MORE_BULLETIN, MORE_TILL } from './daily2'

export interface Presenter { name: string; about: string; says: Record<Weather, { img: string; lines: [string, string, string] }> }
export const BULLETIN: Record<WorldId, Presenter> = {
  alpes: { name: 'Bertille', about: 'bergère, se fie à ses brebis', says: {
    soleil: { img: 'histoires/aube', lines: ['Mes brebis dorment déjà dehors. Demain, grand beau, et du monde au portail.', 'Pas un nuage dans la laine. Sors les transats, et de la monnaie.', 'Le coq a chanté en avance pour réserver sa place au soleil.'] },
    nuageux: { img: 'histoires/brouillard', lines: ['Les brebis regardent en l’air, puis haussent les épaules. Ce sera gris, sans plus.', 'Du coton sur les crêtes. On roule très bien sous du coton.', 'Ni chaud ni froid. Mon bélier appelle ça un temps de bélier.'] },
    pluie: { img: 'histoires/bottes', lines: ['Elles se sont serrées contre la grange. Prends un ciré, et attends moins de monde.', 'Mon genou gauche dit pluie. Le droit aussi, et ils sont rarement d’accord.', 'Il va tomber de quoi remplir les bottes. Les vrais viendront, les autres téléphoneront.'] },
    orage: { img: 'histoires/foudre', lines: ['Le chien s’est mis sous la table avant moi. Demain, ça va gronder.', 'Rentre les parasols. Et les parapluies, tant que tu y es.', 'Les brebis comptent les moutons pour se calmer. Gros orage.'] },
  } },
  canyon: { name: 'Eusebio', about: 'jardinier du désert, parle à ses cactus', says: {
    soleil: { img: 'histoires/canicule', lines: ['Mes cactus ont mis leur chapeau. Demain, soleil, et de l’ombre à partager à deux.', 'Le ciel sera vide. Ton parking, non.', 'Il fera beau. Je dis ça trois cents jours par an, on me trouve très fort.'] },
    nuageux: { img: 'histoires/virevoltants', lines: ['Un nuage. J’ai prévenu la famille, on sort les chaises pour le regarder.', 'Des virevoltants au petit trot : temps couvert, sans méchanceté.', 'Demain, le désert fait la sieste sous un drap gris.'] },
    pluie: { img: 'histoires/cactuspluie', lines: ['Mes cactus ouvrent la bouche. Il va pleuvoir, et tout fleurira.', 'De la pluie ! Moins de riders, mais des fleurs partout. Je ne choisis pas, je regarde.', 'Odeur de poussière mouillée ce soir. Mets les chaises à l’abri, laisse les pots dehors.'] },
    orage: { img: 'histoires/torrent', lines: ['Les lézards montent sur les toits. Demain, ne gare rien au fond du canyon.', 'Le ciel a la couleur de ma vieille casserole. Mauvais signe, bonne soupe.', 'Ça va rouler là-haut, et sans vélo. Peu de monde demain, repose ton équipe.'] },
  } },
  ile: { name: 'Poema', about: 'pêcheuse, écoute dans les coquillages', says: {
    soleil: { img: 'histoires/cocotier', lines: ['Mon coquillage chantonne. Demain, grand soleil, les bateaux seront pleins.', 'La mer sera plate comme une nappe repassée. Prépare des glaces.', 'Les poissons ont mis des lunettes. Je te jure. Beau temps.'] },
    nuageux: { img: 'histoires/volcan', lines: ['Le volcan a gardé son bonnet. Du gris, mais du gris tiède.', 'Le coquillage marmonne. Temps couvert, humeur correcte.', 'Demain, un ciel de sieste. Les riders, eux, ne dormiront pas.'] },
    pluie: { img: 'histoires/chapeaux', lines: ['Les crabes marchent droit. Il va pleuvoir, et ce sera une pluie chaude.', 'Je tresse des chapeaux ce soir. Demain, on m’en achètera sans discuter.', 'De la pluie. Les bateaux en amèneront moins, alors gâte ceux qui viennent.'] },
    orage: { img: 'histoires/tempete', lines: ['Mon coquillage s’est tu. Rentre les pirogues, et le linge.', 'Les cocotiers vont danser. Ne te mets pas sous la piste de danse.', 'Gros temps demain. Même les poissons ont annulé.'] },
  } },
}
export type PriceMood = 'bas' | 'juste' | 'haut'
/** Maurice, à la caisse, sur le prix de la journée. */
export const TILL_TALK: Record<PriceMood, [string, string, string]> = {
  bas: ['À ce prix-là, une dame m’a demandé où était le piège.', 'Ils disent tous merci deux fois. Moi, j’appelle ça un prix trop doux.', 'Un monsieur a payé pour lui, puis pour un inconnu. Il avait encore de la monnaie.'],
  juste: ['Ils sortent la carte sans regarder le prix. C’est donc le bon.', 'Personne ne soupire, personne ne danse. Un prix juste ne fait pas de bruit.', 'Un habitué a posé l’appoint avant que je parle. Voilà un prix qui se retient.'],
  haut: ['J’entends des soupirs. J’en ai compté douze, et une grimace.', 'Un rider m’a demandé si le vélo était compris. Le mien, il voulait dire.', 'On me demande un paiement en quatre fois. Je n’ai que deux mains.'],
}
const pick = <T,>(list: readonly T[], day: number) => list[Math.max(0, Math.floor(day) || 0) % list.length]
export const bulletin = (s: GameState, world: WorldId = WORLD_ID) => {
  const p = BULLETIN[world]
  const w = p.says[s.forecast]
  return { name: p.name, about: p.about, img: w.img, line: pick([...w.lines, ...MORE_BULLETIN[world][s.forecast]], s.totalDays) }
}
export const priceMood = (s: GameState): PriceMood => {
  const diff = s.price - fairPrice(s)
  return diff > 3 ? 'haut' : diff < -3 ? 'bas' : 'juste'
}
export const tillTalk = (s: GameState) => { const m = priceMood(s); return pick([...TILL_TALK[m], ...MORE_TILL[m]], s.totalDays) }
