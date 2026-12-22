import { haptic } from '../haptics'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, eur } from '../format'
import { Bookings } from './Progression'
import { Sheet } from '../common/Sheet'

export function PriceControl({ label, value, fair, set }: { label: string; value: number; fair: number; set: (n: number) => void }) {
  const diff = value - fair
  return (
    <div className="price-box">
      <div className="price-label"><b>{label}</b><span className={'muted ' + (diff > 3 ? 'bad' : diff < -3 ? 'cheap' : 'ok')}>Prix juste : {eur(fair)}</span></div>
      <div className="price">
        <button onClick={() => set(value - 1)} aria-label="Baisser">−</button>
        <b>{eur(value)}</b>
        <button onClick={() => set(value + 1)} aria-label="Augmenter">+</button>
      </div>
    </div>
  )
}

export function ForfaitsSheet({ onClose }: { onClose: () => void }) {
  const e = useEngine()
  const s = e.state
  return (
    <Sheet title="Forfaits et marketing" img={icon('forfait')} onClose={onClose}>
      <Bookings />
      <label className="toggle-row">
        <span><b>Tarif automatique</b><br /><span className="muted">Suit tout seul le prix juste, au meilleur compromis entre recette et satisfaction. Touche − ou + pour reprendre la main.</span></span>
        <input type="checkbox" role="switch" checked={s.autoPrice} onChange={(ev) => { e.setAutoPrice(ev.target.checked); haptic('success') }} />
      </label>
      <PriceControl label="Journée" value={s.price} fair={sim.fairPrice(s)} set={(n) => e.setPrice(n)} />
      <PriceControl label="Demi-journée (après 13 h)" value={s.priceHalf} fair={sim.fairHalf(s)} set={(n) => e.setPriceHalf(n)} />
      <p className="muted">Affluence prévue aujourd’hui : environ <b>{sim.expectedRiders(s)}</b> riders. Plus cher que le prix juste : moins de monde et moins de satisfaction.</p>
      <div className="manager">
        <img src={icon('marketing')} alt="" />
        <p className="grow"><b>Campagne de pub</b><br /><span className="muted">+50 % d’affluence pendant 2 jours</span></p>
        <button className="btn gem" disabled={s.gems < sim.BOOST_GEMS} onClick={() => e.buyBoost()}><img src={icon('gemme')} alt="" />{sim.BOOST_GEMS}</button>
      </div>
      <div className="manager">
        <img src={icon('argent')} alt="" />
        <p className="grow"><b>Échanger des gemmes</b><br /><span className="muted">10 gemmes → {eur(sim.cashForGems(s))}</span></p>
        <button className="btn gem" disabled={s.gems < 10} onClick={() => e.exchangeGems()}><img src={icon('gemme')} alt="" />10</button>
      </div>
    </Sheet>
  )
}
