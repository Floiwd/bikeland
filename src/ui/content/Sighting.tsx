// Le carnet nature, dans l'onglet Vie : où chercher l'animal du jour, puis sa photo.
import { AGAIN_GEMS, ANIMALS, FAUNA_LEVEL, PHOTO_GEMS, photoToday, photos, sighting, species } from '../../game/content/animals'
import { parkLevel } from '../../game/sim'
import type { GameState } from '../../game/state'
import { contentImg } from './img'
import { fr } from './text'

export function Sighting({ s }: { s: GameState }) {
  if (parkLevel(s) < FAUNA_LEVEL) return null
  const now = sighting(s)
  const today = photoToday(s)
  const a = now?.animal ?? today
  if (!a) return null
  const known = !now || photos(s, a.id) > 0
  return (
    <section className={'dog nature' + (now ? '' : ' calm')}>
      <div className="dog-head">
        <img className={known ? '' : 'unknown'} src={contentImg('animaux/' + a.id)} alt="" />
        <div>
          <h3>Carnet nature</h3>
          <p>{now ? fr(`${known ? a.name : 'Un animal inconnu'} se montre aujourd’hui ${now.spot.hint}. Cherche sur la carte et touche l’animal.`) : fr(`${a.name} est dans la boîte. Un autre animal viendra demain.`)}</p>
          <p className="muted small">{now && fr(`Photo : +${known ? AGAIN_GEMS : PHOTO_GEMS} gemme${known ? '' : 's'}. `)}Espèces trouvées : {species(s).length} sur {ANIMALS.length}.</p>
        </div>
      </div>
    </section>
  )
}
