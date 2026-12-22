// Taille du texte des panneaux : la taille réglée dans iOS ne s'applique pas aux pages web.
const KEY = 'bikeland-grand-texte'
export const bigText = () => localStorage.getItem(KEY) === 'oui'
const apply = () => document.documentElement.classList.toggle('grand', bigText())
export function setBigText(on: boolean) {
  localStorage.setItem(KEY, on ? 'oui' : 'non')
  apply()
}
apply()
