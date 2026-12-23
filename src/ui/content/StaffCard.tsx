// Le mot du gérant : sa dernière confidence ou un mot sur sa journée, les précédentes à relire, et quand viendra la suite.
import type { BuildingId } from '../../game/data'
import { STAFF, staffLines, staffNext } from '../../game/content/staff'
import { staffDay } from '../../game/content/staffDays'
import { fr } from './text'
import './content.css'

export function StaffCard({ id, mlv, day }: { id: BuildingId; mlv: number; day: number }) {
  const who = STAFF[id]
  if (!who) return null
  const said = staffLines(id, mlv)
  const next = staffNext(mlv)
  const today = staffDay(id, day)
  const told = today ? said : said.slice(0, -1)
  return (
    <div className="staff-word">
      <p>{fr(`« ${today ?? said[said.length - 1]} »`)}</p>
      {next !== undefined && <p className="muted small">{who.name} en dira plus au niveau {next} de formation.</p>}
      {told.length > 0 && (
        <details>
          <summary>Déjà raconté</summary>
          {told.map((t, i) => <p key={i}>{fr(`« ${t} »`)}</p>)}
        </details>
      )}
    </div>
  )
}
