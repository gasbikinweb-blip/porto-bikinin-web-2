# Pasangan "saat dibangun / sesudah jadi" untuk bagian geser di Beranda. Semuanya tempat yang sama di proyek taman dan gapura.
# Frame lama digeser, diputar, dan diskala memakai titik yang sama di kedua foto. Fotonya tidak dilenturkan.
import os, subprocess
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets sigmaliving', 'sigmaliving00')
cari = lambda a: os.path.join(SRC, next(x for x in os.listdir(SRC) if a in x))
WIP, JADI = cari('sorotan_WIP'), cari('DaWdKH2vb_y')
OUT = os.path.join(ROOT, 'public', 'banding'); os.makedirs(OUT, exist_ok=True)
B, S, D = (os.path.join(WIP, '05.mp4'), os.path.join(WIP, '06.mp4'), os.path.join(JADI, '01.mp4'))
# nama: (video lama, detik), (video jadi, detik), titik lama, titik jadi, kotak potong di foto jadi, putar?
PASANG = {
    'gapura': ((B, 3), (S, 3.5), [(10, 152), (460, 396), (100, 767), (385, 699)], [(47, 205), (460, 449), (136, 858), (409, 758)], (46, 150, 706, 975), True),
    'gazebo': ((B, 21), (D, 18.5), [(147, 604), (690, 640), (385, 770), (430, 425)], [(21, 866), (617, 874), (321, 918), (345, 545)], None, False),
    'taman': ((B, 36.6), (D, 14.5), [(18, 247), (578, 290), (578, 475)], [(103, 540), (494, 545), (494, 690)], None, False),
    'gerbang': ((B, 32), (D, 21.5), [(155, 365), (452, 303), (338, 728)], [(225, 490), (463, 455), (226, 905)], None, False),
}
def ambil(f, t):
    png = os.path.join(OUT, '_.png')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(t), '-i', f, '-vf', 'scale=720:1280', '-frames:v', '1', png], check=True)
    im = Image.open(png).convert('RGB'); os.remove(png); return im
for nama, (l, j, P, Q, kotak, putar) in PASANG.items():
    lama, baru = ambil(*l), ambil(*j)
    A, b = [], []
    for (px, py), (qx, qy) in zip(P, Q):
        A += [[qx, -qy if putar else 0, 1, 0], [qy, qx if putar else 0, 0, 1]]; b += [px, py]
    a, c, tx, ty = np.linalg.lstsq(np.array(A, float), np.array(b, float), rcond=None)[0]
    if nama == 'gapura':
        plat = (628, 690, 712, 728)  # pelat nomor mobil disamarkan
        baru.paste(baru.crop(plat).filter(ImageFilter.GaussianBlur(9)), plat)
    if kotak is None:  # bidang yang terisi oleh kedua foto, di atas tanda air (y < 1080), rasio 4:5
        x0, x1 = max(0, -tx / a) + 1, min(720, (719 - tx) / a) - 1
        y0, y1 = max(0, -ty / a) + 1, min(1080, (1095 - ty) / a) - 1
        w = min(x1 - x0, (y1 - y0) * .8); h = w / .8
        cx = (x0 + x1) / 2
        kotak = tuple(round(v) for v in (cx - w / 2, y1 - h, cx + w / 2, y1))
    lama = lama.transform(baru.size, Image.AFFINE, (a, -c, tx, c, a, ty), Image.BICUBIC)
    for im, n in ((lama, 'dibangun'), (baru, 'jadi')): im.crop(kotak).resize((660, 825), Image.LANCZOS).save(os.path.join(OUT, f'{nama}-{n}.webp'), quality=84)
    print(nama, 'skala', round(float(np.hypot(a, c)), 3), kotak)
