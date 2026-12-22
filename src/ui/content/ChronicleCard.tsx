// Chronique de la montagne, dans les objectifs.
import type { Engine } from '../../game/engine'
import { CHRONICLE, CHRONICLE_LEVEL, chronicleChapter, chronicleStep } from '../../game/content/chronicles'
import { CHRONICLE_DEMAND } from '../../game/content/state'
import { parkLevel } from '../../game/sim'
import { ChapterCard } from './ChapterCard'
import { contentImg } from './img'

export function ChronicleCard({ engine }: { engine: Engine }) {
  const s = engine.state
  if (parkLevel(s) < CHRONICLE_LEVEL) return null
  return (
    <section className="chronicle">
      <div className="chronicle-head">
        <img src={contentImg(CHRONICLE.img)} alt="" />
        <div className="grow"><b>{CHRONICLE.title}</b><span className="muted">{CHRONICLE.host}</span></div>
      </div>
      <ChapterCard s={s} chapter={chronicleChapter(s)} step={chronicleStep(s)} total={CHRONICLE.chapters.length}
        end={{ title: 'Fin de l’histoire', text: `${CHRONICLE.end} +${CHRONICLE_DEMAND} % d’affluence, pour toujours.` }}
        onFinish={() => engine.finishChronicle()} />
    </section>
  )
}
