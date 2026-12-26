# Gambar share 1200x630 untuk pratinjau link di WhatsApp: public/og/<slug>.jpg, public/og.jpg, dan ikon tab.
# Jalankan dari folder project: python scripts/kmb-assets/og.py (butuh font Arial Rounded & Segoe UI dari Windows)
import os, re, shutil
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

F = 'C:/Windows/Fonts/'
DATA = open('src/data/products.ts', encoding='utf8').read()
KATEGORI = dict(re.findall(r"slug: '([^']+)',\s*name: '([^']+)',\s*text:", DATA))
PRODUK = re.findall(r"slug: '([^']+)',\s*name: '([^']+)',\s*category: '([^']+)'", DATA)
HIJAU, KREM, EMAS = (17, 52, 42), (245, 240, 220), (242, 182, 50)


def topeng(w, h, r):
    m = Image.new('L', (w * 2, h * 2), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w * 2 - 1, h * 2 - 1), r * 2, fill=255)
    return m.resize((w, h), Image.LANCZOS)


def kartu(foto, judul, sub, dst, logo):
    im = Image.new('RGB', (1200, 630), HIJAU)
    d = ImageDraw.Draw(im)
    f = ImageOps.fit(Image.open(foto).convert('RGB'), (540, 574), Image.LANCZOS)
    im.paste(f, (632, 28), topeng(540, 574, 46))
    im.paste(logo, (54, 34), logo)
    ukuran = 64
    while True:  # kecilkan huruf sampai muat 3 baris
        fn, baris, kini = ImageFont.truetype(F + 'ARLRDBD.TTF', ukuran), [], ''
        for w in judul.split():
            t = f'{kini} {w}'.strip()
            if d.textlength(t, font=fn) > 530 and kini:
                baris.append(kini)
                kini = w
            else:
                kini = t
        baris.append(kini)
        if len(baris) <= 3 and all(d.textlength(b, font=fn) <= 540 for b in baris):
            break
        ukuran -= 2
    y = 482 - len(baris) * int(ukuran * 1.1)
    for b in baris:
        d.text((56, y), b, font=fn, fill=KREM)
        y += int(ukuran * 1.1)
    for x in range(58, 590, 26):  # jahitan
        d.line((x, 506, x + 14, 506), fill=EMAS, width=4)
    d.text((57, 530), sub, font=ImageFont.truetype(F + 'seguisb.ttf', 30), fill=(182, 204, 184))
    im.save(dst, quality=84, optimize=True, progressive=True)


def main():
    logo = Image.open('public/logo.webp').convert('RGBA').resize((172, 210), Image.LANCZOS)
    shutil.rmtree('public/og', ignore_errors=True)
    os.makedirs('public/og')
    tugas = [(f'public/produk/{s}.webp', n, f'{KATEGORI[c]}, Banyuwangi', f'public/og/{s}.jpg') for s, n, c in PRODUK]
    tugas.append(('public/produk/sofa-l-zaitun-laci.webp', 'Furniture seukuran rumah Anda', 'Sofa, bufet & furniture custom, Banyuwangi', 'public/og.jpg'))
    with ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda t: kartu(*t, logo), tugas))
    # Ikon tab: logo di atas kotak krem, seperti latar aslinya
    tanda = Image.open('public/logo-kursi.webp').convert('RGBA')
    for nama, s in (('icon', 96), ('apple-icon', 180)):
        im = Image.new('RGBA', (s, s), (243, 240, 235, 255))
        t = ImageOps.contain(tanda, (int(s * .86), int(s * .86)), Image.LANCZOS)
        im.alpha_composite(t, ((s - t.width) // 2, (s - t.height) // 2))
        if nama == 'icon':
            im.putalpha(topeng(s, s, 22))
        im.save(f'src/app/{nama}.png')
    print(len(tugas), 'gambar share')


if __name__ == '__main__':
    main()
