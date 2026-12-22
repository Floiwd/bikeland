import { useEffect, useRef, useState } from 'react'
import { WORLDS } from '../../game/data'
import { haptic } from '../haptics'
import * as sim from '../../game/sim'
import * as save from '../../game/save'
import { useEngine } from '../context'
import { icon, eur } from '../format'

export function SavePanel() {
  const e = useEngine()
  const [msg, setMsg] = useState('')
  const [code, setCode] = useState('')
  const [mode, setMode] = useState<'idle' | 'code' | 'paste' | 'history'>('idle')
  const [input, setInput] = useState('')
  const [plan, setPlan] = useState<save.ImportPlan | null>(null)
  const [snaps, setSnaps] = useState<save.SnapshotInfo[]>([])
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [persisted, setPersisted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  useEffect(() => { save.isPersisted().then(setPersisted) }, [])
  const ago = Math.max(0, Math.round((Date.now() - save.lastSavedAt()) / 1000))
  const lastExp = save.lastExportAt()
  const expDays = lastExp ? Math.floor((Date.now() - lastExp) / 86400000) : -1

  const exportFile = async () => {
    e.save()
    const r = await save.exportFile(e.state)
    setMsg(r === 'shared' ? 'Fichier exporté. Garde-le dans Fichiers ou iCloud Drive.' : r === 'downloaded' ? 'Fichier téléchargé (dossier Téléchargements).' : '')
    if (r !== 'cancelled') haptic('success')
  }
  const readPlan = async (text: string) => {
    const p = await save.parseImport(text)
    if (!p) { setMsg('Sauvegarde illisible : le fichier ou le code est incomplet ou abîmé.'); haptic('light'); return }
    setPlan(p); setMsg('')
  }
  const onFile = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    const f = ev.target.files?.[0]
    ev.target.value = ''
    if (f) await readPlan(await f.text())
  }
  const makeCode = async () => {
    e.save()
    const c = await save.exportCode(e.state)
    setCode(c); setMode('code')
    try { await navigator.clipboard.writeText(c); setMsg('Code copié : colle-le dans tes notes ou envoie-le-toi.') } catch { setMsg('Sélectionne le code et copie-le.') }
  }
  const openHistory = async () => {
    if (mode === 'history') { setMode('idle'); return }
    setSnaps(await save.listSnapshots()); setConfirmId(null); setMode('history'); setMsg('')
  }
  const restoreSnap = async (id: number) => {
    const st = await save.loadSnapshot(id)
    if (!st) { setMsg('Cette copie est abîmée.'); return }
    await e.load(st); haptic('success'); setMode('idle'); setConfirmId(null)
  }
  const worldName = (id: string) => WORLDS.find((w) => w.id === id)?.name ?? id

  return (
    <div className="savebox">
      <div className="savebox-head">
        <img src={icon('cloud')} alt="" onError={(ev) => ((ev.target as HTMLImageElement).style.display = 'none')} />
        <span><b>Sauvegarde</b><br /><span className="muted">
          {save.lastSavedAt() ? `Enregistrée il y a ${ago < 60 ? `${ago} s` : `${Math.round(ago / 60)} min`}` : 'Pas encore enregistrée'} · double copie sur cet appareil{persisted ? ', protégée' : ''}
        </span></span>
      </div>
      {(expDays < 0 || expDays >= 3) && (
        <p className="save-hint">{expDays < 0 ? 'Tu n’as jamais exporté ta partie.' : `Dernier export il y a ${expDays} jours.`} Exporte un fichier de temps en temps : c’est ta seule copie si l’iPhone efface les données du site ou si tu changes d’appareil.</p>
      )}
      <div className="row">
        <button className="btn green" onClick={exportFile}>Exporter un fichier</button>
        <button className="btn ghost" onClick={() => fileRef.current?.click()}>Importer</button>
        <input ref={fileRef} type="file" accept=".json,application/json,text/plain" hidden onChange={onFile} />
      </div>
      <div className="row">
        <button className="btn ghost" onClick={openHistory}>Copies auto</button>
        <button className="btn ghost" onClick={() => { if (mode === 'code' || mode === 'paste') setMode('idle'); else makeCode() }}>Code texte</button>
      </div>
      {plan && (
        <div className="import-plan">
          <b>Importer cette sauvegarde ?</b>
          {plan.createdAt && <span className="muted small">Créée {save.fmtDate(plan.createdAt)}</span>}
          <ul>{Object.entries(plan.states).map(([w, st]) => <li key={w}>{worldName(w)} : niveau {sim.parkLevel(st)}, jour {st.totalDays}, {eur(st.money)}</li>)}</ul>
          <span className="muted small">Ces montagnes seront remplacées. Ta partie actuelle est d’abord mise dans les copies auto.</span>
          <div className="row">
            <button className="btn danger" onClick={() => save.applyImport(plan, e.state)}>Remplacer</button>
            <button className="btn ghost" onClick={() => setPlan(null)}>Annuler</button>
          </div>
        </div>
      )}
      {mode === 'history' && (
        <div className="snaps">
          {snaps.length === 0 && <p className="muted small">Pas encore de copie : une copie est faite toutes les 3 minutes de jeu et à chaque nouveau jour.</p>}
          {snaps.map((x) => (
            <div key={x.id} className="snap">
              <span className="grow"><b>{x.reason}</b><br /><span className="muted small">{save.fmtDate(x.savedAt)} · niv. {x.level} · jour {x.day} · {eur(x.money)}</span></span>
              {confirmId === x.id
                ? <button className="btn danger" onClick={() => restoreSnap(x.id)}>Confirmer</button>
                : <button className="btn ghost" onClick={() => setConfirmId(x.id)}>Revenir</button>}
            </div>
          ))}
        </div>
      )}
      {mode === 'code' && (
        <>
          <textarea className="code" readOnly value={code} onFocus={(ev) => ev.target.select()} rows={3} />
          <div className="row">
            {'share' in navigator && <button className="btn ghost" onClick={() => navigator.share({ title: 'Sauvegarde BikeLand', text: code }).catch(() => {})}>Partager</button>}
            <button className="btn ghost" onClick={() => { setMode('paste'); setMsg('') }}>Coller un code</button>
          </div>
        </>
      )}
      {mode === 'paste' && (
        <>
          <textarea className="code" value={input} onChange={(ev) => setInput(ev.target.value)} placeholder="Colle ton code ici (BKL2-… ou BKL1-…)" rows={3} />
          <button className="btn danger wide" disabled={!input.trim()} onClick={() => readPlan(input)}>Lire ce code</button>
        </>
      )}
      {msg && <p className="muted small">{msg}</p>}
    </div>
  )
}
