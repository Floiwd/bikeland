# BikeLand

Jeu mobile de gestion de bike park VTT (web, PWA, portrait iPhone).
Transforme une colline vide en bike park de référence, piste après piste.

**Jouer :** https://floiwd.github.io/bikeland/

## Version 0.1 (prototype jouable)

- Une montagne, 3 pistes prétracées (1 verte, 2 bleues dont une à ouvrir).
- Aménagement en deux taps : pastille « + » sur la piste, puis élément dans la roue
  (virage relevé, bosses, passerelle, table de saut).
- Flux d'arrivées : parking → caisse (forfait journée) → navette → pistes → café → départ.
- Caisse, navette et café améliorables (2 à 3 axes chacun), recette à récolter à la main
  (bulles jaunes) ou par un gérant, coffre plafonné.
- Prix du forfait réglable, satisfaction du parc qui influence l'affluence.
- Journée de 4 min réelles, vitesse ×1 / ×2 / ×4.
- Gains hors ligne des bâtiments avec gérant (8 h max), sauvegarde locale automatique.

Graphismes : fond peint et sprites isométriques générés par IA (dossier `public/art`, coordonnées dans `src/game/art.json`). Glisse le doigt pour faire défiler la vue.

## Développement

```bash
npm install
npm run dev      # serveur local (accessible depuis le téléphone sur le même Wi-Fi)
npm test         # tests de la simulation
npm run build    # version de production dans dist/
```

Pile : Vite, React (interface), PixiJS 8 (scène), TypeScript.

- `src/game/data.ts` : géométrie, pistes, bâtiments, catalogue
- `src/game/sim.ts` : simulation pure (testée dans `sim.test.ts`)
- `src/game/engine.ts` : état, boucle, sauvegarde, actions
- `src/game/render.ts` : affichage PixiJS
- `src/ui/` : interface React
