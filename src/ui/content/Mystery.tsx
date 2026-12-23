// L'enquête en cours, dans l'onglet Vie : les indices, les suspects, et le moment d'accuser.
import { useState } from 'react'
import { CASES, MYSTERY_IMG, casesClosed, casesSolved, lineUp, openCase, type Verdict } from '../../game/content/mystery'
import { nickname } from '../../game/content/detective'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Mystery({ engine: e }: { engine: Engine }) {
  const s = e.state, now = openCase(s), closed = casesClosed(s)
  const [who, setWho] = useState<number | null>(null) // le suspect montré du doigt, à confirmer
  const [end, setEnd] = useState<Verdict | null>(null)
  const nick = nickname(s), tally = `Affaires résolues : ${casesSolved(s)} sur ${closed}.`, known = nick ? `${tally} Ton surnom : ${nick.name}.` : tally
  const fresh = end?.right && nick?.at === casesSolved(s) ? nick : null // le surnom vient de tomber
  const verdict = end && (
    <Modal label="Le verdict" className="story" onClose={() => setEnd(null)}>
      <img className="story-img" src={contentImg(MYSTERY_IMG)} alt="" />
      <h2>{end.right ? 'Affaire résolue !' : 'Mauvaise piste'}</h2>
      {!end.right && <p>{fr(`Il fallait accuser : ${end.culprit}.`)}</p>}
      <p>{fr(end.text)}</p>
      {fresh && <p>{fr(`Hippolyte te donne un surnom : ${fresh.name}. « ${fresh.word} »`)}</p>}
      <p className="muted">{fr(`+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ${tally}`)}</p>
      <button className="btn gold wide" onClick={() => setEnd(null)}>Continuer</button>
    </Modal>
  )
  if (!now) return !closed ? verdict : (
    <section className="dog calm">
      <div className="dog-head"><img src={contentImg(MYSTERY_IMG)} alt="" /><div><h3>Hippolyte, détective du dimanche</h3><p>{fr(closed >= CASES.length ? 'Plus une seule affaire. Il a rangé sa loupe, et il fait des mots croisés sur ton banc. Tous les dossiers sont dans l’album.' : 'Il cherche un nouveau mystère. Il a déjà interrogé la poubelle.')}</p><p className="muted small">{fr(known)}</p></div></div>
      {verdict}
    </section>
  )
  const { file, clues, gems } = now
  return (
    <section className="dog mystery">
      <div className="dog-head"><img src={contentImg(file.img)} alt="" /><div><h3>{fr(file.title)}</h3><p>{fr(file.ask)}</p></div></div>
      <ol>{file.clues.map((c, i) => <li key={c} className={i < clues ? '' : 'later'}>{fr(i < clues ? c : i === clues ? 'Prochain indice demain matin.' : 'Et un dernier après-demain.')}</li>)}</ol>
      <div className="suspects" role="group" aria-label="Les suspects">
        {lineUp(file).map((i) => { const x = file.suspects[i]; return <button key={x.name} className={'choice' + (who === i ? ' on' : '')} aria-pressed={who === i} onClick={() => { haptic('light'); setWho(who === i ? null : i) }}><b>{fr(x.name)}</b><small>{fr(x.trait)}</small></button> })}
      </div>
      {who !== null && <button className="btn gold wide" onClick={() => { const r = e.accuse(who); setWho(null); if (r) setEnd(r) }}>{fr(`Accuser : ${file.suspects[who].name}`)}</button>}
      <p className="muted small">{fr(`Tu n’accuses qu’une fois. Aujourd’hui : +${gems} gemmes si tu as raison${clues < 3 ? ', moins demain' : ''}.`)}</p>
      {verdict}
    </section>
  )
}
