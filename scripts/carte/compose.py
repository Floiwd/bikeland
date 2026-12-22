# Compose les fonds des trois montagnes à partir des images d'origine et des planches de décor peintes.
# python3 scripts/carte/compose.py <dossier sources> <dossier sortie> [alpes canyon ile]
# Sources : <monde>.png (3000×4000), kits/<monde>.png (planches 4×3), geo.json (anciens tracés, route, terrains).
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi

SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])
WORLDS = sys.argv[3:] or ['alpes', 'canyon', 'ile']
S = 2.5  # les points ci-dessous sont lus sur un aperçu 1200×1600
W, H = 3000, 4000
GEO = json.loads((SRC / 'geo.json').read_text())
# échantillons de sol pris dans la peinture d'origine (aperçu 1200×1600) : pelouse, terre battue
SAMPLES = {'alpes': ((432, 1172, 545, 1200), (460, 1290, 560, 1330)), 'canyon': ((560, 1205, 680, 1245), (400, 1160, 500, 1200)), 'ile': ((470, 1085, 590, 1125), (400, 1130, 480, 1165))}
COLS, ROWS = (0, 415, 745, 1135, 1536), (0, 385, 690, 1024)  # découpe des planches

# tracé de la route de la navette, du sommet vers la gare ; `peint` = nombre de points déjà peints dans le fond
ROADS = {
    'alpes': dict(peint=None, link=[(872, 1066), (893, 1078), (900, 1096), (880, 1112), (846, 1124), (829, 1140)], w=(22, 26)),
    'canyon': dict(peint=[(706, 416), (735, 432), (775, 440), (812, 452), (838, 470), (842, 490), (815, 503), (775, 512), (770, 522), (800, 530), (850, 538), (876, 546), (868, 560), (835, 575), (808, 592), (806, 610), (826, 621), (870, 629)],
                   link=[(870, 629), (905, 642), (925, 668), (912, 700), (886, 728), (884, 756), (912, 782), (944, 812), (946, 846), (918, 874), (892, 902), (896, 934), (930, 962), (946, 994), (926, 1028), (890, 1056), (868, 1088), (850, 1118), (829, 1140)], w=(13, 21)),
    'ile': dict(peint=[(722, 420), (733, 446), (760, 455), (790, 463), (775, 476), (738, 486), (742, 500), (790, 520), (828, 530), (822, 546), (786, 552), (778, 562), (810, 580), (850, 594), (878, 608), (868, 628), (828, 646), (804, 664), (815, 680), (850, 692), (880, 704)],
                link=[(880, 704), (912, 720), (930, 746), (916, 774), (886, 796), (878, 824), (902, 850), (930, 878), (928, 910), (898, 936), (880, 964), (896, 994), (916, 1024), (902, 1056), (872, 1084), (850, 1112), (829, 1140)], w=(13, 21)),
}
# pistes : points relevés à l'œil sur le milieu du chemin peint (carte 3000×4000), que snap() affine ensuite
TRAILS = {
    'alpes': {
        'myrtilles': [(1394, 1056), (1374, 1122), (1320, 1164), (1218, 1206), (1110, 1242), (1038, 1290), (1008, 1344), (1016, 1392), (1068, 1452), (1146, 1500), (1212, 1542), (1242, 1590), (1232, 1656), (1182, 1716), (1098, 1764), (1002, 1812), (942, 1872), (914, 1944), (936, 1998), (990, 2046), (1074, 2088), (1158, 2118), (1242, 2166), (1296, 2220), (1314, 2292), (1326, 2358), (1374, 2424), (1458, 2484), (1512, 2532), (1536, 2592), (1540, 2654)],
        'lac': [(1488, 1062), (1518, 1110), (1540, 1158), (1524, 1212), (1470, 1248), (1410, 1278), (1392, 1326), (1416, 1374), (1482, 1398), (1542, 1428), (1536, 1464), (1482, 1488), (1444, 1524), (1458, 1560), (1530, 1584), (1602, 1608), (1656, 1650), (1676, 1692), (1650, 1734), (1590, 1758), (1518, 1788), (1476, 1824), (1482, 1866), (1530, 1902), (1596, 1932), (1620, 1968), (1596, 2022), (1530, 2058), (1464, 2094), (1446, 2130), (1470, 2166), (1536, 2196), (1588, 2232), (1584, 2268), (1530, 2304), (1500, 2340), (1530, 2382), (1572, 2412), (1578, 2454), (1554, 2496), (1544, 2556), (1540, 2654)],
        'foret': [(1608, 1062), (1650, 1116), (1716, 1164), (1746, 1212), (1770, 1260), (1808, 1296), (1806, 1326), (1770, 1362), (1776, 1392), (1794, 1428), (1782, 1464), (1758, 1500), (1770, 1536), (1818, 1572), (1866, 1614), (1896, 1656), (1890, 1698), (1848, 1740), (1782, 1776), (1752, 1818), (1764, 1854), (1794, 1896), (1788, 1944), (1818, 1980), (1866, 2016), (1896, 2052), (1884, 2100), (1842, 2142), (1782, 2184), (1776, 2214), (1812, 2250), (1836, 2280), (1818, 2322), (1758, 2352), (1722, 2382), (1704, 2436), (1668, 2484), (1608, 2526), (1572, 2568), (1554, 2616), (1540, 2654)],
    },
    'canyon': {
        't1': [(1268, 1064), (1230, 1098), (1204, 1158), (1158, 1200), (1086, 1242), (1038, 1282), (1032, 1314), (1064, 1362), (1134, 1404), (1200, 1440), (1224, 1482), (1200, 1536), (1134, 1578), (1038, 1614), (960, 1656), (932, 1698), (948, 1746), (1008, 1806), (1098, 1854), (1194, 1902), (1240, 1944), (1230, 1992), (1170, 2040), (1098, 2100), (1050, 2148), (1038, 2202), (1062, 2262), (1134, 2316), (1230, 2364), (1326, 2406), (1380, 2460), (1434, 2544), (1502, 2658)],
        't2': [(1394, 1074), (1386, 1140), (1398, 1194), (1440, 1248), (1500, 1296), (1552, 1326), (1566, 1362), (1548, 1404), (1500, 1446), (1458, 1488), (1440, 1548), (1434, 1608), (1464, 1650), (1518, 1680), (1572, 1728), (1590, 1788), (1566, 1836), (1548, 1884), (1566, 1944), (1590, 2004), (1620, 2064), (1632, 2112), (1614, 2160), (1566, 2214), (1524, 2256), (1518, 2292), (1548, 2340), (1578, 2388), (1584, 2442), (1572, 2508), (1542, 2580), (1508, 2658)],
        't3': [(1680, 1064), (1704, 1116), (1740, 1158), (1756, 1188), (1746, 1218), (1770, 1260), (1780, 1284), (1756, 1308), (1758, 1350), (1788, 1386), (1830, 1416), (1856, 1452), (1852, 1494), (1818, 1536), (1812, 1572), (1830, 1614), (1872, 1656), (1908, 1704), (1896, 1740), (1836, 1782), (1818, 1806), (1836, 1848), (1878, 1890), (1878, 1932), (1842, 1986), (1822, 2034), (1848, 2082), (1896, 2112), (1926, 2142), (1920, 2196), (1912, 2244), (1920, 2292), (1926, 2328), (1884, 2382), (1866, 2424), (1848, 2472), (1806, 2502), (1740, 2538), (1686, 2592), (1632, 2640), (1578, 2658), (1508, 2658)],
    },
    'ile': {
        't1': [(1350, 1072), (1296, 1128), (1266, 1188), (1218, 1230), (1134, 1278), (1062, 1332), (1032, 1386), (1056, 1434), (1122, 1470), (1188, 1512), (1212, 1560), (1200, 1620), (1146, 1674), (1050, 1728), (972, 1770), (936, 1830), (936, 1908), (978, 1980), (1062, 2034), (1158, 2076), (1254, 2136), (1302, 2196), (1320, 2280), (1338, 2376), (1380, 2460), (1446, 2532), (1502, 2616)],
        't2': [(1530, 1086), (1512, 1152), (1524, 1200), (1552, 1260), (1542, 1308), (1482, 1344), (1434, 1386), (1432, 1428), (1470, 1476), (1524, 1524), (1560, 1584), (1566, 1626), (1542, 1686), (1494, 1746), (1464, 1806), (1464, 1860), (1500, 1914), (1554, 1956), (1590, 2016), (1600, 2076), (1584, 2136), (1536, 2202), (1516, 2256), (1522, 2328), (1542, 2388), (1542, 2448), (1518, 2508), (1506, 2556), (1502, 2616)],
        't3': [(1724, 1064), (1746, 1140), (1776, 1206), (1788, 1284), (1788, 1344), (1812, 1404), (1848, 1452), (1860, 1512), (1830, 1560), (1782, 1608), (1768, 1650), (1794, 1704), (1848, 1752), (1878, 1806), (1904, 1866), (1884, 1914), (1830, 1962), (1788, 2016), (1788, 2052), (1830, 2100), (1860, 2136), (1866, 2184), (1836, 2226), (1794, 2256), (1782, 2328), (1746, 2382), (1686, 2442), (1626, 2514), (1566, 2562), (1502, 2616)],
    },
}
# emplacements : les identifiants restent ceux des Alpes, seule la position change
LOTS = {
    'alpes': {'l-x2': (240, 1300), 'l-x1': (610, 1462), 'l-x8': (316, 676), 'l-x9': (954, 905), 'l-x10': (470, 784), 'l-x11': (280, 852), 'l-x12': (928, 548)},
    'canyon': {'l-ouest': (352, 1246), 'l-est': (858, 1246), 'l-sud-ouest': (396, 1338), 'l-x1': (706, 1456), 'l-x2': (270, 1180), 'l-x3': (735, 1542), 'l-x4': (838, 1494), 'l-x5': (112, 1318), 'l-x6': (962, 1446), 'l-x7': (100, 1056),
               'l-x8': (1060, 1456), 'l-x9': (992, 1308), 'l-x10': (65, 1170), 'l-x11': (172, 1252), 'l-x12': (1080, 760)},
    'ile': {'l-ouest': (398, 1236), 'l-est': (858, 1228), 'l-sud-est': (755, 1290), 'l-sud': (655, 1354), 'l-sud-ouest': (528, 1218), 'l-x1': (745, 1432), 'l-x2': (985, 1186), 'l-x3': (860, 1416), 'l-x4': (815, 1505), 'l-x5': (1105, 1180), 'l-x6': (962, 1362), 'l-x7': (1112, 1272),
            'l-x8': (980, 770), 'l-x9': (1150, 1130), 'l-x10': (85, 1120), 'l-x11': (84, 960), 'l-x12': (1075, 735)},
}
HOUSES = {
    'alpes': [(40, 1340, 440, 1560), (480, 1400, 620, 1600)],
    'canyon': [(60, 1330, 450, 1600), (470, 1430, 560, 1485), (580, 1470, 660, 1600)],
    'ile': [(50, 1345, 440, 1600), (380, 1390, 650, 1540)],
}
SCALE = {'alpes': 0.31, 'canyon': 0.36, 'ile': 0.38}
# cases des planches : arbres, buissons, rochers
TREES, BUSHES, ROCKS = {'alpes': [0, 1, 2, 3], 'canyon': [0, 1, 2], 'ile': [0, 1, 2, 3]}, {'alpes': [4, 5, 6, 7], 'canyon': [4, 5, 6, 7], 'ile': [4, 5, 6, 7]}, {'alpes': [8, 9], 'canyon': [8, 9, 10], 'ile': [8, 9, 10]}


