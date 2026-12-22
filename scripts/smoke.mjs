// Essai du jeu construit (dist/) dans un vrai navigateur : aucune erreur, aucun fichier manquant,
// sur les trois montagnes, puis relance hors connexion. Usage : npm run build && npm run smoke
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const LOCAL = '/opt/pw-browsers/chromium'
const server = await preview({ preview: { port: 4180 }, logLevel: 'error' })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch({
  ...(existsSync(LOCAL) ? { executablePath: LOCAL } : { channel: 'chrome' }),
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
})
const problems = []
// identifiants lus dans le code, pour que tout nouvel élément soit essayé sans y penser
const ELEMENTS = [...readFileSync('src/game/data.ts', 'utf8').matchAll(/\{ id: '([a-z]+)', name: '[^']+', cost: \d+, fun: /g)].map((m) => m[1])
if (ELEMENTS.length < 10) problems.push('liste des éléments introuvable dans data.ts')
const ready = (page) => page.waitForFunction(() => window.bikeland && document.querySelector('.canvas canvas') && !document.querySelector('.loading'), null, { timeout: 60_000 })

async function open(world) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await context.newPage()
  page.on('pageerror', (e) => problems.push(`${world} : ${e.message}`))
  // une erreur d'affichage est rattrapée par le jeu, qui la signale dans la console
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push(`${world} : ${m.text()}`) })
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`${world} : ${r.status()} ${r.url()}`) })
  // le serveur local renvoie la page d'accueil à la place d'un fichier absent
  page.on('response', (r) => { if (/\.(png|webp|js|css|woff2)$/.test(r.url()) && r.headers()['content-type']?.includes('html')) problems.push(`${world} : absent ${r.url()}`) })
  await page.addInitScript((w) => { if (!localStorage.getItem('bikeland-world')) localStorage.setItem('bikeland-world', w) }, world)
  await page.goto(url)
  await ready(page)
  return { context, page }
}

await Promise.all(['alpes', 'canyon', 'ile'].map(async (world) => {
  const { context, page } = await open(world)
  // quatre jours en accéléré, tout ouvert, avec l'affichage qui suit
  const state = await page.evaluate(async (els) => {
    const e = window.bikeland
    e.state.money = 1e6
    for (const p of Object.values(e.state.pistes)) { p.open = true; p.lit = true }
    for (let d = 0; d < 4; d++) {
      for (let i = 0; i < 900; i++) e.update(0.1)
      e.structVersion++
      await new Promise((r) => setTimeout(r, 300))
    }
    for (let i = 0; i < 9000 && e.state.totalDays < 3; i++) e.update(0.1)
    e.save()
    // chaque élément de piste doit s'afficher : une image absente fige la partie
    const slots = Object.values(e.state.pistes)
    const kept = slots.map((p) => p.slots)
    for (let i = 0; i < els.length; i += 4) {
      slots[0].slots = [0, 1, 2, 3].map((k) => els[i + k] ?? null)
      e.structVersion++
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    }
    slots.forEach((p, i) => { p.slots = kept[i] })
    e.structVersion++
    return { day: e.state.totalDays, money: e.state.money, lastRiders: e.state.lastDay?.riders ?? 0 }
  }, ELEMENTS)
  if (!(state.day >= 2 && Number.isFinite(state.money) && state.lastRiders > 0)) problems.push(`${world} : partie anormale ${JSON.stringify(state)}`)
  if (world === 'canyon') {
    // redessiner la carte (à chaque achat et chaque matin) ne doit rien laisser en mémoire : iOS ferme les pages trop lourdes
    const cdp = await context.newCDPSession(page)
    const heap = async () => {
      await cdp.send('HeapProfiler.collectGarbage')
      return (await cdp.send('Runtime.getHeapUsage')).usedSize / 1e6
    }
    const redraw = (n) => page.evaluate(async (count) => {
      window.bikeland.paused = true
      for (let i = 0; i < count; i++) {
        window.bikeland.structVersion++
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      }
    }, n)
    await redraw(5)
    const before = await heap()
    await redraw(80)
    const grown = (await heap()) - before
    console.log(`mémoire après 80 redessins : +${grown.toFixed(1)} Mo`)
    if (grown > 4) problems.push(`fuite de mémoire : +${grown.toFixed(1)} Mo après 80 redessins de la carte`)
  }
  if (world === 'alpes') {
    await page.waitForFunction(async () => (await caches.keys()).includes('bikeland-pages-v2'), null, { timeout: 20_000, polling: 500 })
    await page.waitForTimeout(1500)
    await context.setOffline(true)
    await page.reload()
    await ready(page)
    const day = await page.evaluate(() => window.bikeland.state.totalDays)
    if (day < state.day) problems.push(`hors connexion : la partie a reculé du jour ${state.day} au jour ${day}`)
  }
  console.log(`${world} : jour ${state.day}, ${state.lastRiders} riders`)
  await context.close()
}))
await browser.close()
await server.close()
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1) }
console.log('Tout va bien')
process.exit(0)
