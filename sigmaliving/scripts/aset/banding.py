# Dua foto gapura dari sudut yang sama untuk geser "saat dibangun / sesudah jadi" di Beranda.
# Diambil dari video sorotan WIP 05 (detik 3) dan 06 (detik 3.5), lalu diluruskan memakai empat titik gapura.
import os, subprocess
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets sigmaliving', 'sigmaliving00')
WIP = os.path.join(SRC, next(x for x in os.listdir(SRC) if x.startswith('sorotan_WIP')))
OUT = os.path.join(ROOT, 'public', 'banding'); os.makedirs(OUT, exist_ok=True)
def ambil(f, t):
    png = os.path.join(OUT, '_.png')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(t), '-i', os.path.join(WIP, f), '-frames:v', '1', png], check=True)
    im = Image.open(png).convert('RGB'); os.remove(png); return im
lama, baru = ambil('05.mp4', 3), ambil('06.mp4', 3.5)
# ujung kiri & kanan balok atas, kaki dalam tiang kiri & kanan
P = [(10, 152), (460, 396), (100, 767), (385, 699)]
Q = [(47, 205), (460, 449), (136, 858), (409, 758)]
# Kemiripan (geser, putar, skala) dengan kuadrat terkecil: tidak melenturkan fotonya
A, b = [], []
for (px, py), (qx, qy) in zip(P, Q):
    A += [[qx, -qy, 1, 0], [qy, qx, 0, 1]]; b += [px, py]
a, c, tx, ty = np.linalg.lstsq(np.array(A), np.array(b), rcond=None)[0]
lama = lama.transform(baru.size, Image.AFFINE, (a, -c, tx, c, a, ty), Image.BICUBIC)
plat = (628, 690, 712, 728)  # pelat nomor mobil disamarkan
baru.paste(baru.crop(plat).filter(ImageFilter.GaussianBlur(9)), plat)
kotak = (46, 150, 706, 975)
for im, n in ((lama, 'dibangun'), (baru, 'jadi')): im.crop(kotak).save(os.path.join(OUT, f'gapura-{n}.webp'), quality=84)
print('skala', round(float(np.hypot(a, c)), 3))
