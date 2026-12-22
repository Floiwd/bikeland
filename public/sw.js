// Service worker : démarrage rapide et jeu jouable hors connexion.
// - page : réseau d'abord (4 s maximum), sinon la dernière version gardée
// - assets/ : noms uniques à chaque version, donc cache d'abord
// - art/ : cache d'abord, une image n'est retéléchargée que si son empreinte change
const ART = /*ART*/ {} // rempli à la construction (scripts/optimize-art.ts)
const PAGES = 'bikeland-pages-v2'
const ASSETS = 'bikeland-assets-v2'
const IMAGES = 'bikeland-art-v2'
const MAX_ASSETS = 60 // quelques versions, le reste est supprimé
const ROOT = new URL('./', self.location.href).href

self.addEventListener('install', () => { self.skipWaiting() })
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keep = [PAGES, ASSETS, IMAGES]
    for (const k of await caches.keys()) if (k.startsWith('bikeland-') && !keep.includes(k)) await caches.delete(k)
    const images = await caches.open(IMAGES)
    const wanted = new Set(Object.keys(ART).map(artKey))
    for (const r of await images.keys()) if (!wanted.has(r.url)) await images.delete(r)
    await self.clients.claim()
  })())
})

const artKey = (path) => `${ROOT}${path}?v=${ART[path]}`

/** Garde une copie sans jamais faire échouer la réponse (stockage plein, navigation privée). */
async function store(name, key, res) {
  if (res.status !== 200) return
  try {
    const c = await caches.open(name)
    await c.put(key, res)
    if (name === ASSETS) {
      const all = await c.keys()
      for (const old of all.slice(0, Math.max(0, all.length - MAX_ASSETS))) await c.delete(old)
    }
  } catch { /* tant pis */ }
}

async function cacheFirst(e, name, key, options) {
  const hit = await caches.match(key, { cacheName: name })
  if (hit) return hit
  const res = await fetch(e.request, options)
  e.waitUntil(store(name, key, res.clone()))
  return res
}

async function networkFirst(e, key, timeout) {
  const net = fetch(e.request).then((res) => {
    e.waitUntil(store(PAGES, key, res.clone()))
    return res
  })
  const saved = await caches.match(key, { cacheName: PAGES })
  if (!saved) return net
  return Promise.race([net.catch(() => saved), new Promise((r) => setTimeout(() => r(saved), timeout))])
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || !url.href.startsWith(ROOT)) return
  const path = url.href.slice(ROOT.length).split(/[?#]/)[0]
  if (path.startsWith('assets/')) e.respondWith(cacheFirst(e, ASSETS, url.href))
  // no-cache : le navigateur revalide sa propre copie, qui peut dater de la version précédente
  else if (ART[path]) e.respondWith(cacheFirst(e, IMAGES, artKey(path), { cache: 'no-cache' }))
  else e.respondWith(networkFirst(e, e.request.mode === 'navigate' ? ROOT : url.href, 4000))
})

// Premier lancement : on garde ce que la page a chargé avant nous, plus les icônes et portraits de l'interface.
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'garder') return
  e.waitUntil((async () => {
    const todo = new Map([[ROOT, PAGES]])
    for (const u of e.data.urls) {
      const url = u.split(/[?#]/)[0]
      if (!url.startsWith(ROOT)) continue
      const path = url.slice(ROOT.length)
      if (path.startsWith('assets/')) todo.set(url, ASSETS)
      else if (ART[path]) todo.set(ROOT + path, IMAGES)
    }
    for (const path of Object.keys(ART)) if (/^art\/(ui|portraits)\//.test(path)) todo.set(ROOT + path, IMAGES)
    await Promise.all([...todo].map(async ([url, name]) => {
      const key = name === IMAGES ? artKey(url.slice(ROOT.length)) : url
      if (await caches.match(key, { cacheName: name })) return
      try { await store(name, key, await fetch(url, { cache: 'no-cache' })) } catch { /* au prochain lancement */ }
    }))
  })())
})
