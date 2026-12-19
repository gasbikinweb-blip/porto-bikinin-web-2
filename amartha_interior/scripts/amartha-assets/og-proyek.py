# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/proyek/<slug>.jpg (sampul = foto pertama proyek), public/og.jpg (halaman utama), dan ikon tab src/app/icon.png
# Jalankan: python scripts/amartha-assets/og-proyek.py (butuh font Segoe UI dari Windows)
import os, re
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'amartha.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
# Bentuk logo sama dengan public/brand/mark.svg
POLY = [[(0,0),(48,0),(48,528),(0,528)], [(72,0),(138,0),(286,150),(286,212)], [(336,210),(664,528),(578,528),(344,290)],
        [(346,0),(414,0),(732,336),(1060,0),(1148,0),(1148,528),(1084,528),(1084,46),(732,408)], [(1194,472),(1254,472),(1254,528),(1194,528)]]
def logo(w, color):
    im = Image.new('RGBA', (1256 * 2, 528 * 2), color + (0,)); d = ImageDraw.Draw(im)
    for p in POLY: d.polygon([(x * 2, y * 2) for x, y in p], fill=color + (255,))
    return im.resize((w, round(w * 528 / 1256)), Image.LANCZOS)
def font(size, bold=False): return ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if bold else 'seguisb.ttf'), size)
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (23, 32, 27))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (560, 630), centering=(0.5, 0.5)), (640, 0))
    m = logo(150, (216, 176, 122)); im.paste(m, (64, 64), m); d = ImageDraw.Draw(im)
    size = 60
    while True:  # kecilkan huruf sampai muat 3 baris
        f, lines, cur = font(size), [], ''
        for w in judul.split():
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) > 520 and cur: lines.append(cur); cur = w
            else: cur = t
        lines.append(cur)
        if len(lines) <= 3 and all(d.textlength(x, font=f) <= 530 for x in lines): break
        size -= 2
    y = 500 - len(lines) * int(size * 1.14)
    for x in lines: d.text((62, y), x, font=f, fill=(238, 241, 236)); y += int(size * 1.14)
    d.text((64, 530), sub, font=font(24), fill=(216, 176, 122))
    im.save(dst, quality=82, optimize=True, progressive=True)
P = re.findall(r"slug: '([^']+)',\s+name: '([^']+)',\s+category: '([^']+)',\s+place: '([^']+)'", src)
for slug, name, cat, place in P:
    kartu(os.path.join(ROOT, 'public', 'proyek', slug, '01.webp'), name, ('Konsep desain' if cat == 'desain' else 'Amartha Interior') + '  ·  ' + place, os.path.join(out, slug + '.jpg'))
kartu(os.path.join(ROOT, 'public', 'proyek', 'ic-house-dapur', '01.webp'), 'Kitchen set & interior custom', 'Amartha Interior  ·  Jombang, Jawa Timur', os.path.join(ROOT, 'public', 'og.jpg'))
for n, s in (('icon', 96), ('apple-icon', 180)):
    ic = Image.new('RGB', (s, s), (36, 72, 58)); m = logo(round(s * .76), (255, 255, 255)); ic.paste(m, ((s - m.width) // 2, (s - m.height) // 2), m); ic.save(os.path.join(ROOT, 'src', 'app', n + '.png'))
print(len(P), 'gambar share')
