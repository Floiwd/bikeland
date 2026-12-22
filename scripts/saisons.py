#!/usr/bin/env python3
"""Choisit où poser le décor de saison (fleurs, neige, arbres, feuilles) sur les trois montagnes.

Usage : python3 scripts/saisons.py     (à relancer quand un fond de carte ou un tracé change)
Lit public/art/carte-*.webp et src/game/carte.json, écrit src/game/saisons.json :
pour chaque montagne, des listes de [x, y] en unités du monde, sur de l'herbe ou du sable dégagé,
loin des pistes, de la route, des terrains et de la place du village.
"""
import json, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
carte = json.loads((ROOT / 'src/game/carte.json').read_text())
art = json.loads((ROOT / 'src/game/art.json').read_text())
large = art['background']['large']
W, H = 1500, 2000  # une case = une unité du monde
OX, OY = large['offset'][0] / 2, large['offset'][1] / 2


# hameaux peints dans le fond (x0, y0, x1, y1) : rien sur les toits ni sur l'eau
HAMLETS = {'alpes': [(150, 1715, 600, 1985), (655, 1880, 760, 1970)], 'canyon': [(70, 1640, 690, 2000), (730, 1820, 860, 2000)], 'ile': [(40, 1680, 760, 2000)]}
DETAIL = {'alpes': 64, 'canyon': 52, 'ile': 100}


def ground(im, world):
    """Sol dégagé : bonne couleur et peu de détails autour."""
    a = np.asarray(im).astype(np.int32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    if world == 'canyon':
        ok = (r > 185) & (g > 130) & (b > 70) & (r - b > 55)
    else:
        ok = (g > r) & (g > b + 45) & (g > 105)
    lum = im.convert('L')
    detail = np.abs(np.asarray(lum).astype(int) - np.asarray(lum.filter(ImageFilter.GaussianBlur(4))).astype(int))
    detail = np.asarray(Image.fromarray(np.minimum(255, detail * 8).astype(np.uint8)).filter(ImageFilter.BoxBlur(9)))
    part = np.asarray(Image.fromarray((ok * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(8)))
    return (part > 195) & (detail < DETAIL[world])


def build(world):
    c = carte[world]
    im = Image.open(ROOT / 'public/art' / c['file']).convert('RGB').resize((W, H), Image.LANCZOS)
    ok = ground(im, world)
    tracks = [*c['trails'].values(), c['road'], large['accessRoad']['points']]
    for t in large['newTrails'].values() if 'newTrails' in large else art['background']['newTrails'].values():
        tracks += [t['points'], [t['lift']['bas'], t['lift']['haut']]]
    # un point tous les 10 px au plus, pour ne rien laisser passer entre deux points
    paths = np.array([(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k) for t in tracks for a, b in zip(t, t[1:])
                      for k in np.arange(0, 1, 10 / max(10, np.hypot(b[0] - a[0], b[1] - a[1])))], float) / 2
    lots = np.array(list(c['lots'].values()), float) / 2
    rnd = random.Random(7)

    def free(x, y, up, side):
        """Rien d'important dans la zone couverte par le dessin (up : hauteur, side : demi-largeur)."""
        dx, dy = paths[:, 0] - x, paths[:, 1] - y
        if ((abs(dx) < side + 12) & (dy > -up - 14) & (dy < 26)).any():
            return False
        dx, dy = lots[:, 0] - x, lots[:, 1] - y
        if ((abs(dx) < side + 56) & (dy > -up - 34) & (dy < 88 if up < 40 else dy < 50)).any():
            return False
        if any(x0 < x < x1 and y0 < y - up * 0.4 < y1 for x0, y0, x1, y1 in HAMLETS[world]):
            return False
        # place du village : files d'attente et passage des riders
        return not (120 < x - OX < 660 and 880 < y - OY < 1080)

    def pick(n, up, side, gap, zone=lambda x, y: True):
        out = []
        for _ in range(60000):
            if len(out) >= n:
                break
            x, y = rnd.uniform(50, W - 50), rnd.uniform(560, H - 25)
            if ok[int(y), int(x)] and zone(x, y) and free(x, y, up, side) and all(abs(x - q[0]) + 1.6 * abs(y - q[1]) > gap for q in out):
                out.append((x, y))
        return [[round(x - OX), round(y - OY)] for x, y in sorted(out, key=lambda q: q[1])]

    return {
        'bas': pick(80, 12, 12, 46, lambda x, y: world != 'ile' or y > 1250),
        'arbres': pick(34, 62, 19, 62) if world == 'alpes' else [],
        'neige': pick(26, 12, 18, 60, lambda x, y: y < 1150) if world == 'alpes' else [],
    }


out = {w: build(w) for w in carte}
(ROOT / 'src/game/saisons.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
print({w: {k: len(v) for k, v in d.items()} for w, d in out.items()})
