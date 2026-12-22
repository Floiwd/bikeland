// Petit visage rond d'un coureur, professionnel ou star du parc.
import { proFace } from '../../game/content/autographs'
import { teamRider } from '../../game/content/team'
import { contentImg } from './img'

export function Face({ name }: { name: string }) {
  const star = teamRider(name)
  const img = star ? 'portraits/' + star.id : proFace(name)
  return img ? <img className="face" src={contentImg(img)} alt="" loading="lazy" /> : null
}
