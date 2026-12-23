#!/usr/bin/env python3
"""Bâtiments du canyon et de l'île : découpe les planches IA (fond transparent, 3 colonnes × 2 rangées).

Usage : python3 scripts/batiments.py <dossier des planches>
Elles sont dans le dossier partagé du projet : sprites/batiments-pays/<montagne>-<numéro>.png.
Produit public/art/batiments/<nom>-<montagne>.png et src/game/batiments.json (taille et centre de la dalle).
Chaque dalle reprend la largeur de celle des Alpes : le bâtiment tient sur le même terrain.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/art/batiments'
SHEETS = {
    'ile-1': ['caisse', 'cafe', 'snack', 'hebergement', 'spa', 'resto'],
    'ile-2': ['location', 'toilettes', 'atelier', 'boutique', 'secours', 'ecole'],
}
art = json.loads((ROOT / 'src/game/art.json').read_text())['sprites']
OUT.mkdir(parents=True, exist_ok=True)
done = {}
for sheet, names in SHEETS.items():
    world = sheet.split('-')[0]
    im = Image.open(SRC / f'{sheet}.png').convert('RGBA')
    w, h = im.width / 3, im.height / 2 - 10  # un toit de la deuxième rangée monte un peu haut
    for i, name in enumerate(names):
        cell = im.crop((int(i % 3 * w), int(i // 3 * h), int((i % 3 + 1) * w), int(h) if i < 3 else im.height))
        cell = cell.crop(cell.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())
        # réduction en alpha prémultiplié : pas de liseré sur les bords
        k = art[name]['w'] / cell.width
        cell = cell.convert('RGBa').resize((art[name]['w'], round(cell.height * k)), Image.LANCZOS).convert('RGBA')
        a = np.asarray(cell.getchannel('A')) > 128
        rows = lambda col: np.flatnonzero(a[:, col]).max() - 2
        middle = (rows(3) + rows(cell.width - 4)) / 2  # les coins gauche et droit de la dalle
        cell.save(OUT / f'{name}-{world}.png', optimize=True)
        done.setdefault(world, {})[name] = {'w': cell.width, 'h': cell.height, 'footCenter': [0.5, round(middle / cell.height, 3)]}
(ROOT / 'src/game/batiments.json').write_text(json.dumps(done, separators=(',', ':')) + '\n')
print({w: len(v) for w, v in done.items()})
