# Range les images composées dans public/art et écrit les tracés dans src/game/carte.json.
# python3 scripts/carte/export.py <dossier de compose.py>
import json, sys
from pathlib import Path
from PIL import Image

src, root = Path(sys.argv[1]), Path(__file__).resolve().parents[2]
out = {}
for w in ('alpes', 'canyon', 'ile'):
    m = json.loads((src / f'{w}.json').read_text())
    m['file'] = f'carte-{w}.webp'
    im = Image.open(src / f'{w}.png').convert('RGB')
    im.save(root / 'public/art' / m['file'], quality=80, method=6)
    im.resize((360, 480), Image.LANCZOS).save(root / f'public/art/thumb-{w}.webp', quality=82, method=6)  # mini-carte et choix de la montagne
    for f in m['friches'].values():
        im = Image.open(src / f['file'])
        f['file'] = f['file'].replace('.png', '.webp')
        im.save(root / 'public/art' / f['file'], quality=80, alpha_quality=80, method=6)
    out[w] = m
(root / 'src/game/carte.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
