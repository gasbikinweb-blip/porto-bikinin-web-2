# Sampul 4:5 untuk pekerjaan bagian (src/data/bagian.ts): public/bagian/<slug>.webp (maks 900x1125) + -thumb.webp (480x600)
# dipotong dari foto proyek induk di public/proyek. Jalankan: npm run bagian (setelah npm run assets)
import os, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'public', 'bagian'); os.makedirs(OUT, exist_ok=True)
teks = open(os.path.join(ROOT, 'src', 'data', 'bagian.ts'), encoding='utf8').read().split('export const bagian')[1]
def olah(b):
    slug = re.search(r"slug: '([^']+)'", b).group(1); dari = re.search(r"dari: '([^']+)'", b).group(1)
    n = int(re.search(r'foto: \[(\d+)', b).group(1)); k = re.search(r'potong: \[([^\]]+)\]', b)
    im = Image.open(os.path.join(ROOT, 'public', 'proyek', dari, f'{n:02d}.webp')).convert('RGB')
    if k:
        q = [float(x) for x in k.group(1).split(',') if x.strip()]; W, H = im.size
        im = im.crop((int(q[0] * W), int(q[1] * H), int(q[2] * W), int(q[3] * H)))
    w = min(900, im.width, int(im.height * .8)); big = ImageOps.fit(im, (w, int(w * 1.25)), Image.LANCZOS)
    big.save(os.path.join(OUT, slug + '.webp'), quality=74, method=6)
    ImageOps.fit(im, (480, 600), Image.LANCZOS).save(os.path.join(OUT, slug + '-thumb.webp'), quality=68, method=6)
    return slug
isi = re.split(r'\n  \{', teks)[1:]
with ThreadPoolExecutor(6) as ex: print(len(list(ex.map(olah, isi))), 'sampul')
