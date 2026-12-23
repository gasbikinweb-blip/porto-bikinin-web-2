# Logo dari pemilik (logo-asli.webp, 640px). Latar kremnya diratakan jadi satu warna supaya potongannya menyatu dengan kotaknya.
# Hasil: public/logo.webp (lengkap, footer), public/logo-mji.webp (hiasan + MJI, header), public/logo.png (persegi), dan ikon tab.
# Jalankan: python scripts/aset/logo.py
import os
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(D))
KREM = (248, 238, 225)  # sama dengan bg-[#f8eee1] di Logo.tsx
im = Image.open(os.path.join(D, 'logo-asli.webp')).convert('RGB')
# Latar = titik terang di sekitarnya (tanpa huruf), dihaluskan
latar = im.filter(ImageFilter.MedianFilter(5)).resize((160, 160), Image.LANCZOS)
latar = latar.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(9)).resize(im.size, Image.BICUBIC)
r = np.asarray(im, float) / np.asarray(latar, float)
r = np.clip(r / 0.965, 0, 1)
rata = Image.fromarray((r * KREM).round().astype('uint8'))
def potong(x0, y0, x1, y1, w):
    p = rata.crop((x0, y0, x1, y1)); return p.resize((w, round(w * p.height / p.width)), Image.LANCZOS)
def persegi(p, n, isi):
    w = round(n * isi); p = p.resize((w, round(w * p.height / p.width)), Image.LANCZOS)
    k = Image.new('RGB', (n, n), KREM); k.paste(p, ((n - w) // 2, (n - p.height) // 2)); return k
pub = lambda f: os.path.join(ROOT, 'public', f)
app = lambda f: os.path.join(ROOT, 'src', 'app', f)
lengkap = potong(72, 138, 556, 522, 968)
for x0, x1 in ((130, 216), (414, 500)): rata.paste(KREM, (x0, 252, x1, 342))  # bunga di samping MJI terpotong di versi kecil
mji = potong(168, 142, 460, 342, 584)
lengkap.save(pub('logo.webp'), quality=88, method=6)
mji.resize((292, 200), Image.LANCZOS).save(pub('logo-mji.webp'), quality=90, method=6)
persegi(lengkap, 480, .88).save(pub('logo.png'), optimize=True)
huruf = potong(222, 252, 412, 342, 380)  # ikon tab kecil: huruf MJI saja supaya terbaca
persegi(huruf, 96, .92).save(app('icon.png'), optimize=True)
persegi(mji, 180, .86).save(app('apple-icon.png'), optimize=True)
