// En tactile, un appui sur la carte ouvre un panneau dès que le doigt se lève, puis le navigateur envoie un « click »
// au même endroit : il tombait sur le bouton apparu sous le doigt (style de la roue, achat d'un terrain…).
// On ignore donc tout click dont l'appui a commencé sur la carte.
let onMap = false
document.addEventListener('pointerdown', (e) => { onMap = e.target instanceof HTMLCanvasElement }, true)
document.addEventListener('click', (e) => {
  // detail vaut 0 pour un click du clavier ou d'un lecteur d'écran
  if (!onMap || e.detail === 0 || e.target instanceof HTMLCanvasElement) return
  onMap = false
  e.stopPropagation()
  e.preventDefault()
}, true)
