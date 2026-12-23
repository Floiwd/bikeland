// Le grand jeu de la gazette : cinq questions sur le parc, au dos du dernier numéro.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { Engine } from '../../game/engine'
import { gazette } from '../../game/content/gazette'
import { QUIZ_GEMS, QUIZ_SIZE, finishQuiz, quiz, quizDone, quizGood, quizLast, type Question } from '../../game/content/paperQuiz'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function PaperQuiz({ engine: e }: { engine: Engine }) {
  const s = e.state
  const [run, setRun] = useState<Question[] | null>(null) // figées à l'ouverture : le parc, lui, continue de changer
  const [picks, setPicks] = useState<number[]>([])
  const [told, setTold] = useState(0) // réponses dont l'explication a été lue
  const [end, setEnd] = useState<ReturnType<typeof finishQuiz>>(null)
  const done = quizDone(s), ready = !done && quiz(s)
  if (!run && !ready && !done) return null
  const good = run ? picks.filter((p, i) => p === run[i].right).length : 0
  const finish = () => { const r = e.endQuiz(good); if (r) setEnd(r); else close() }
  const close = () => { setRun(null); setPicks([]); setTold(0); setEnd(null) }
  const leave = () => { if (picks.length) finish(); else close() } // une grille commencée ne se recommence pas
  const marks = run && (
    <ol className="descent-marks" aria-label={`Question ${Math.min(QUIZ_SIZE, told + 1)} sur ${QUIZ_SIZE}`}>
      {run.map((x, i) => <li key={i} className={i < picks.length ? (picks[i] === x.right ? 'juste' : 'rate') : i === picks.length ? 'now' : ''}><img src={contentImg('ico-objectifs-liste')} alt="" /></li>)}
    </ol>
  )
  const at = run?.[told]
  return (
    <div className="rub">
      <b>Le grand jeu</b>
      {done && !run
        ? <p>{fr(`${quizLast(s)} sur ${QUIZ_SIZE} cette fois, ${quizGood(s)} bonne${quizGood(s) > 1 ? 's' : ''} réponse${quizGood(s) > 1 ? 's' : ''} en tout. Nouvelle grille au prochain numéro.`)}</p>
        : <>
            <p>{fr(`Cinq questions sur votre parc. Jusqu’à ${QUIZ_GEMS[QUIZ_SIZE]} gemmes.`)}</p>
            <button className="btn gold wide" onClick={() => { haptic('light'); if (ready) setRun(ready) }}>Répondre</button>
          </>}
      {run && createPortal( // hors du journal : ses caractères d'imprimerie ne vont pas aux boutons
        <>
          {run && end && (
            <Modal key="fin" label="Le résultat" className="story" onClose={close}>
              <h2>{good} sur {QUIZ_SIZE}</h2>
              {marks}
              <p>{fr(`${gazette.name} : « ${end.text} »`)}</p>
              <p className="muted">{fr(`${end.gems ? `+${end.gems} gemme${end.gems > 1 ? 's' : ''}. ` : ''}Bonnes réponses en tout : ${quizGood(s)}.`)}</p>
              <button className="btn gold wide" onClick={close}>Continuer</button>
            </Modal>
          )}
          {run && !end && at && (picks.length > told ? (
            <Modal key={'suite' + told} label="La réponse" className="story" onClose={leave}>
              {marks}
              <h2>{picks[told] === at.right ? 'Bonne réponse !' : 'Raté'}</h2>
              <p><b>{fr(at.options[at.right])}</b></p>
              <p>{fr(at.why)}</p>
              <button className="btn gold wide" onClick={() => { if (picks.length < run.length) setTold(told + 1); else finish() }}>{picks.length < run.length ? 'Question suivante' : 'Voir le résultat'}</button>
            </Modal>
          ) : (
            <Modal key={'question' + told} label="Le grand jeu" className="story" onClose={leave}>
              {marks}
              <p><b>{fr(at.ask)}</b></p>
              <div className="choices">
                {at.options.map((o, i) => <button key={o} className="choice" onClick={() => { haptic(i === at.right ? 'success' : 'light'); setPicks([...picks, i]) }}><b>{fr(o)}</b></button>)}
              </div>
              {!picks.length && <button className="btn ghost wide" onClick={close}>Plus tard</button>}
            </Modal>
          ))}
        </>,
        document.querySelector('.app') ?? document.body,
      )}
    </div>
  )
}
