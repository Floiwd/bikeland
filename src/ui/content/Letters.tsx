// Courrier des groupes : les lettres reçues, et les groupes qu'il reste à conquérir.
import { LOYAL_GEMS, LOYAL_VISITS, mailbox } from '../../game/content/letters'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'
import './content.css'

export function Letters({ s }: { s: GameState }) {
  const box = mailbox(s)
  const got = box.filter((x) => x.read.length)
  if (!got.length) return null
  const loyal = got.filter((x) => x.read.length >= LOYAL_VISITS).length
  return (
    <details className="help">
      <summary>Courrier des groupes, {loyal} fidèle{loyal > 1 ? 's' : ''} sur {box.length}</summary>
      <p className="muted small">Un groupe bien reçu {LOYAL_VISITS} fois devient fidèle et offre {LOYAL_GEMS} gemmes.</p>
      <ul className="journal">
        {got.map(({ group, mail, read }) => (
          <li key={group.id}>
            <img src={contentImg(mail.img)} alt="" loading="lazy" />
            <div className="grow">
              <b>{group.name} · {read.length}/{LOYAL_VISITS}</b>
              {read.map((t, i) => <span key={i}>{fr(`« ${t} »`)}</span>)}
              <span className="muted small">{mail.from}</span>
            </div>
          </li>
        ))}
      </ul>
    </details>
  )
}
