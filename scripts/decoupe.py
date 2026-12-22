#!/usr/bin/env python3
"""Découpe une planche d'images IA (fond uni, grille) en PNG transparents.

Usage : python3 scripts/decoupe.py planche.png dossier largeur nom1,nom2,… [colonnes]
Le fond est retiré par remplissage depuis les bords : les couleurs proches du fond
à l'intérieur du dessin (robe blanche, rocher gris) sont conservées.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out, width, names = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4].split(',')
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 3
rows = -(-len(names) // cols)
im = Image.open(src).convert('RGB')
bg = im.getpixel((2, 2))
MARK = (1, 254, 3)
EDGE = 5  # pixels de bord retirés, pour éviter un liseré clair

def cut(cell):
    w, h = cell.size
    f = cell.copy()
    for x in range(0, w, 4):
        for y in (0, h - 1):
            if f.getpixel((x, y)) != MARK: ImageDraw.floodfill(f, (x, y), MARK, thresh=22)
    for y in range(0, h, 4):
        for x in (0, w - 1):
            if f.getpixel((x, y)) != MARK: ImageDraw.floodfill(f, (x, y), MARK, thresh=22)
    solid = ~np.all(np.asarray(f) == MARK, axis=2)
    # trous fermés (rayons d'une roue, rambarde) : zones assez grandes exactement de la couleur du fond
    same = np.all(np.abs(np.asarray(cell).astype(int) - np.array(bg)) <= 5, axis=2)
    hole = Image.fromarray((same * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(5))
    solid &= np.asarray(hole) == 0
    # un morceau de la case voisine peut dépasser : on ne garde que les gros blocs
    m = Image.fromarray((solid * 255).astype('uint8')).copy()
    keep = np.zeros_like(solid)
    for y in range(4, h, 12):
        for x in range(4, w, 12):
            if m.getpixel((x, y)) != 255: continue
            ImageDraw.floodfill(m, (x, y), 128)
            blob = np.asarray(m) == 128
            if blob.sum() > 0.02 * w * h: keep |= blob
            m = Image.fromarray(np.where(blob, 0, np.asarray(m)).astype('uint8')).copy()
    solid = keep
    # bord adouci, puis couleur du fond retirée des pixels à moitié transparents
    a = np.asarray(Image.fromarray((solid * 255).astype('uint8')).filter(ImageFilter.MinFilter(EDGE)).filter(ImageFilter.GaussianBlur(0.8))).astype('float32') / 255
    rgb = np.asarray(cell).astype('float32')
    k = np.clip(a, 0.15, 1)[..., None]
    rgb = np.where(a[..., None] < 1, (rgb - (1 - k) * np.array(bg)) / k, rgb)
    res = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), a * 255]).astype('uint8'), 'RGBA')
    return res.crop(Image.fromarray(((a > 0.1) * 255).astype('uint8')).getbbox())

for i, n in enumerate(names):
    c, r = i % cols, i // cols
    W, H = im.width / cols, im.height / rows
    s = cut(im.crop((round(c * W), round(r * H), round((c + 1) * W), round((r + 1) * H))))
    s = s.resize((width, round(s.height * width / s.width)), Image.LANCZOS)
    s.save(f'{out}/{n}.png')
    print(n, *s.size)
