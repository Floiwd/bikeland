#!/usr/bin/env python3
"""Aménagements du canyon : l'herbe et la mousse des images des Alpes deviennent des touffes sèches et du sable.

Usage : python3 scripts/amenagements.py   (à relancer après scripts/atlas.py)
Part des dessins de l'atlas (el-*) et produit public/art/amenagements/<nom>-canyon.png, à la même taille :
la forme, l'ancre et la trajectoire des riders ne changent pas.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/art/amenagements'
OUT.mkdir(parents=True, exist_ok=True)
anim = json.loads((ROOT / 'src/game/atlas.json').read_text())['anim']
atlas = Image.open(ROOT / 'public/art/anim.webp').convert('RGBA')


WOOD = {'wallride', 'northshore', 'gue', 'spirale', 'rampe', 'rondin', 'quarter', 'dalle', 'pont', 'tremplin', 'cascade'}  # comme OWN_COLOR (render.ts)

# dans l'atlas, la bascule n'a que son socle (la planche bouge à part) ; bascule-canyon.png, entière, reste l'image des menus
FILE = {'bascule': 'bascule-socle'}


def dry(im: Image.Image, soil: tuple) -> Image.Image:
    px = np.asarray(im).astype(float)
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    top = np.maximum(px[..., :3].max(-1), 1)
    # part de végétal : le vert domine le rouge et, bien plus, le bleu (l'eau garde sa couleur)
    leaf = np.clip((g - r * 0.93) / top / 0.07, 0, 1) * np.clip((g - b) / top / 0.12 - 0.35, 0, 1)
    light = 0.35 * r + 0.5 * g + 0.15 * b
    sage = np.stack([light * 1.25 + 28, light * 1.1 + 24, light * 0.92 + 20], -1)
    straw = np.stack([light * 1.4 + 38, light * 1.06 + 26, light * 0.78 + 18], -1)
    k = np.clip((light - 55) / 60, 0, 1)[..., None]
    out = px.copy()
    out[..., :3] = px[..., :3] * soil * (1 - leaf[..., None]) + (sage * (1 - k) + straw * k) * leaf[..., None]
    # le bord de la dalle se fond dans le sable là où il n'y a que des plantes et de la terre
    solid = np.pad(px[..., 3] > 40, 1)
    edge = np.clip(ndimage.distance_transform_edt(solid)[1:-1, 1:-1] / 12, 0, 1)
    low = np.clip(ndimage.gaussian_filter(leaf, 6) * 5, 0, 1)
    out[..., 3] = px[..., 3] * (1 - low * (1 - edge))
    return Image.fromarray(np.clip(out, 0, 255).round().astype('uint8'))


names = [k[3:] for k in anim if k.startswith('el-')]
for name in names:
    x, y, w, h = anim[f'el-{name}'][:4]
    soil = (1.12, 1.1, 1.06) if name in WOOD else (1.36, 1.2, 1.12)  # la terre prend la couleur claire des pistes du canyon
    dry(atlas.crop((x, y, x + w, y + h)), soil).save(OUT / f'{FILE.get(name, name)}-canyon.png', optimize=True)
print(len(names), 'aménagements')
