// Le Guide des Sentiers, dans l'onglet Vie : la note du parc, critère par critère, et la prochaine visite.
import { GUIDE_LEVEL, disguise, guideReport, inspection, nextVisit, unmasked } from '../../game/content/guide'
import { parkLevel } from '../../game/sim'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'

const GRADES = ['à revoir', 'bien', 'parfait']
export function Guide({ s }: { s: GameState }) {
  if (parkLevel(s) < GUIDE_LEVEL) return null
  const now = inspection(s)
  const found = unmasked(s)
  const r = guideReport(s)
  const days = nextVisit(s)
  const img = now ? (found ? 'demasque' : 'inspecteur') : r?.sapins ? 'sapin' + r.sapins : 'livre'
  return (
    <section className={'dog guide' + (now ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg('guide/' + img)} alt={r?.sapins && !now ? `${r.sapins} sapins sur 3` : ''} />
        <div>
          <h3>Le Guide des Sentiers</h3>
          <p>{fr(now
            ? found ? 'Tu l’as démasqué. Il a rangé sa moustache et il continue sa visite. Sa note tombe ce soir.' : `Un inspecteur est au parc aujourd’hui. On dit qu’il porte ${disguise(s).clue}. Touche les riders pour le démasquer.`
            : r ? `« ${r.verdict} »` : 'Un inspecteur viendra noter le parc, de zéro à trois sapins. Il ne préviendra pas. Enfin, presque pas.')}</p>
          {!now && <p className="muted small">{fr(`Prochaine visite dans ${days} jour${days > 1 ? 's' : ''}.`)}</p>}
        </div>
      </div>
      {r && (
        <details className="help">
          <summary>{fr(`Dernière note : ${r.sapins} sapin${r.sapins > 1 ? 's' : ''} sur 3`)}</summary>
          <ul className="guide-lines">
            {r.lines.map((l) => (
              <li key={l.id} className={'g' + l.grade}>
                <p><b>{l.name}</b> <em>{GRADES[l.grade]}</em></p>
                <p>{fr(`« ${l.word} »`)}</p>
                {l.tip && <p className="muted small">{fr(`Pour faire mieux : ${l.tip.charAt(0).toLowerCase()}${l.tip.slice(1)}.`)}</p>}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
