# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/proyek/<slug>.jpg (sampul = foto pertama proyek), public/og.jpg (halaman utama), dan ikon tab src/app/icon.png
# Jalankan: python scripts/mjl-assets/og-proyek.py (butuh font Segoe UI dari Windows)
import os, re
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'mjl.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
def font(size, bold=False): return ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if bold else 'seguisb.ttf'), size)
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (27, 30, 34))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (560, 630), centering=(0.5, 0.5)), (640, 0))
    d = ImageDraw.Draw(im); d.text((64, 64), 'Kitchen Set', font=font(34, True), fill=(241, 242, 244)); d.text((64 + d.textlength('Kitchen Set ', font=font(34, True)), 64), 'Majalengka', font=font(34, True), fill=(245, 176, 65))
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
    ic = Image.new('RGB', (s, s), (27, 30, 34)); d = ImageDraw.Draw(ic); d.text((s / 2, s / 2), 'KS', font=font(round(s * .46), True), fill=(245, 176, 65), anchor='mm'); ic.save(os.path.join(ROOT, 'src', 'app', n + '.png'))
print(len(P), 'gambar share')
