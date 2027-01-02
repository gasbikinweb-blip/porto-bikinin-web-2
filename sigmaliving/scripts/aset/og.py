# Gambar share 1200x630 untuk pratinjau link di WhatsApp:
#   public/og/proyek/<slug>.jpg (foto sampul proyek) dan public/og.jpg (halaman utama).
# Jalankan: npm run og (butuh font Bahnschrift dari Windows)
import json, os
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(ROOT, 'src', 'data', 'katalog.ts'), encoding='utf8').read()
gen = open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), encoding='utf8').read()
posts = json.loads(gen[gen.index('[] }> = ') + 7:].strip().rstrip(';'))
out = os.path.join(ROOT, 'public', 'og', 'proyek'); os.makedirs(out, exist_ok=True)
def font(size): 
    f = ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf', size); f.set_variation_by_name('SemiBold SemiCondensed'); return f
def kartu(cover, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), (61, 10, 21))
    im.paste(ImageOps.fit(Image.open(cover).convert('RGB'), (600, 630)), (600, 0))
    lg = Image.open(os.path.join(ROOT, 'public', 'brand', 'logo-light.png')); lg = lg.resize((250, round(250 * lg.height / lg.width)), Image.LANCZOS)
    im.paste(lg, (60, 60), lg)
    d, size = ImageDraw.Draw(im), 64
    while True:  # kecilkan huruf sampai muat 3 baris
        f, lines, cur = font(size), [], ''
        for w in judul.split():
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) > 480 and cur: lines.append(cur); cur = w
            else: cur = t
        lines.append(cur)
        if len(lines) <= 3 and all(d.textlength(x, font=f) <= 490 for x in lines): break
        size -= 2
    y = 496 - len(lines) * int(size * 1.1)
    for x in lines: d.text((60, y), x, font=f, fill=(248, 239, 233)); y += int(size * 1.1)
    d.text((60, 530), sub, font=font(27), fill=(232, 190, 112))
    im.save(dst, quality=82, optimize=True, progressive=True)
def sampul(sumber):
    # Foto pertama yang bukan video, sama seperti urutan di katalog.ts
    isi = []
    for x in sumber.split():
        kode, _, nomor = x.partition(':'); m = posts[kode]['media']
        isi += [m[int(n) - 1] for n in nomor.split(',')] if nomor else m
    m = next((x for x in isi if x['type'] == 'image'), None)
    return os.path.join(ROOT, 'public', *(m['src'] if m else isi[0]['thumb']).split('/'))
P = [[k.strip() for k in b.split('|')] for b in src[src.index('const daftar'):src.index('type Spec')].split('\n') if b.count('|') == 7]
for b in P: kartu(sampul(b[7]), b[1], b[2], os.path.join(out, b[0] + '.jpg'))
kartu(sampul('DgJdsvBid0o:1'), 'Dari 0 sampai jadi, serahkan ke kami', 'Kontraktor & interior di Tuban', os.path.join(ROOT, 'public', 'og.jpg'))
print(len(P), 'gambar share')
