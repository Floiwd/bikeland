// Un tirage du studio photo.
import { HALF, keepIn, type Point, type Shot } from '../../game/content/photos'
import { contentImg } from './img'
import './content.css'

/** Le tirage : exactement ce qui était dans le viseur. */
export function Print({ shot, at }: { shot: Shot; at: Point }) {
  const p = keepIn(at, shot.scene.ratio), span = 2 * HALF, high = span / shot.scene.ratio
  return (
    <span className="photo-print" role="img" aria-label="Ta photo" style={{
      backgroundImage: `url(${contentImg(shot.scene.img)})`,
      backgroundSize: `${10000 / span}% ${10000 / high}%`,
      backgroundPosition: `${((p.x - HALF) / (100 - span)) * 100}% ${((p.y - high / 2) / (100 - high)) * 100}%`,
    }} />
  )
}
