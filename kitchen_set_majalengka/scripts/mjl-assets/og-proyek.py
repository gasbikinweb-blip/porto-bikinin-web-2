# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/proyek/<slug>.jpg (sampul = foto pertama proyek), public/og.jpg (halaman utama), dan ikon tab src/app/icon.png
# Jalankan: python scripts/mjl-assets/og-proyek.py (butuh font Segoe UI dari Windows)
import os, re
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'mjl.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
# Tanda sama dengan public/brand/mark.svg: kabinet atas, garis lampu, kabinet bawah
KOTAK = [(0, 0, 22, 14), (26, 0, 48, 14), (0, 18, 48, 21), (0, 25, 13, 40), (17, 25, 31, 40), (35, 25, 48, 40)]
def logo(w, color, lampu=(245, 176, 65)):
    k = 40; im = Image.new('RGBA', (48 * k, 40 * k), color + (0,)); d = ImageDraw.Draw(im)
    for x0, y0, x1, y1 in KOTAK: d.rectangle((x0 * k, y0 * k, x1 * k - 1, y1 * k - 1), fill=(lampu if y0 == 18 else color) + (255,))
    return im.resize((w, round(w * 40 / 48)), Image.LANCZOS)
def font(size, bold=False): return ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if bold else 'seguisb.ttf'), size)
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (27, 30, 34))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (560, 630), centering=(0.5, 0.5)), (640, 0))
    m = logo(84, (241, 242, 244)); im.paste(m, (64, 64), m); d = ImageDraw.Draw(im)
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
assert P, 'Daftar proyek di mjl.ts tidak terbaca'
for slug, name, cat, place in P:
    kartu(os.path.join(ROOT, 'public', 'proyek', slug, '01.webp'), name, ('Desain' if cat == 'desain' else 'Kitchen Set Majalengka') + '  ·  ' + place, os.path.join(out, slug + '.jpg'))
kartu(os.path.join(ROOT, 'public', 'proyek', 'dapur-kabinet-lengkung', '01.webp'), 'Kitchen set, lemari & backdrop TV', 'Kitchen Set Majalengka  ·  Jawa Barat', os.path.join(ROOT, 'public', 'og.jpg'))
for n, s in (('icon', 96), ('apple-icon', 180)):
    ic = Image.new('RGB', (s, s), (27, 30, 34)); m = logo(round(s * .64), (255, 255, 255)); ic.paste(m, ((s - m.width) // 2, (s - m.height) // 2), m); ic.save(os.path.join(ROOT, 'src', 'app', n + '.png'))
print(len(P), 'gambar share')
