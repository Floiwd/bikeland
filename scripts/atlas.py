#!/usr/bin/env python3
"""Fabrique l'atlas des animations à partir des planches IA (fond transparent, grille 4×3).

Usage : python3 scripts/atlas.py <dossier des planches> <dossier des sprites hd>
Ils sont dans le dossier partagé du projet : sprites/planches-animation/ et sprites/hd/.
Produit public/art/anim.webp, public/art/nuages.webp et src/game/atlas.json
(chaque image : [x, y, largeur, hauteur, ancre x, ancre y]).
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import ImageOps, Image, ImageChops, ImageFilter

SRC, HD = Path(sys.argv[1]), Path(sys.argv[2])
ROOT = Path(__file__).resolve().parent.parent
POSES = ['roule1', 'roule2', 'bas', 'penche', 'face', 'dos', 'saut', 'whip', 'chute', 'marche1', 'marche2', 'victoire']
SCALE = 0.42
PAD = 4


def cells(name, cols=4, ys=(0, 320, 640, 960)):
    im = Image.open(SRC / f'{name}.png').convert('RGBA')
    w = im.width // cols
    return [im.crop((c * w, y0, c * w + w, y1)) for y0, y1 in zip(ys, ys[1:]) for c in range(cols)]


def recolor(im, ranges):
    """Change la teinte des vêtements et du vélo. ranges : (teinte min, max, nouvelle teinte, ×saturation, ×valeur) en degrés."""
    alpha = im.getchannel('A')
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.int32).copy()
    hue = hsv[..., 0] * 360 // 255
    for lo, hi, to, ks, kv in ranges:
        inside = (hue >= lo) & (hue <= hi) if lo <= hi else (hue >= lo) | (hue <= hi)
        m = inside & (hsv[..., 1] > (185 if (lo, hi) == EDGE else 70))
        hsv[..., 0][m] = to * 255 // 360
        hsv[..., 1][m] = np.clip(hsv[..., 1][m] * ks, 0, 255)
        hsv[..., 2][m] = np.clip(hsv[..., 2][m] * kv, 0, 255)
    out = Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB')
    out.putalpha(alpha)
    return out


def trim(im, scale):
    a = im.getchannel('A').point(lambda v: 255 if v > 24 else 0)
    box = a.getbbox()
    # miette de la rangée du dessus : une bande de quelques pixels, puis un vide
    rows = np.asarray(a.crop(box)).any(axis=1)
    gap = 0 if rows.all() else int(np.argmin(rows))
    if 0 < gap < 14:
        top = box[1] + gap
        x0, y0, x1, y1 = a.crop((0, top, *a.size)).getbbox()
        box = (x0, y0 + top, x1, y1 + top)
    im = im.crop(box)
    # réduction en alpha prémultiplié : pas de liseré sur les bords
    return im.convert('RGBa').resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS).convert('RGBA')


EDGE = (13, 20)  # rouge orangé du maillot, à ne pas confondre avec la peau (moins saturée)
frames = {}
people = cells('people')
# la rangée du bas déborde un peu vers le haut (poing levé)
base = {n: cells(n, ys=(0, 312, 610, 960)) for n in ['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'pro1']}
idle = dict(zip(['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'pro1'], people))
dos = cells('dos')
back = {n: dos[i * 2:i * 2 + 2] for i, n in enumerate(['rider1', 'rider2', 'rider3', 'rider4', 'rider5', 'pro1'])}
TEAL, RED, BLUE, YEL = (165, 215), (340, 12), (190, 225), (42, 62)
CHARS = {n: (n, []) for n in base} | {
    'rider6': ('rider1', [(*TEAL, 110, 0.9, 1.0)]),
    'pro2': ('pro1', [(*TEAL, 20, 1.05, 1.15)]),
    'pro3': ('pro1', [(*TEAL, 272, 0.8, 1.0)]),
    'star1': ('rider3', [(*RED, 325, 0.75, 0.75), (*EDGE, 325, 0.75, 0.75), (*BLUE, 330, 0.7, 0.7)]),
    'star2': ('pro1', [(*TEAL, 358, 1.0, 1.0)]),
    'star3': ('rider3', [(*RED, 78, 0.95, 0.95), (*EDGE, 78, 0.95, 0.95), (*BLUE, 80, 1.0, 0.95)]),
    'star4': ('rider4', [(*YEL, 232, 0.8, 0.65)]),
    'star5': ('rider1', [(*TEAL, 40, 1.1, 1.25)]),
    'star6': ('rider3', [(*RED, 192, 0.9, 0.95), (*EDGE, 192, 0.9, 0.95), (*BLUE, 22, 1.0, 1.0)]),
    'star7': ('rider2', [(12, 38, 285, 0.65, 0.8)]),
    'star8': ('rider5', [(200, 245, 356, 0.95, 1.05), (60, 100, 45, 1.0, 1.05)]),
    'star9': ('rider4', [(*YEL, 105, 0.75, 0.75)]),
    'star10': ('rider1', [(*TEAL, 356, 1.05, 1.15)]),
    'star11': ('rider3', [(*RED, 176, 0.9, 0.72), (*EDGE, 176, 0.9, 0.72), (*BLUE, 178, 0.75, 1.05)]),
    'star12': ('rider4', [(*YEL, 344, 0.95, 0.6)]),
    # la peau et les cheveux foncent d'abord ; le bord du maillot, pris au passage, retrouve ensuite sa clarté
    'star13': ('rider3', [(13, 55, 21, 0.95, 0.5), (*RED, 26, 1.05, 1.05), (*EDGE, 26, 1.1, 2.05), (*BLUE, 48, 1.0, 1.0)]),
    'star14': ('rider1', [(*TEAL, 340, 0.85, 0.8)]),
}
for name, (src, rng) in CHARS.items():
    for pose, im in list(zip(POSES, base[src])) + [('debout', idle[src])] + list(zip(['monte1', 'monte2'], back[src])):
        im = trim(recolor(im, rng) if rng else im, SCALE)
        on_foot = pose.startswith(('marche', 'monte')) or pose == 'debout'
        frames[f'{name}-{pose}'] = (im, 0.5, 0.97 if on_foot else 0.9)
# relevé après une chute : redresser le vélo, puis remonter en selle
releve, pros = cells('releve', 5, (0, 415, 864)), cells('releve-pro', 2, (0, 864))
pros[0] = ImageOps.mirror(pros[0])  # dessiné vers la droite
for name, (src, rng) in CHARS.items():
    for row, pose in enumerate(['releve', 'enselle']):
        im, scale = (pros[row], 0.17) if src == 'pro1' else (releve[row * 5 + int(src[-1]) - 1], 0.335)
        frames[f'{name}-{pose}'] = (trim(recolor(im, rng) if rng else im, scale), 0.5, 0.9)
for n, im in zip(['public1', 'public2', 'public3', 'public4', 'photographe', 'secouriste'], people[6:]):
    frames[n] = (trim(im, SCALE), 0.5, 0.97)
fete = cells('fete', ys=(0, 320, 685, 960))
for n, im in zip(['assis1', 'assis2', 'assis3', 'assis4', 'podium1', 'podium2', 'podium3'], fete):
    frames[n] = (trim(im, 0.36), 0.5, 0.95)
for n, im in zip(['confetti1', 'confetti2', 'confetti3', 'confetti4'], fete[8:]):
    frames[n] = (trim(im, 0.36), 0.5, 0.5)
soir = cells('soir')
for n, im in zip(['flamme1', 'flamme2', 'flamme3', 'flamme4'], soir):
    frames[n] = (trim(im, 0.42), 0.5, 0.96)
for n, im in zip(['campeur1', 'campeur2'], soir[4:]):
    frames[n] = (trim(im, 0.42), 0.5, 0.93)
for n, im in zip(['note1', 'note2'], soir[6:]):
    frames[n] = (trim(im, 0.36), 0.5, 0.5)
for n, im in zip(['chanteuse', 'guitariste', 'bassiste', 'batteur'], soir[8:]):
    frames[n] = (trim(im, 0.42), 0.5, 0.95)
# figures en l'air : les riders sans image dédiée font un whip
figures = cells('figures')
for name, row, rng in [('rider1', 0, []), ('rider6', 0, [(165, 200, 110, 0.9, 0.9)]), ('rider4', 4, []), ('rider2', 8, [])]:
    for n, im in zip(['sansmains', 'superman', 'salto'], figures[row:]):
        frames[f'{name}-{n}'] = (trim(recolor(im, rng) if rng else im, 0.44), 0.5, 0.9)
# visiteurs qui patientent, debout au téléphone ou assis par terre
attente = cells('attente', ys=(0, 338, 596, 960))
for name, up, down, rng in [('rider1', 0, 4, []), ('rider2', 1, 5, []), ('rider3', 2, 6, []), ('rider4', 3, 7, []), ('rider5', 8, 9, []), ('rider6', 0, 4, CHARS['rider6'][1])]:
    for pose, i in (('attend', up), ('parterre', down)):
        im = attente[i]
        frames[f'{name}-{pose}'] = (trim(recolor(im, rng) if rng else im, 0.38), 0.5, 0.97 if pose == 'attend' else 0.88)
frames['cameraman'] = (trim(attente[11], 0.38), 0.55, 0.97)
# parapluies (ancre : bas du manche) et flaques
pluie = cells('pluie', ys=(0, 325, 640, 960))
for i in range(8):
    frames[f'parapluie{i + 1}'] = (trim(pluie[i], 0.36), 0.5, 1)
for i in range(4):
    frames[f'flaque{i + 1}'] = (trim(pluie[8 + i], 0.5), 0.5, 0.5)
# Papi Roger au micro : quatre colonnes
roger = Image.open(SRC / 'roger.png').convert('RGBA')
for i in range(4):
    frames[f'roger{i + 1}'] = (trim(roger.crop((i * roger.width // 4, 0, (i + 1) * roger.width // 4, roger.height)), 0.195), 0.5, 0.97)
trafic = cells('trafic', ys=(0, 320, 620, 960))
for i, n in enumerate(['suv', 'break', 'fourgon', 'combi']):
    frames[f'{n}-dos'] = (trim(trafic[i], 0.4), 0.5, 0.86)
    frames[f'{n}-face'] = (trim(trafic[4 + i], 0.4), 0.5, 0.86)
frames['rotor'] = (trim(trafic[8], 0.6), 0.5, 0.634)
frames['eclair'] = (trim(trafic[9], 0.9), 0.5, 0)
frames['arcenciel'] = (trim(trafic[10], 0.8), 0.5, 1)
frames['tourbillon'] = (trim(trafic[11], 0.6), 0.5, 0.95)
saison = cells('saisons', ys=(0, 300, 630, 960))


def summer(im):
    """Feuillage d'automne repeint en vert d'été (l'écorce, plus sombre et moins vive, change à peine)."""
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.int32).copy()
    m = hsv[..., 1] > 120
    hsv[..., 0][m] = (74 + (hsv[..., 0][m] * 360 // 255) * 0.25) * 255 / 360
    hsv[..., 1][m] = hsv[..., 1][m] * 0.72
    hsv[..., 2][m] = hsv[..., 2][m] * 0.5
    out = Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB')
    out.putalpha(im.getchannel('A'))
    return out


for n, im in zip(['fleurs1', 'fleurs2', 'neige1', 'neige2', 'meleze', 'erable', 'myrtille', 'feuilles', 'cactus', 'genet', 'hibiscus', 'croton'], saison):
    tall = n in ('meleze', 'erable')
    ay = 0.96 if tall else 0.5 if n in ('neige1', 'neige2', 'feuilles') else 0.85
    frames[n] = (trim(im, 0.5 if tall else 0.36), 0.5, ay)
    if tall:
        frames[n + '-ete'] = (trim(summer(im), 0.5), 0.5, ay)
for n, im in zip(['poussiere1', 'poussiere2', 'poussiere3', 'terre', 'fumee1', 'fumee2', 'eau', 'boue', 'feuille1', 'feuille2', 'eclat', 'coeur'], cells('fx')):
    frames[n] = (trim(im, 0.34), 0.5, 0.95 if n in ('eau', 'boue', 'terre') else 0.5)
for n, im in zip(['aigle1', 'aigle2', 'aigle3', 'aigle4', 'hirondelle1', 'hirondelle2', 'hirondelle3', 'hirondelle4', 'marmotte1', 'marmotte2', 'papillon1', 'papillon2'], cells('animals')):
    frames[n] = (trim(im, 0.36), 0.5, 0.97 if n.startswith('marmotte') else 0.5)

transport = cells('transport', 3, (0, 512, 1024))
for n, im in zip(['siege0', 'siege2', 'siege4'], transport):
    frames[n] = (trim(im, 0.4), 0.6, 0.06)  # ancre : pince sur le câble
for n, im in zip(['navette-dos', 'navette-face', 'navette-haut'], transport[3:]):
    frames[n] = (trim(im, 0.42), 0.5, 0.72)

# aménagements de piste : bords de la dalle fondus dans le terrain
art = json.loads((ROOT / 'src/game/art.json').read_text())['sprites']
for n in ['virage', 'bosses', 'passerelle', 'table', 'stepdown', 'rockgarden', 'drop', 'wallride', 'gap', 'northshore',
          'gue', 'baleine', 'racines', 'tunnel', 'bascule', 'hip', 'escalier', 'spirale', 'rampe',
          'rondin', 'bol', 'quarter', 'dalle', 'pont', 'arete', 'tremplin', 'toboggan', 'cascade']:
    im = Image.open(HD / f'{n}.png').convert('RGBA')
    im = im.resize((330, round(im.height * 330 / im.width)), Image.LANCZOS)
    big = Image.new('RGBA', (im.width + 20, im.height + 20))
    big.paste(im, (10, 10))
    a = big.getchannel('A')
    soft = a.filter(ImageFilter.GaussianBlur(5)).point(lambda v: max(0, min(255, round((v - 118) * 2.6))))
    # seul le sol (moitié basse) est fondu : le bois et les bosses gardent un bord net
    ground = Image.linear_gradient('L').resize(big.size).point(lambda v: max(0, min(255, (v - 70) * 3)))
    big.putalpha(Image.composite(ImageChops.multiply(a, soft), a, ground))
    big = big.crop((10, 10, 340, 10 + im.height)).convert('RGBa').resize((200, round(im.height * 200 / 330)), Image.LANCZOS).convert('RGBA')
    frames[f'el-{n}'] = (big, *art[n]['footCenter'])

# bascule en deux morceaux : le socle (retourné pour que l'axe barre la piste) et la planche, ancrée au milieu du plateau
bascule = Image.open(SRC / 'bascule.png').convert('RGBA')
socle = ImageOps.mirror(trim(bascule.crop((0, 0, 860, 864)), 1)).convert('RGBa').resize((200, 125), Image.LANCZOS).convert('RGBA')
frames['el-bascule'] = (socle, 0.515, 0.53)
frames['planche'] = (trim(bascule.crop((880, 0, 1536, 864)), 0.29), 0.5, 0.46)


def pack(items, width):
    """Rangement en étagères, des plus hautes aux plus basses."""
    x = y = PAD
    shelf = 0
    pos = {}
    for n, (im, *_) in sorted(items.items(), key=lambda kv: -kv[1][0].height):
        if x + im.width + PAD > width:
            x, y, shelf = PAD, y + shelf + PAD, 0
        pos[n] = (x, y)
        x += im.width + PAD
        shelf = max(shelf, im.height)
    sheet = Image.new('RGBA', (width, y + shelf + PAD))
    for n, (x, y) in pos.items():
        sheet.paste(items[n][0], (x, y))
    return sheet, {n: [*pos[n], im.width, im.height, ax, ay] for n, (im, ax, ay) in sorted(items.items())}


sheet, rects = pack(frames, 2048)
sheet.save(ROOT / 'public/art/anim.webp', quality=88, method=6)
clouds = {f'nuage{i + 1}': (trim(im, 0.7), 0.5, 0.5) for i, im in enumerate(cells('clouds', 3, (0, 512, 1024)))}
csheet, crects = pack(clouds, 1024)
csheet.save(ROOT / 'public/art/nuages.webp', quality=84, method=6)
(ROOT / 'src/game/atlas.json').write_text(json.dumps({'anim': rects, 'nuages': crects}, separators=(',', ':')) + '\n')
print(sheet.size, csheet.size, len(rects))
