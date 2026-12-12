// Retour haptique : vibration Android, et sur iPhone (iOS 18+) l'astuce de l'interrupteur natif
// dont le basculement déclenche un léger « tic » du Taptic Engine.
let label: HTMLLabelElement | null = null
function iosTick() {
  if (!label) {
    const input = document.createElement('input')
    input.type = 'checkbox'
    input.setAttribute('switch', '')
    input.id = 'haptic-switch'
    input.style.display = 'none'
    label = document.createElement('label')
    label.htmlFor = 'haptic-switch'
    label.style.display = 'none'
    document.body.append(input, label)
  }
  label.click()
}
let enabled = localStorage.getItem('bikeland-haptics') !== 'off'
export const hapticsOn = () => enabled
export function setHaptics(on: boolean) {
  enabled = on
  localStorage.setItem('bikeland-haptics', on ? 'on' : 'off')
}
/** light : tap ; success : achat ; heavy : combo, niveau. */
export function haptic(kind: 'light' | 'success' | 'heavy' = 'light') {
  if (!enabled) return
  try {
    if ('vibrate' in navigator && typeof navigator.vibrate === 'function' && !/iPhone|iPad/.test(navigator.userAgent)) {
      navigator.vibrate(kind === 'light' ? 8 : kind === 'success' ? [12, 40, 12] : [20, 50, 30])
      return
    }
    iosTick()
    if (kind !== 'light') setTimeout(iosTick, 90)
    if (kind === 'heavy') setTimeout(iosTick, 180)
  } catch { /* pas de retour haptique */ }
}
