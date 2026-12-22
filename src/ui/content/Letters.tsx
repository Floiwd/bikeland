// Courrier des groupes : les lettres reçues, et les groupes qu'il reste à conquérir.
import { LOYAL_GEMS, LOYAL_VISITS, mailbox } from '../../game/content/letters'
import { epiloguesRead } from '../../game/content/epilogues'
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

/** Les nouvelles des habitués, une fois leur histoire finie. */
export function Epilogues({ s }: { s: GameState }) {
  const got = epiloguesRead(s)
  if (!got.length) return null
  return (
    <details className="help">
      <summary>Des nouvelles des habitués, {got.length} lettre{got.length > 1 ? 's' : ''}</summary>
      <ul className="journal">
        {got.map(({ who, from, text }) => (
          <li key={who.id}>
            <img src={contentImg(who.img)} alt="" loading="lazy" />
            <div className="grow"><b>À propos de {who.name}</b><span>{fr(`« ${text} »`)}</span><span className="muted small">{from}</span></div>
          </li>
        ))}
      </ul>
    </details>
  )
}