def spline(pts, step=6.0):
    p = np.asarray(pts, float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(p) - 2):
        n = max(2, int(np.hypot(*(p[i + 1] - p[i])) / step))
        t = np.linspace(0, 1, n, endpoint=False)[:, None]
        a, b, c, d = p[i - 1], p[i], p[i + 1], p[i + 2]
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    out.append(p[-2][None])
    return np.vstack(out)


def simplify(p, step):
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    q = np.linspace(0, d[-1], max(2, round(d[-1] / step)))
    return np.c_[np.interp(q, d, p[:, 0]), np.interp(q, d, p[:, 1])]


class Map:
    def __init__(self, w):
        self.w = w
        self.rng = np.random.default_rng(7)
        self.img = np.asarray(Image.open(SRC / f'{w}.png').convert('RGB')).copy()
        kit = Image.open(SRC / f'kits/{w}.png')
        self.kit = []
        for r in range(3):
            for c in range(4):
                im = kit.crop((COLS[c], ROWS[r], COLS[c + 1], ROWS[r + 1]))
                a = im.getchannel('A').point(lambda v: 255 if v > 24 else 0)
                self.kit.append(im.crop(a.getbbox()))
        self.soil = []
        for box in SAMPLES[w]:
            x0, y0, x1, y1 = (int(v * S) for v in box)
            t = self.img[y0:y1, x0:x1].astype(np.float32)
            t -= ndi.gaussian_filter(t, (14, 14, 0))
            t = np.clip(t, -38, 38)
            # tuile de 512 px faite de morceaux fondus les uns dans les autres : ni couture ni symétrie visible
            N, h, wd = 512, *t.shape[:2]
            acc, wei = np.zeros((N, N, 3), np.float32), np.full((N, N, 1), 1e-3, np.float32)
            r = min(h, wd) // 2 - 1
            yy, xx = np.mgrid[-r:r, -r:r]
            g = np.clip(1.15 - np.hypot(yy, xx) / r, 0, 1)[..., None] ** 1.5
            for _ in range(int(9 * N * N / (r * r))):
                a, b = self.rng.integers(0, h - 2 * r + 1), self.rng.integers(0, wd - 2 * r + 1)
                c = t[a:a + 2 * r, b:b + 2 * r]
                if self.rng.random() < 0.5: c = c[:, ::-1]
                iy, ix = np.ix_((np.arange(2 * r) + self.rng.integers(N)) % N, (np.arange(2 * r) + self.rng.integers(N)) % N)
                k = g ** self.rng.uniform(1, 5)
                acc[iy, ix] += c * k * 1.0; wei[iy, ix] += k ** 2
            acc /= np.sqrt(wei)
            self.soil.append(acc * (t.std() / acc.std()))
        n = ndi.zoom(self.rng.random((H // 40 + 2, W // 40 + 2)), 10, order=1)[:H // 4, :W // 4]
        n2 = ndi.gaussian_filter(self.rng.random((H // 4, W // 4)), 1.6)
        n2 = (n2 - n2.mean()) / n2.std() * 0.16 + 0.5
        self.noise = np.asarray(Image.fromarray(np.uint8(np.clip(n * 0.55 + n2 * 0.45, 0, 1) * 255)).resize((W, H), Image.BICUBIC))
        self.protect = Image.new('L', (W // 4, H // 4), 0)  # zones où l'on ne pose aucun décor
        self.stamps = []

    def tex(self, kind, x0, y0, x1, y1, mean, gain=1.0):
        t = self.soil[kind]
        yy, xx = np.arange(y0, y1) % t.shape[0], np.arange(x0, x1) % t.shape[1]
        d = t[yy][:, xx]
        return np.clip(np.asarray(mean, np.float32) + d * gain, 0, 255)

    def blend(self, x0, y0, rgb, a):
        h, w = a.shape
        roi = self.img[y0:y0 + h, x0:x0 + w].astype(np.float32)
        self.img[y0:y0 + h, x0:x0 + w] = np.uint8(np.clip(roi + (rgb - roi) * a[..., None], 0, 255))

    def protect_line(self, pts, w):
        ImageDraw.Draw(self.protect).line([tuple(p / 4) for p in pts], fill=255, width=max(1, int(w / 4)), joint='curve')

    # ---- tracés recentrés sur le chemin réellement peint ----
    def snap(self, path):
        p = simplify(np.asarray(path, float), 10)
        t = np.gradient(ndi.gaussian_filter1d(p, 2, axis=0, mode='nearest'), axis=0)
        t /= np.hypot(*t.T)[:, None] + 1e-6
        nrm = np.c_[-t[:, 1], t[:, 0]]
        im = self.score
        off = np.arange(-36, 37, 3)
        q = p[:, None] + nrm[:, None] * off[None, :, None]
        s = ndi.map_coordinates(im, [q[..., 1] / 2, q[..., 0] / 2], order=1, mode='nearest')
        # flou le long du tracé redressé : dans l'image, un virage tirerait le maximum vers l'intérieur
        s = ndi.gaussian_filter(s, (0.8, 6), mode='constant')
        n, m = s.shape
        best, back = s[0] - np.abs(off) * 0.01, np.zeros((n, m), int)
        for i in range(1, n):
            c = np.stack([np.where((np.arange(m) + k >= 0) & (np.arange(m) + k < m), np.take(best, np.clip(np.arange(m) + k, 0, m - 1)), -9) - 0.006 * abs(k) for k in (-2, -1, 0, 1, 2)])
            j = c.argmax(0)
            back[i], best = np.clip(np.arange(m) + j - 2, 0, m - 1), c.max(0) + s[i]
        j = int((best - np.abs(off) * 0.01).argmax())
        idx = [j]
        for i in range(n - 1, 0, -1):
            j = back[i][j]; idx.append(j)
        o = ndi.gaussian_filter1d(off[idx[::-1]].astype(float), 1)
        k = np.minimum(1, np.minimum(np.arange(n), np.arange(n)[::-1]) / 5)  # extrémités inchangées
        q = ndi.gaussian_filter1d(p + nrm * (o * k)[:, None], 0.8, axis=0, mode='nearest')
        q[0], q[-1] = p[0], p[-1]
        return q

    def trails(self):
        small = self.img[::2, ::2].astype(np.float32)
        # couleur du chemin peint : médiane sous les points relevés, puis ressemblance à cette couleur
        out = {}
        for pid, pts in TRAILS[self.w].items():
            path = spline(pts)
            q = simplify(path, 12)
            px = small[np.clip((q[:, 1] / 2).astype(int), 0, 1999), np.clip((q[:, 0] / 2).astype(int), 0, 1499)]
            pale = self.w == 'canyon' and pid != 't3'  # sable clair en plein soleil
            col = np.array([228, 178, 118.]) if pale else np.median(px, 0)
            chroma = lambda c: np.stack([c[..., 0] - c[..., 1], c[..., 1] - c[..., 2], c.mean(-1) * 0.7], -1)
            d = np.linalg.norm(chroma(small) - chroma(col), axis=-1)
            self.score = ndi.gaussian_filter(np.exp(-(d / 42) ** 2), 2)
            # une seule passe là où le chemin se cache (arche du canyon, haut de l'île) : sinon le tracé fuit vers la roche
            for _ in range({('canyon', 't2'): 1, ('ile', 't3'): 1, ('ile', 't1'): 2}.get((self.w, pid), 6)): path = self.snap(path)
            out[pid] = path
        return out

    # ---- terrassement ----
    def ground_mean(self, x, y, r=90):
        """Couleur du sol dégagé autour d'un point (médiane)."""
        p = self.img[max(0, y - r):y + r:3, max(0, x - r):x + r:3].reshape(-1, 3).astype(float)
        return np.median(p, 0)

    def lawn(self, x, y):
        """Couleur de la pelouse (ou du sable) déjà peinte autour d'un terrain, pour que le sol dégagé s'y fonde."""
        p = self.img[max(0, y - 170):y + 170:4, max(0, x - 260):x + 260:4].reshape(-1, 3).astype(float)
        r, g, b = p.T
        lum = p.mean(1)
        ok = (g > r) & (r > b * 1.25) & (lum > 92) if self.w != 'canyon' else (r > g) & (g > b) & (lum > 150)
        if self.w == 'ile' and ((r > 185) & (g > 160) & (b > 120)).mean() > 0.25: return np.array([222, 196, 156.])
        return np.median(p[ok], 0) if ok.mean() > 0.06 else self.grass

    def pad(self, x, y, clear):
        """Terrain prêt à bâtir : sol dégagé tout autour puis losange de terre battue aux bords irréguliers."""
        rx, ry = 230, 150
        x0, y0, x1, y1 = max(0, x - rx), max(0, y - ry), min(W, x + rx), min(H, y + ry)
        yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
        n = self.noise[y0:y1, x0:x1] / 255 - 0.5
        lawn = self.lawn(x, y)
        beach = self.w == 'ile' and lawn[2] > 150
        dirt = np.array([206, 172, 124.]) if beach else self.dirt
        soft = 0.35 if beach else 1
        vary = 0.1 if beach or self.w == 'canyon' else 0.3
        if clear:
            k = 0.8 if beach else 1
            d = np.hypot((xx - x) / (178 * k), (yy - y) / (104 * k)) + n * 0.75
            a = np.clip((1.0 - d) / 0.12, 0, 1)
            self.blend(x0, y0, self.tex(int(beach), x0, y0, x1, y1, lawn, soft) * (1 + n[..., None] * vary), a)
        d = np.abs(xx - x) / 140 + np.abs(yy - y) / 73 + n * 0.62
        a = np.clip((1.0 - d) / 0.16, 0, 1)
        rgb = self.tex(1, x0, y0, x1, y1, dirt, soft) * (1 + n[..., None] * vary)
        edge = np.clip((d - 0.8) / 0.2, 0, 1)[..., None]
        self.blend(x0, y0, rgb * (1 - 0.17 * edge), a * 0.88)
        d4 = ImageDraw.Draw(self.protect)
        d4.polygon([(x / 4, y / 4 - 26), (x / 4 + 44, y / 4), (x / 4, y / 4 + 24), (x / 4 - 44, y / 4)], fill=255)

    def road(self, pts, w0, w1, col):
        p = spline(np.asarray(pts) * S, 5)
        t = np.linspace(0, 1, len(p))
        hw = (w0 + (w1 - w0) * t) * S / 2
        x0, y0 = (p.min(0) - 90).astype(int); x1, y1 = (p.max(0) + 90).astype(int)
        def mask(k, dx=0, dy=0):
            im = Image.new('L', (x1 - x0, y1 - y0)); d = ImageDraw.Draw(im)
            fade = np.minimum(1, np.arange(len(p))[::-1] / 16)  # la route se perd dans le terrain de la gare
            for (x, y), r, f in reversed(list(zip(p, hw * k, fade))):
                d.ellipse((x - x0 - r + dx, y - y0 - r * 0.82 + dy, x - x0 + r + dx, y - y0 + r * 0.82 + dy), fill=int(255 * f))
            return np.asarray(im.filter(ImageFilter.GaussianBlur(5)), np.float32) / 255
        n = self.noise[y0:y1, x0:x1] / 255 - 0.5
        cut = lambda m, lo=0.5, s=0.16: np.clip((m + n * 0.8 - lo) / s + 0.5, 0, 1)
        roi = self.img[y0:y1, x0:x1].astype(np.float32)
        self.blend(x0, y0, roi * 0.5, cut(mask(1.12, 5, 13)) * 0.8)  # talus ombré côté vallée
        shoulder = np.asarray(col) * 0.62 + np.asarray(self.grass) * 0.25
        self.blend(x0, y0, self.tex(0, x0, y0, x1, y1, shoulder, 0.7), cut(mask(1.3)) * 0.85)
        m = mask(0.98)
        rgb = self.tex(1, x0, y0, x1, y1, col, 0.45)
        ruts = np.zeros_like(m)
        tan = np.gradient(p, axis=0); tan /= np.hypot(*tan.T)[:, None] + 1e-6
        im = Image.new('L', (x1 - x0, y1 - y0)); d = ImageDraw.Draw(im)
        for s in (-0.42, 0.42):
            q = p + np.c_[-tan[:, 1], tan[:, 0]] * (hw * s)[:, None] - (x0, y0)
            d.line([tuple(v) for v in q], fill=255, width=int(max(3, hw.mean() * 0.2)), joint='curve')
        ruts = np.asarray(im.filter(ImageFilter.GaussianBlur(3)), np.float32)[..., None] / 255
        rgb = rgb * (0.86 + 0.16 * m[..., None]) * (1 - 0.13 * ruts) * (1 + n[..., None] * 0.12)
        self.blend(x0, y0, rgb, cut(m, 0.5, 0.12))
        self.protect_line(p, (w0 + w1) * S * 0.62)
        return p

    # ---- décor ----
    def fits(self, x, y, w, h):
        """Le décor ne doit masquer ni piste, ni route, ni terrain, ni maison."""
        b = self.prot[max(0, int(y - h) // 4):int(y + 6) // 4, max(0, int(x - w / 2)) // 4:int(x + w / 2) // 4]
        return b.size > 0 and (b > 0).mean() < 0.02

    def add(self, k, x, y, sc):
        im = self.kit[k]
        w, h = im.width * sc, im.height * sc
        if x - w / 2 < 2 or x + w / 2 > W - 2 or y > H - 2 or y - h < 2 or not self.fits(x, y, w, h): return False
        if any(abs(x - a) < (w + c) * 0.33 and abs(y - b) < 24 for a, b, c in self.placed): return False
        self.placed.append((x, y, w))
        self.stamps.append((y, x, k, sc, self.rng.random() < 0.5))
        return True

    def paste(self, canvas, y, x, k, sc, flip, light=None):
        im = self.kit[k]
        im = im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS)
        if flip and k != 11: im = im.transpose(Image.FLIP_LEFT_RIGHT)
        a = np.asarray(im, np.float32)
        rgb = a[..., :3] * (light if light is not None else 1)
        im = Image.fromarray(np.dstack([np.uint8(np.clip(rgb, 0, 255)), np.uint8(a[..., 3])]), 'RGBA')
        w, h = im.size
        # ombre portée vers le bas à droite
        sh = Image.new('L', (w * 2, h)); ImageDraw.Draw(sh).ellipse((w * 0.45, h - w * 0.26 - 2, w * 1.65, h - 2), fill=95)
        sh = sh.filter(ImageFilter.GaussianBlur(max(2, w * 0.05)))
        canvas.paste((22, 30, 26), (round(x - w), round(y - h + w * 0.09)), sh)
        canvas.alpha_composite(im, (round(x - w / 2), round(y - h))) if canvas.mode == 'RGBA' else canvas.paste(im, (round(x - w / 2), round(y - h)), im)

    def local_light(self, x, y):
        p = self.img[max(0, y - 70):y + 20:4, max(0, x - 60):x + 60:4].reshape(-1, 3).astype(float)
        ref = {'alpes': 84, 'canyon': 135, 'ile': 84}[self.w]
        return float(np.clip((p.mean() / ref) ** 0.5, 0.66, 1.08))

    def finish_stamps(self):
        cv = Image.fromarray(self.img)
        for y, x, k, sc, f in sorted(self.stamps):
            self.paste(cv, y, x, k, sc, f, self.local_light(int(x), int(y)))
        self.img = np.asarray(cv).copy()

    def build(self):
        w, rng = self.w, self.rng
        # 1. pourtour plus net : il a été agrandi davantage que le centre
        soft = Image.fromarray(self.img)
        sharp = np.asarray(soft.filter(ImageFilter.UnsharpMask(2.2, 90, 2)))
        m = Image.new('L', (W // 4, H // 4), 255); ImageDraw.Draw(m).rectangle((205, 250, 545, 865), fill=0)
        m = np.asarray(m.filter(ImageFilter.GaussianBlur(8)).resize((W, H)), np.float32)[..., None] / 255
        self.img = np.uint8(self.img + (sharp.astype(np.float32) - self.img) * m)

        self.trail = self.trails()
        lots = {i: (x, y) for i, x, y in GEO[w]['lots']}
        lots.update({k: (x * S, y * S) for k, (x, y) in LOTS.get(w, {}).items()})
        self.lots = lots
        plaza = {'alpes': (450, 1210), 'canyon': (600, 1200), 'ile': (610, 1160)}[w]
        self.grass = self.ground_mean(int(plaza[0] * S), int(plaza[1] * S), 80)
        self.dirt = {'alpes': (166, 157, 134), 'canyon': (242, 192, 134), 'ile': (152, 112, 72)}[w]
        q = spline(np.asarray(ROADS[w]['peint'][6:]) * S, 12) if ROADS[w]['peint'] else np.asarray(GEO[w]['road'], float)[40:140]
        px = self.img[q[:, 1].astype(int), q[:, 0].astype(int)].astype(float)
        roadcol = np.median(px[px.mean(1) > np.percentile(px.mean(1), 72)], 0)  # teinte de la route déjà peinte
        if w == 'canyon': roadcol = roadcol * 0.4 + np.array([214, 160, 112]) * 0.6

        # 2. terrains
        alp = {i: (x, y) for i, x, y in GEO['alpes']['lots']}
        for i, (x, y) in sorted(lots.items(), key=lambda v: v[1][1]):
            if i in ('l-caisse', 'l-navette') or i == 'l-parking' and w != 'ile': continue  # dalles déjà peintes
            self.pad(int(x), int(y), clear=i in ('l-parking',) and w == 'ile' or i.startswith('l-x') or i in ('l-ouest', 'l-est', 'l-sud-est', 'l-sud', 'l-sud-ouest'))
        # replat du départ : sol net à la place du halo flou, bordé de rochers côté paroi
        if w != 'alpes':
            cx, cy, rx, ry = {'canyon': (1500, 1022, 262, 34), 'ile': (1520, 1020, 240, 40)}[w]
            x0, y0 = cx - 340, cy - 90
            yy, xx = np.mgrid[y0:y0 + 180, x0:x0 + 680].astype(np.float32)
            d = np.hypot((xx - cx) / rx, (yy - cy) / ry) + (self.noise[y0:y0 + 180, x0:x0 + 680] / 255 - 0.5) * 0.4
            if w == 'canyon':  # la paroi reprend sa couleur sous l'ancien halo
                haze = np.clip((1.45 - np.hypot((xx - cx) / 300, (yy - cy + 12) / 46)) / 0.6, 0, 1) * (yy < cy + 6)
                rock = self.img[y0 - 75:y0 + 105, x0:x0 + 680].astype(np.float32) * 0.9
                self.blend(x0, y0, rock, haze)
            self.blend(x0, y0, self.tex(1, x0, y0, x0 + 680, y0 + 180, self.dirt, 1), np.clip((1 - d) / 0.12, 0, 1))
            for a in np.linspace(3.3, 6.12, 15):
                k = int(rng.choice(ROCKS[w][:2] + BUSHES[w][:2]))
                self.stamps.append((cy + np.sin(a) * ry + 8, cx + np.cos(a) * (rx + 8) + rng.uniform(-8, 8), k, SCALE[w] * rng.uniform(0.36, 0.6), rng.random() < 0.5))
        # 3. route de la navette
        r = ROADS[w]
        link = self.road(r['link'], *r['w'], roadcol)
        if r['peint']: full = np.vstack([spline(np.asarray(r['peint']) * S, 5)[:-1], link])
        else:
            old = np.asarray(GEO[w]['road'], float)[::-1]
            cut = int(np.hypot(*(old - link[0]).T).argmin())
            full = np.vstack([old[:cut], link])
        self.roadpts = simplify(full, 26)

        # 4. zones protégées
        for p in self.trail.values(): self.protect_line(p, 62)
        for p in GEO[w]['pistes'][3:]: self.protect_line(np.asarray(p['path']), 70)
        self.protect_line(full, 60)
        d = ImageDraw.Draw(self.protect)
        for b in HOUSES[w]: d.rectangle([v * S / 4 for v in b], fill=255)
        d.polygon([(v[0] * S / 4, v[1] * S / 4) for v in [(330, 1085), (870, 1085), (880, 1390), (330, 1390)]], fill=255)  # la place reste dégagée
        if w == 'alpes': d.ellipse([v * S / 4 for v in (530, 640, 665, 725)], fill=255)
        small = np.asarray(Image.fromarray(self.img).resize((W // 4, H // 4), Image.BOX)).astype(int)
        water = (small[..., 2] > small[..., 0] + 28) & (small[..., 1] > small[..., 0] + 18) & (small[..., 2] > 95)
        self.water = ndi.binary_dilation(water, iterations=2)
        self.prot = np.maximum(np.asarray(self.protect), self.water * 255)
        self.placed = []
        sc = SCALE[w]

        # 5. raccords entre le parc et le pourtour : bosquets, buissons et rochers
        def band(n, fx, fy, trees):
            for _ in range(n):
                x, y = fx(), fy()
                px = small[min(999, int(y) // 4), min(749, max(0, int(x) // 4))]
                green = px[1] >= px[0] and px[2] < px[1]
                dark = px.sum() < 260
                u = rng.random()
                k = rng.choice(TREES[w]) if u < trees and (green or w == 'canyon') else rng.choice(BUSHES[w]) if u < 0.88 else rng.choice(ROCKS[w])
                size = sc * rng.uniform(0.75, 1.1) * (0.62 + 0.42 * y / H) * (1.0 if k < 4 else 0.55 if k < 8 else 0.62)
                self.add(int(k), x, y, size)
        tr = {'alpes': 0.72, 'canyon': 0.3, 'ile': 0.6}[w]
        for cx in (800, 2212):
            band(420, lambda: rng.normal(cx, 34), lambda: rng.uniform(1130, 3560), tr)
        band(260, lambda: rng.uniform(800, 2212), lambda: rng.normal(3530, 30), tr * 0.5)
        # abords de la nouvelle route
        lk = np.asarray(link)
        def near():
            q = lk[rng.integers(len(lk))]; s = rng.choice([-1, 1]); return q[0] + s * rng.uniform(40, 95), q[1] + rng.uniform(-20, 50)
        for _ in range(300):
            x, y = near(); k = rng.choice(BUSHES[w] + ROCKS[w] + TREES[w]); self.add(int(k), x, y, sc * rng.uniform(0.6, 0.95) * (0.62 + 0.42 * y / H) * (1.0 if k < 4 else 0.5))
        # lisière des terrains dégagés
        for i, (x, y) in lots.items():
            for _ in range(26):
                a = rng.uniform(0, 6.283); k = rng.choice(BUSHES[w] + ROCKS[w][-1:])
                self.add(int(k), x + np.cos(a) * rng.uniform(165, 195), y + np.sin(a) * rng.uniform(92, 118), sc * rng.uniform(0.34, 0.5))
        self.finish_stamps()

    # ---- friche d'une piste fermée ----
    def friche(self, pid):
        """Calque posé sur une piste fermée : l'herbe a repoussé, une barrière bloque le départ."""
        p = simplify(self.trail[pid], 6)
        x0, y0 = np.maximum(0, (p.min(0) - (90, 130)).astype(int)); x1, y1 = (p.max(0) + (90, 60)).astype(int)
        im = Image.new('L', (x1 - x0, y1 - y0)); d = ImageDraw.Draw(im)
        end = len(p) - 14  # l'arrivée est commune aux pistes : elle reste dégagée
        for x, y in p[2:end]: d.ellipse((x - x0 - 27, y - y0 - 22, x - x0 + 27, y - y0 + 22), fill=255)
        m = np.asarray(im.filter(ImageFilter.GaussianBlur(7)), np.float32) / 255
        n = self.noise[y0:y1, x0:x1] / 255 - 0.5
        a = np.clip((m + n * 0.9 - 0.45) / 0.25, 0, 1) * 0.84
        g = self.wild
        rgb = self.tex(0, x0, y0, x1, y1, g, 0.7) * (1 + n[..., None] * 0.5)
        cv = Image.fromarray(np.dstack([np.uint8(np.clip(rgb, 0, 255)), np.uint8(a * 255)]), 'RGBA')
        items, rng = [], np.random.default_rng(len(pid) + 3)
        for i in range(6, end, 3):
            x, y = p[i] - (x0, y0)
            k = int(rng.choice(BUSHES[self.w] * 2 + ROCKS[self.w][1:]))
            items.append((y + rng.uniform(-8, 14), x + rng.uniform(-22, 22), k, SCALE[self.w] * rng.uniform(0.26, 0.46), rng.random() < 0.5))
        bx, by = p[8] - (x0, y0)
        items.append((by + 14, bx, 11, 0.24, False))
        for y, x, k, sc, f in sorted(items):
            self.paste(cv, y, x, k, sc, f, self.local_light(int(x + x0), int(y + y0)))
        return cv, (int(x0), int(y0))


res = {}
OUT.mkdir(parents=True, exist_ok=True)
for w in WORLDS:
    m = Map(w); m.build()
    m.wild = {'alpes': (92, 112, 48), 'canyon': (196, 112, 62), 'ile': (62, 92, 34)}[w]
    Image.fromarray(m.img).save(OUT / f'{w}.png', compress_level=1)
    r = res[w] = {'trails': {k: np.round(simplify(v, 24)).astype(int).tolist() for k, v in m.trail.items()}, 'road': np.round(m.roadpts).astype(int).tolist(),
                  'lots': {k: [int(x), int(y)] for k, (x, y) in m.lots.items()}, 'friches': {}}
    for pid in {'alpes': ['foret'], 'canyon': ['t2', 't3'], 'ile': ['t2', 't3']}[w]:
        cv, off = m.friche(pid)
        cv.save(OUT / f'friche-{w}-{pid}.png', compress_level=1)
        r['friches'][pid] = {'file': f'friche-{w}-{pid}.png', 'offset': list(off), 'w': cv.width, 'h': cv.height}
    (OUT / f'{w}.json').write_text(json.dumps(r))
