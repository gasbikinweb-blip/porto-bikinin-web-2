# Foto produk jati dari postingan lama @doanismeubel (diunduh manual, "assets doanismeubel/jati/<tanggal>_<kode>/NN.jpg")
# -> public/produk/<kode>/NN.webp (1080) + NN-thumb.webp (480), lalu src/data/jati.generated.ts
import os, json
from PIL import Image, ImageOps
SRC = 'assets doanismeubel/jati'
posts = {}
for d in sorted(os.listdir(SRC)):
    date, code = d.split('_', 1)
    out = f'public/produk/{code}'; os.makedirs(out, exist_ok=True)
    media = []
    for f in sorted(x for x in os.listdir(os.path.join(SRC, d)) if x.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))):
        base = os.path.splitext(f)[0]
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, d, f))).convert('RGB')
        big = im.copy(); big.thumbnail((1080, 1600)); big.save(f'{out}/{base}.webp', quality=80)
        th = im.copy(); th.thumbnail((480, 720)); th.save(f'{out}/{base}-thumb.webp', quality=72)
        media.append({'type': 'image', 'src': f'/produk/{code}/{base}.webp', 'thumb': f'/produk/{code}/{base}-thumb.webp'})
    posts[code] = {'date': date, 'link': f'https://www.instagram.com/p/{code}/', 'media': media}
with open('src/data/jati.generated.ts', 'w', encoding='utf-8') as fh:
    fh.write('// DIBUAT OTOMATIS oleh scripts/doanis-assets/build_jati.py. Jangan diedit manual.\n')
    fh.write("import type { Media } from './media.generated';\n\n")
    fh.write('export const jatiPosts: Record<string, { date: string; link: string; media: Media[] }> = ' + json.dumps(posts, indent=2) + ';\n')
print(len(posts), sum(len(p['media']) for p in posts.values()))
