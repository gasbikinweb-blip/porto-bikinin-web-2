# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/koleksi/<slug>.jpg (sampul = foto pertama koleksi), public/og.jpg (halaman utama). Ikon tab dibuat oleh logo.py
# Jalankan: python scripts/ws-assets/og-koleksi.py (butuh font Segoe UI dari Windows)
import os, re
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'ws.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'koleksi'); os.makedirs(out, exist_ok=True)
def font(size, bold=False): return ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if bold else 'seguisb.ttf'), size)
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (27, 30, 34))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (560, 630), centering=(0.5, 0.5)), (640, 0))
    lg = Image.open(os.path.join(ROOT, 'public', 'logo.webp')).convert('RGBA').resize((150, 150), Image.LANCZOS); im.paste(lg, (62, 56), lg)
    d = ImageDraw.Draw(im)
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
    for x in lines: d.text((62, y), x, font=f, fill=(241, 242, 244)); y += int(size * 1.14)
    d.text((64, 530), sub, font=font(24), fill=(245, 176, 65))
    im.save(dst, quality=82, optimize=True, progressive=True)
P = [(s, n, c, p) for s, c, n, p in re.findall(r"^  \[\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)'", src, flags=re.M)]
assert P, 'Daftar koleksi di ws.ts tidak terbaca'
for slug, name, cat, place in P:
    kartu(os.path.join(ROOT, 'public', 'koleksi', slug, '01.webp'), name, 'WS Furniture Jepara  ·  ' + place, os.path.join(out, slug + '.jpg'))
kartu(os.path.join(ROOT, 'public', 'koleksi', 'dipan-laci', '01.webp'), 'Furniture kayu jati custom dari Jepara', 'Meja, kursi, dipan, lemari, bufet', os.path.join(ROOT, 'public', 'og.jpg'))
print(len(P), 'gambar share')
