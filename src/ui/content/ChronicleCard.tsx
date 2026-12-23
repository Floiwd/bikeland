// Chronique de la montagne, dans les objectifs.
import { fr } from './text'
import type { Engine } from '../../game/engine'
import { CHRONICLE_LEVEL, chronicleChapter, chronicleOf, chronicleStep, finishedTomes, previousEnd } from '../../game/content/chronicles'
import { CHRONICLE_DEMAND } from '../../game/content/state'
import { parkLevel } from '../../game/sim'
import { ChapterCard } from './ChapterCard'
import { contentImg } from './img'

export function ChronicleCard({ engine }: { engine: Engine }) {
  const s = engine.state
  if (parkLevel(s) < CHRONICLE_LEVEL) return null
  const tome = chronicleOf(s)
  const past = finishedTomes(s)
  return (
    <section className="chronicle">
      <div className="chronicle-head">
        <img src={contentImg(tome.img)} alt="" />
        <div className="grow"><b>{tome.title}</b><span className="muted">{tome.host}</span></div>
      </div>
      {previousEnd(s) && <p className="muted small">{previousEnd(s)}</p>}
      <ChapterCard s={s} chapter={chronicleChapter(s)} step={chronicleStep(s)} total={tome.chapters.length}
        end={{ title: 'Fin de l’histoire', text: `${tome.end} +${CHRONICLE_DEMAND}00A0% d’affluence, pour toujours.` }}
        onFinish={() => engine.finishChronicle()} />
      {past.length > 0 && (
        <details className="help">
          <summary>Relire l’histoire</summary>
          {past.map(({ tome: t, chapters, over }) => (
            <div key={t.title} className="past-tome">
              <b>{t.title}</b>
              {chapters.map((c) => <p key={c.title}><b>{c.title}.</b> {fr(`« ${c.thanks} »`)}</p>)}
              {over && <p className="muted">{t.end}</p>}
            </div>
          ))}
        </details>
      )}
    </section>
  )
}
