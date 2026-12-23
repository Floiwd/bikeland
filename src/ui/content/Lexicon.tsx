// Les dossiers mélangés, sur la fiche du bureau : on touche les lettres dans l'ordre, trois mots de suite.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { KEEPERS } from '../../game/content/keepers'
import { FILE_GEMS, FILE_SIZE, WORDS, fileNow, fileWait, filesDone, jumble, officeHere, plain, wordsKnown, type Filed } from '../../game/content/lexicon'
import { inDays } from '../../game/content/outings'
import type { Engine } from '../../game/engine'
import { haptic } from '../haptics'
import { Modal } from '../common/Modal'
import { fr } from './text'
import './content.css'

const WHO = KEEPERS.bureau!.name

export function LexiconCall({ engine: e }: { engine: Engine }) {
  const s = e.state, wait = fileWait(s), known = wordsKnown(s)
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0) // le mot en cours
  const [picks, setPicks] = useState<number[]>([]) // des rangs de lettres
  const [helped, setHelped] = useState(false)
  const [end, setEnd] = useState<Filed | null>(null)
  if (!officeHere(s)) return null
  const close = () => { setOpen(false); setAt(0); setPicks([]); setHelped(false); setEnd(null) }
  const words = fileNow(s), word = words[at], right = plain(word.word), tiles = jumble(word.word, filesDone(s))
  const said = picks.map((i) => tiles[i]).join(''), wrong = said.length === right.length && said !== right
  const put = (next: number[], help = helped) => {
    haptic('light')
    if (next.map((i) => tiles[i]).join('') !== right) return setPicks(next)
    setPicks([])
    if (at + 1 < words.length) return setAt(at + 1)
    const r = e.closeFile(words.map((w) => plain(w.word)), help)
    if (r) setEnd(r); else close()
  }
  /** Garde le début juste, puis pose la lettre suivante. */
  const hint = () => {
    let k = 0
    while (k < picks.length && tiles[picks[k]] === right[k]) k++
    const keep = picks.slice(0, k), next = tiles.findIndex((c, i) => c === right[k] && !keep.includes(i))
    setHelped(true)
    put([...keep, next], true)
  }
  const box = !open ? null : end ? (
    <Modal key="fin" label="Le dossier est rangé" className="story" onClose={close}>
      <h2>Un dossier de moins</h2>
      {end.words.map((w) => <p key={w.word}><b>{w.word}</b><br />{fr(w.note)}</p>)}
      <p className="muted">{fr(`+${end.gems} gemme${end.gems > 1 ? 's' : ''}. Mots au lexique : ${known} sur ${WORDS.length}.`)}</p>
      <button className="btn gold wide" onClick={close}>Continuer</button>
    </Modal>
  ) : (
    <Modal key="mot" label="Les dossiers mélangés" className="story lexicon" onClose={close}>
      <p className="muted small">{fr(`Mot ${at + 1} sur ${FILE_SIZE}`)}</p>
      <h2>Les dossiers mélangés</h2>
      <p>{fr(word.clue)}</p>
      <div className={'slots' + (wrong ? ' wrong' : '')} aria-live="polite" aria-label={said ? `Tu as écrit ${said}` : 'Rien d’écrit'}>
        {Array.from({ length: right.length }, (_, k) => (
          <button key={k} className="slot" disabled={picks[k] === undefined} aria-label={picks[k] === undefined ? 'Case vide' : `Enlever ${tiles[picks[k]]}`} onClick={() => { haptic('light'); setPicks(picks.filter((_, j) => j !== k)) }}>{tiles[picks[k]] ?? ''}</button>
        ))}
      </div>
      <div className="letters" role="group" aria-label="Les lettres">
        {tiles.map((c, i) => <button key={i} className="letter" disabled={picks.includes(i)} onClick={() => put([...picks, i])}>{c}</button>)}
      </div>
      <p className="muted small">{fr(wrong ? 'Ce mot n’est dans aucun tiroir. Touche une case pour enlever sa lettre.' : helped ? `Une lettre a été soufflée : ${FILE_GEMS.helped} gemme.` : `${FILE_GEMS.alone} gemmes sans aide, ${FILE_GEMS.helped} avec.`)}</p>
      <button className="btn ghost wide" onClick={hint}>Souffler une lettre</button>
      <button className="btn ghost wide" onClick={close}>Plus tard</button>
    </Modal>
  )
  return (
    <div className="shaper-idea">
      <p><b>Les dossiers mélangés</b>{known > 0 && <span className="muted"> · {known} mots</span>}<br />
        {fr(wait ? `${WHO} répare la photocopieuse. Prochain dossier ${inDays(wait)}.` : 'La photocopieuse a mélangé les lettres. Trois mots à remettre d’aplomb.')}</p>
      {!wait && <button className="btn gold" onClick={() => { haptic('light'); setOpen(true) }}>Classer</button>}
      {box && createPortal(box, document.querySelector('.app') ?? document.body)}
    </div>
  )
}
