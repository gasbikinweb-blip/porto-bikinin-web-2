# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/koleksi/<slug>.jpg (sampul = foto pertama koleksi), public/og.jpg (halaman utama).
# Jalankan: npm run og (butuh font Segoe UI dari Windows)
import os, re
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'katalog.ts'), encoding='utf8').read()
out = os.path.join(ROOT, 'public', 'og', 'koleksi'); os.makedirs(out, exist_ok=True)
def font(size, bold=False): return ImageFont.truetype('C:/Windows/Fonts/' + ('segoeuib.ttf' if bold else 'seguisb.ttf'), size)
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (42, 24, 19))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (560, 630), centering=(0.5, 0.5)), (640, 0))
    lg = Image.open(os.path.join(ROOT, 'public', 'brand', 'logo-light.png')).convert('RGBA'); lg = lg.resize((330, round(330 * lg.height / lg.width)), Image.LANCZOS)
    im.paste(lg, (60, 60), lg)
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
    d.text((64, 530), sub, font=font(24), fill=(116, 194, 242))
    im.save(dst, quality=82, optimize=True, progressive=True)
media = open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), encoding='utf8').read()
def sampul(sumber):
    # Foto pertama yang bukan video, sama seperti urutan di katalog.ts
    for x in sumber.split():
        kode, _, nomor = x.partition(':')
        i = media.index('"%s": {' % kode); isi = re.findall(r'"type": "(\w+)",\s*"src": "([^"]+)"', media[i:media.index('\n  }', i)])
        for t, f in ([isi[int(n) - 1] for n in nomor.split(',')] if nomor else isi):
            if t == 'image': return os.path.join(ROOT, 'public', *f.split('/'))
    if isi: return os.path.join(ROOT, 'public', *isi[0][1].replace('.mp4', '.webp').split('/'))  # model yang hanya punya video
    raise SystemExit('Tidak ada foto: ' + sumber)
blok = src[src.index('const daftar'):src.index('export type ProductFull')]
P = [[k.strip() for k in b.split('|')] for b in blok.split('\n') if b.count('|') == 7 and not b.startswith('//')]
assert len(P) == 100, len(P)
for b in P: kartu(sampul(b[7]), b[1], 'Woodenfurni.id  ·  ' + b[2], os.path.join(out, b[0] + '.jpg'))
kartu(sampul('DcGWFKqkweK'), 'Set meja makan dan kabinet jati custom', 'Woodenfurni.id  ·  Jepara, Jawa Tengah', os.path.join(ROOT, 'public', 'og.jpg'))
print(len(P), 'gambar share')
