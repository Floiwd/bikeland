import { useRef } from 'react'

/**
 * Voile derrière une feuille : un appui dessus la ferme.
 * L'appui doit avoir commencé sur le voile : sinon le « click » que le navigateur envoie juste après
 * le tap sur la carte (celui qui vient d'ouvrir la feuille) la refermerait aussitôt.
 */
export function Backdrop({ className, onClose }: { className: string; onClose: () => void }) {
  const pressed = useRef(false)
  return (
    <div className={className} onPointerDown={() => { pressed.current = true }}
      onClick={() => { if (pressed.current) { pressed.current = false; onClose() } }} />
  )
}
