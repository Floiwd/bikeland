// Chronique de la montagne, dans les objectifs.
import type { Engine } from '../../game/engine'
import { CHRONICLE_LEVEL, chronicleChapter, chronicleOf, chronicleStep, previousEnd } from '../../game/content/chronicles'
import { CHRONICLE_DEMAND } from '../../game/content/state'
import { parkLevel } from '../../game/sim'
import { ChapterCard } from './ChapterCard'
import { contentImg } from './img'

export function ChronicleCard({ engine }: { engine: Engine }) {
  const s = engine.state
  if (parkLevel(s) < CHRONICLE_LEVEL) return null
  const tome = chronicleOf(s)
  return (
    <section className="chronicle">
      <div className="chronicle-head">
        <img src={contentImg(tome.img)} alt="" />
        <div className="grow"><b>{tome.title}</b><span className="muted">{tome.host}</span></div>
      </div>
      {previousEnd(s) && <p className="muted small">{previousEnd(s)}</p>}
      <ChapterCard s={s} chapter={chronicleChapter(s)} step={chronicleStep(s)} total={tome.chapters.length}
        end={{ title: 'Fin de l’histoire', text: `${tome.end} +${CHRONICLE_DEMAND} % d’affluence, pour toujours.` }}
        onFinish={() => engine.finishChronicle()} />
    </section>
  )
}
