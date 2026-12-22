import { haptic } from '../haptics'
import * as sim from '../../game/sim'
import { useEngine } from '../context'
import { icon, eur } from '../format'
import { campaignDays } from '../../game/progress'
import { tillTalk } from '../../game/content/bulletin'
import { heardToday, nextCampaign, runningCampaign } from '../../game/content/campaigns'
import { fr } from '../content/text'
import { contentImg } from '../content/img'
import { GemPerks } from './Progression'

import { useRepeat } from '../common/Buy'

export function PriceControl({ label, value, fair, set }: { label: string; value: number; fair: number; set: (n: number) => void }) {
  const diff = value - fair
  const less = useRepeat(() => set(value - 1))
  const more = useRepeat(() => set(value + 1))
  return (
    <div className="price-box">
      <div className="price-label"><b>{label}</b><span className={'muted ' + (diff > 3 ? 'bad' : diff < -3 ? 'cheap' : 'ok')}>Prix juste : {eur(fair)}</span></div>
      <div className="price">
        <button {...less} aria-label="Baisser">−</button>
        <b>{eur(value)}</b>
        <button {...more} aria-label="Augmenter">+</button>
      </div>
    </div>
  )
}

export function ForfaitsPane() {
  const e = useEngine()
  const s = e.state
  const running = runningCampaign(s)
  const next = nextCampaign(s)
  return (
    <>
      <label className="toggle-row">
        <span><b>Tarif automatique</b><br /><span className="muted">Suit tout seul le prix juste, au meilleur compromis entre recette et satisfaction. Touche − ou + pour reprendre la main.</span></span>
        <input type="checkbox" role="switch" checked={s.autoPrice} onChange={(ev) => { e.setAutoPrice(ev.target.checked); haptic('success') }} />
      </label>
      <PriceControl label="Journée" value={s.price} fair={sim.fairPrice(s)} set={(n) => e.setPrice(n)} />
      <PriceControl label="Demi-journée (après 13 h)" value={s.priceHalf} fair={sim.fairHalf(s)} set={(n) => e.setPriceHalf(n)} />
      <p className="dare"><img src={contentImg('gerants/caisse')} alt="" /><span><b>Maurice</b>, à la caisse<br />« {tillTalk(s)} »</span></p>
      <p className="muted">Affluence prévue aujourd’hui : environ <b>{sim.expectedRiders(s)}</b> riders. Plus cher que le prix juste : moins de monde et moins de satisfaction.</p>
      {running && <p className="dare"><img src={contentImg(running.img)} alt="" /><span><b>{fr(`En ce moment : ${running.name}`)}</b><br />{fr(heardToday(s, running))}</span></p>}
      <div className="manager">
        <img src={icon('marketing')} alt="" />
        <p className="grow"><b>Campagne de pub</b><br /><span className="muted">+50 % d’affluence pendant {campaignDays(s)} jours</span><br /><span className="muted">{fr(`Prochaine idée : ${next.name}, « ${next.slogan} »`)}</span></p>
        <button className="btn gem" disabled={s.gems < sim.BOOST_GEMS} onClick={() => e.buyBoost()}><img src={icon('gemme')} alt="" />{sim.BOOST_GEMS}</button>
      </div>
      <div className="manager">
        <img src={icon('argent')} alt="" />
        <p className="grow"><b>Échanger des gemmes</b><br /><span className="muted">10 gemmes → {eur(sim.cashForGems(s))}</span></p>
        <button className="btn gem" disabled={s.gems < 10} onClick={() => e.exchangeGems()}><img src={icon('gemme')} alt="" />10</button>
      </div>
      <GemPerks />
    </>
  )
}
