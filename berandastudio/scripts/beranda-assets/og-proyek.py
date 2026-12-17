# Gambar share per proyek (1200x630) untuk pratinjau link di WhatsApp: public/og/proyek/<slug>.jpg
# Sampul = foto pertama proyek, logo B + nama proyek di pojok kiri bawah. Jalankan: python scripts/beranda-assets/og-proyek.py
import os, re, glob
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'beranda.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
mark = Image.open(os.path.join(ROOT, 'public', 'brand', 'mark-light.png')); mark.thumbnail((70, 110))
def font(name, size):
    try: return ImageFont.truetype(f'C:/Windows/Fonts/{name}', size)
    except OSError: return ImageFont.load_default()
big, small = font('segoeuisl.ttf', 64), font('segoeuib.ttf', 20)
for slug, name, codes in re.findall(r"slug: '([^']+)', name: '([^']+)'.*?codes: \[([^\]]*)\]", src, re.S):
    cover = None
    for c in re.findall(r"'([^']+)'", codes):
        files = sorted(f for f in glob.glob(os.path.join(ROOT, 'public', 'proyek', c, '[0-9][0-9].webp')))
        if files: cover = files[0]; break
    if not cover: print('tanpa foto', slug); continue
    im = ImageOps.fit(Image.open(cover).convert('RGB'), (1200, 630), centering=(0.5, 0.45))
    # gradasi gelap di bawah supaya teks terbaca
    g = Image.new('L', (1, 630))
    for y in range(630): g.putpixel((0, y), int(225 * max(0.0, (y - 250) / 380) ** 0.9))
    im = Image.composite(Image.new('RGB', im.size, (18, 17, 15)), im, g.resize((1200, 630)))
    im.paste(mark, (60, 630 - 60 - mark.size[1]), mark)
    d = ImageDraw.Draw(im); x = 60 + mark.size[0] + 26
    d.text((x, 630 - 60 - mark.size[1] - 6), name, font=big, fill=(244, 239, 231))
    d.text((x + 2, 630 - 60 - 26), 'BERANDA STUDIO  ·  ARSITEK  ·  INTERIOR  ·  BUILD', font=small, fill=(224, 138, 94))
    im.save(os.path.join(out, slug + '.jpg'), quality=80, optimize=True, progressive=True)
    print(slug, os.path.basename(os.path.dirname(cover)))
