# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/proyek/<slug>.jpg (sampul = foto pertama proyek), public/og.jpg (halaman utama), dan ikon tab src/app/icon.png
# Jalankan: python scripts/amartha-assets/og-proyek.py (butuh font Segoe UI dari Windows)
import os, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'amartha.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
# Bentuk logo sama dengan public/brand/mark.svg
POLY = [[(0,0),(83,0),(83,670),(0,670)], [(107,0),(198,0),(400,192),(400,280)], [(471,262),(899,670),(806,670),(471,350)],
        [(472,0),(562,0),(993,431),(1428,0),(1538,0),(1538,670),(1456,670),(1456,57),(991,520)], [(1598,596),(1674,596),(1674,670),(1598,670)]]
def logo(w, color):
    im = Image.new('RGBA', (1674 * 2, 670 * 2), color + (0,)); d = ImageDraw.Draw(im)
    for p in POLY: d.polygon([(x * 2, y * 2) for x, y in p], fill=color + (255,))
    return im.resize((w, round(w * 670 / 1674)), Image.LANCZOS)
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
tugas = [(os.path.join(ROOT, 'public', 'proyek', slug, '01.webp'), name, ('Konsep desain' if cat == 'desain' else 'Amartha Interior') + '  ·  ' + place, os.path.join(out, slug + '.jpg')) for slug, name, cat, place in P]
induk = {slug: re.sub(r', .*', '', name) for slug, name, _, _ in P}
isi = open(os.path.join(ROOT, 'src', 'data', 'bagian.ts'), encoding='utf8').read()
for slug, name, dari in re.findall(r"slug: '([^']+)',\s+name: '([^']+)',\s+category: '[^']+',\s+dari: '([^']+)'", isi):
    tugas.append((os.path.join(ROOT, 'public', 'bagian', slug + '.webp'), name, 'Amartha Interior  ·  ' + induk[dari], os.path.join(out, slug + '.jpg')))
with ThreadPoolExecutor(6) as ex: list(ex.map(lambda t: kartu(*t), tugas))
kartu(os.path.join(ROOT, 'public', 'proyek', 'ic-house-dapur', '01.webp'), 'Kitchen set & interior custom', 'Amartha Interior  ·  Jombang, Jawa Timur', os.path.join(ROOT, 'public', 'og.jpg'))
for n, s in (('icon', 96), ('apple-icon', 180)):
    ic = Image.new('RGB', (s, s), (48, 48, 48)); m = logo(round(s * .76), (255, 255, 255)); ic.paste(m, ((s - m.width) // 2, (s - m.height) // 2), m); ic.save(os.path.join(ROOT, 'src', 'app', n + '.png'))
print(len(tugas), 'gambar share')
