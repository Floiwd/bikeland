// Le mur des records, sur l'écran de chaque rendez-vous : le prochain à battre avant de jouer, ceux qui tombent après.
import type { GameState } from '../../game/state'
import { KINDS, fallen, markName, nextMark, type RecordKind } from '../../game/content/wall'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function NextMark({ s, kind }: { s: GameState; kind: RecordKind }) {
  const m = nextMark(s, kind)
  if (!m) return null
  return <div className="mark"><img src={contentImg('gerants/' + m.who)} alt="" /><p><b>{fr(`À égaler : ${markName(m)}, ${KINDS[kind].say(m.at)}`)}</b><small>{fr(`« ${m.dare} »`)}</small></p></div>
}
/** `before` : le meilleur résultat avant cette partie. Le record le plus haut prend la parole. */
export function Fallen({ s, kind, before }: { s: GameState; kind: RecordKind; before: number }) {
  const down = fallen(s, kind, before), m = down[down.length - 1]
  if (!m) return null
  return <div className="mark won"><img src={contentImg('gerants/' + m.who)} alt="" /><p><b>{fr(down.length > 1 ? `Tu rattrapes ${down.map(markName).join(', ').replace(/, ([^,]*)$/, ' et $1')} !` : `Tu rattrapes ${markName(m)} !`)}</b><small>{fr(`« ${m.beaten} »`)}</small></p></div>
}
