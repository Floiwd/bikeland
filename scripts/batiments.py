#!/usr/bin/env python3
"""Bâtiments du canyon et de l'île : découpe les planches IA (fond transparent, 3 colonnes × 2 rangées).

Usage : python3 scripts/batiments.py <dossier des planches>
Elles sont dans le dossier partagé du projet : sprites/batiments-pays/<montagne>-<numéro>.png.
Produit public/art/batiments/<nom>-<montagne>.png (et solaire-mat-<montagne>.png, sans pales) et src/game/batiments.json (taille et centre de la dalle).
Chaque dalle reprend la largeur de celle des Alpes : le bâtiment tient sur le même terrain.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/art/batiments'
SHEETS = {
    'ile-1': ['caisse', 'cafe', 'snack', 'hebergement', 'spa', 'resto'],
    'ile-2': ['location', 'toilettes', 'atelier', 'boutique', 'secours', 'ecole'],
    'ile-3': ['pumptrack', 'lavage', 'camping', 'bureau', 'solaire', 'parking2'],
    'ile-4': ['piquenique', 'ebike', 'parcenfants', 'glacier', 'photo', 'airbag'],
    'ile-5': ['scene', 'musee', 'tyrolienne', 'observatoire', 'telecabine', 'navette'],
    'ile-6': ['parking', 'chantier', 'depart', 'arrivee', 'tribune', 'podium'],
    'canyon-1': ['caisse', 'cafe', 'snack', 'hebergement', 'spa', 'resto'],
    'canyon-2': ['location', 'toilettes', 'atelier', 'boutique', 'secours', 'ecole'],
    'canyon-3': ['pumptrack', 'lavage', 'camping', 'bureau', 'solaire', 'parking2'],
    'canyon-4': ['piquenique', 'ebike', 'parcenfants', 'glacier', 'photo', 'airbag'],
    'canyon-5': ['scene', 'musee', 'tyrolienne', 'observatoire', 'telecabine', 'navette'],
    'canyon-6': ['parking', 'chantier', 'depart', 'arrivee', 'tribune', 'podium'],
}
art = json.loads((ROOT / 'src/game/art.json').read_text())['sprites']
HAZE = {'ile-4': 205}  # planche livrée avec un voile autour des bâtiments : on l'efface sous cette opacité
# l'éolienne est peinte sans pales : le jeu les fait tourner sur le mât (scene/life.ts), la vignette des menus les reçoit ici
HUB = {'ile': (144, 9), 'canyon': (150, 12)}
SLIM = {'tyrolienne-ile': 200, 'tyrolienne-canyon': 215}  # tours très hautes sur une petite dalle : moins larges que celle des Alpes
AIR, ROTOR = 50, 0.82  # place laissée au-dessus du mât, taille des pales
OUT.mkdir(parents=True, exist_ok=True)
done = {}
for sheet, names in SHEETS.items():
    world = sheet.split('-')[0]
    im = Image.open(SRC / f'{sheet}.png').convert('RGBA')
    if sheet in HAZE:
        lo = HAZE[sheet]
        im.putalpha(im.getchannel('A').point(lambda v: min(254, max(0, (v - lo) * 254 // (246 - lo)))))
    # un bâtiment déborde parfois de sa case : chaque morceau dessiné va au bâtiment dont le centre est le plus proche
    alpha = np.asarray(im.getchannel('A'))
    labels, n = ndimage.label(alpha > 24, np.ones((3, 3)))
    sizes = ndimage.sum_labels(np.ones_like(labels), labels, range(1, n + 1))
    middles = np.array(ndimage.center_of_mass(labels > 0, labels, range(1, n + 1)))
    big = sorted(np.argsort(sizes)[-6:], key=lambda j: (middles[j][0] > im.height / 2, middles[j][1]))
    owner = np.array([0] + [1 + int(np.argmin([np.hypot(*(m - middles[j])) for j in big])) for m in middles])[labels]
    for i, name in enumerate(names):
        cell = im.copy()
        cell.putalpha(Image.fromarray(np.where(owner == i + 1, alpha, 0).astype('uint8')))
        cell = cell.crop(cell.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())
        # réduction en alpha prémultiplié : pas de liseré sur les bords
        width = SLIM.get(f'{name}-{world}', art[name]['w'])
        k = width / cell.width
        cell = cell.convert('RGBa').resize((width, round(cell.height * k)), Image.LANCZOS).convert('RGBA')
        a = np.asarray(cell.getchannel('A')) > 128
        rows = lambda col: np.flatnonzero(a[:, col]).max() - 2
        middle = (rows(3) + rows(cell.width - 4)) / 2  # les coins gauche et droit de la dalle
        if name == 'solaire':
            mast = Image.new('RGBA', (cell.width, cell.height + AIR))
            mast.paste(cell, (0, AIR))
            mast.save(OUT / f'solaire-mat-{world}.png', optimize=True)
            x, y, bw, bh, ax, ay = json.loads((ROOT / 'src/game/atlas.json').read_text())['anim']['rotor']
            blades = Image.open(ROOT / 'public/art/anim.webp').convert('RGBA').crop((x, y, x + bw, y + bh))
            blades = blades.convert('RGBa').resize((round(bw * ROTOR), round(bh * ROTOR)), Image.LANCZOS).convert('RGBA')
            cell, middle = mast.copy(), middle + AIR
            hub = HUB[world]
            layer = Image.new('RGBA', cell.size)
            layer.paste(blades, (round(hub[0] - ax * blades.width), round(hub[1] + AIR - ay * blades.height)))
            cell.alpha_composite(layer)
        cell.save(OUT / f'{name}-{world}.png', optimize=True)
        done.setdefault(world, {})[name] = {'w': cell.width, 'h': cell.height, 'footCenter': [0.5, round(middle / cell.height, 3)]}
(ROOT / 'src/game/batiments.json').write_text(json.dumps(done, separators=(',', ':')) + '\n')
print({w: len(v) for w, v in done.items()})
