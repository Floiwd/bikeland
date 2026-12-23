// Histoire d'un rider star, affichée dans sa fiche.
import type { Engine } from '../../game/engine'
import { AMBASSADOR_DEMAND } from '../../game/content/state'
import { STORIES, currentChapter, storyStep } from '../../game/content/stories'
import { ChapterCard } from './ChapterCard'

export function StarStory({ engine, id, name }: { engine: Engine; id: string; name: string }) {
  const s = engine.state
  return (
    <ChapterCard s={s} chapter={currentChapter(s, id)} step={storyStep(s, id)} total={STORIES[id].length}
      end={{ title: 'Ambassade du parc', text: `${name} parle de toi partout : +${AMBASSADOR_DEMAND}00A0% d’affluence, pour toujours.` }}
      onFinish={() => engine.finishStory(id)} />
  )
}
