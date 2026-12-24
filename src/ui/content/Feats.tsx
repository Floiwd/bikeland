// Le Livre des Records Farfelus, dans l'onglet Vie : on choisit un record, jusqu'où oser, et le notaire vient demain.
import { useState } from 'react'
import { WEATHER } from '../../game/data'
import type { Engine } from '../../game/engine'
import { DARES, FEATS, FEAT_GEMS, amount, attempt, featRank, featsDone, featsOpen, notaryNote } from '../../game/content/feats'
import { haptic } from '../haptics'
import { contentImg } from './img'
import { fr } from './text'

const gain = (rank: number, dare: number) => FEAT_GEMS[dare] - (FEAT_GEMS[rank - 1] ?? 0)
export function Feats({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [pick, setPick] = useState<string | null>(null)
  if (!featsOpen(s)) return null
  const now = attempt(s), done = featsDone(s)
  const f = FEATS.find((x) => x.id === pick)
  const rank = f ? featRank(s, f.id) : 0
  const goals = f?.targets(s)
  return (
    <section className={'dog party feats' + (now ? '' : ' calm')}>
      <div className="dog-head">
        <img src={contentImg(now ? now.feat.img : 'histoires/critique')} alt="" />
        <div>
          <h3>Le Livre des Records Farfelus</h3>
          {now ? (
            <>
              <p>{fr(`${now.feat.name}, ${now.today ? 'c’est aujourd’hui' : 'c’est demain'}. ${now.feat.goal(amount(now.feat, now.target))}.`)}</p>
              {now.today && <p className="muted small">{fr(now.feat.from && s.content.counters['farfelu:de'] === undefined ? 'Le notaire taille son crayon.' : `Le notaire en est à ${amount(now.feat, now.feat.value(s))}.`)}</p>}
            </>
          ) : <p>{fr(done ? `${done} record${done > 1 ? 's' : ''} homologué${done > 1 ? 's' : ''} sur ${FEATS.length}. Dans le carnet du notaire : « ${notaryNote(s).replace(/« /g, '“').replace(/ »/g, '”')} »` : 'Un notaire homologue des records que personne n’avait pensé à battre. Annonce le tien la veille, il vient compter.')}</p>}
        </div>
      </div>
      {now ? !now.today && <button className="btn ghost" onClick={() => { haptic('light'); e.cancelFeat() }}>Annuler la tentative</button> : (
        <details className="help">
          <summary>Annoncer un record pour demain</summary>
          {f && goals ? (
            <fieldset>
              <legend>{f.name}</legend>
              <p className="muted small">{fr(`Jusqu’où oses-tu ? Demain, on annonce : ${WEATHER[s.forecast].name.toLowerCase()}. Rater ne coûte rien.`)}</p>
              <div className="party-picks">
                {DARES.map((d, i) => rank > i
                  ? <button key={d} className="btn ghost" disabled>{d} : homologué</button>
                  : <button key={d} className="btn ghost" onClick={() => { haptic('light'); e.announceFeat(f.id, i); setPick(null) }}><span><b>{d}, +{gain(rank, i)} gemmes</b><br />{fr(f.goal(amount(f, goals[i])))}</span></button>)}
                <button className="btn ghost" onClick={() => setPick(null)}>Choisir un autre record</button>
              </div>
            </fieldset>
          ) : (
            <div className="party-picks">
              {FEATS.map((x) => { const r = featRank(s, x.id); return <button key={x.id} className="btn ghost" disabled={r === 3} onClick={() => setPick(x.id)}><img src={contentImg(x.img)} alt="" /><span><b>{x.name}</b>{r > 0 && <><br />{DARES[r - 1]} : homologué</>}</span></button> })}
            </div>
          )}
        </details>
      )}
    </section>
  )
}
