"""Mengolah aset mentah "assets rentalkamera/" menjadi public/. Jalankan: python scripts/aset.py
Butuh: pip install opencv-python-headless numpy pillow
"""
import os
from concurrent.futures import ThreadPoolExecutor
import cv2
import numpy as np
from PIL import Image

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IG = os.path.join(AKAR, 'assets rentalkamera', 'rentalkamera.kulonprogo')
PUB = os.path.join(AKAR, 'public')


def buka(lokasi):
    folder, nomor = lokasi.split('/')
    folder = next(d for d in os.listdir(IG) if folder in d)
    return Image.open(os.path.join(IG, folder, f'{nomor}.jpg')).convert('RGB')


def simpan(im, nama, lebar, mutu=74):
    tujuan = os.path.join(PUB, nama)
    os.makedirs(os.path.dirname(tujuan), exist_ok=True)
    if im.width > lebar:
        im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
    im.save(tujuan, 'WEBP', quality=mutu, method=6)


def potong(im, kotak):
    w, h = im.size
    return im.crop([round(v * s) for v, s in zip(kotak, (w, h, w, h))])


def hero():
    """Foto Canon 700D di tepi danau: tangan & kamera dipisah dari latar, latar dibuat blur per bukaan lensa."""
    asli = np.array(buka('DXaqtYgkufJ/01'))[:, :, ::-1].copy()
    h, w = asli.shape[:2]
    # Hapus tulisan dari postingan
    tulisan = np.zeros((h, w), np.uint8)
    area = asli[655:725, 60:975]
    tulisan[655:725, 60:975] = (area.min(axis=2) > 205).astype(np.uint8) * 255
    tulisan = cv2.dilate(tulisan, np.ones((9, 9), np.uint8))
    # Ditambal gradasi tegak per kolom; inpaint biasa meninggalkan garis lurus di tengah tulisan
    isi = asli.astype(np.float64)
    baris = np.arange(h)
    for x in np.flatnonzero(tulisan.any(axis=0)):
        kena = tulisan[:, x] > 0
        for c in range(3):
            isi[kena, x, c] = np.interp(baris[kena], baris[~kena], asli[~kena, x, c])
    isi = cv2.GaussianBlur(isi, (0, 0), 3)
    tepi = cv2.GaussianBlur(tulisan, (0, 0), 1.5)[:, :, None] / 255
    tepi = np.maximum(tepi, tulisan[:, :, None] / 255)
    bersih = (asli * (1 - tepi) + isi * tepi).astype(np.uint8)

    # Garis luar kasar tangan + kamera, lalu dirapikan GrabCut
    garis = np.array([[0, 1690], [95, 1590], [205, 1440], [255, 1400], [325, 1385], [395, 1275], [388, 1115], [440, 975],
                      [530, 920], [575, 918], [582, 880], [690, 812], [765, 838], [850, 826], [900, 870], [913, 835], [1158, 697],
                      [1250, 880], [1010, 1005], [990, 1000], [980, 1075], [880, 1135], [870, 1230], [780, 1305], [690, 1315],
                      [607, 1290], [600, 1350], [565, 1400], [560, 1470], [495, 1660], [450, 1690], [425, 1800], [400, 1919], [0, 1919]])
    kasar = np.zeros((h, w), np.uint8)
    cv2.fillPoly(kasar, [garis], 255)
    k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
    gc = np.full((h, w), cv2.GC_BGD, np.uint8)
    gc[cv2.dilate(kasar, k(45)) > 0] = cv2.GC_PR_BGD
    gc[kasar > 0] = cv2.GC_PR_FGD
    gc[cv2.erode(kasar, k(41)) > 0] = cv2.GC_FGD
    cv2.grabCut(bersih, gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    masker = np.where((gc == 1) | (gc == 3), 255, 0).astype(np.uint8)
    masker = cv2.morphologyEx(cv2.morphologyEx(masker, cv2.MORPH_CLOSE, k(13)), cv2.MORPH_OPEN, k(9))
    n, lab, st, _ = cv2.connectedComponentsWithStats(masker)
    masker = np.where(lab == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
    halus = cv2.GaussianBlur(cv2.erode(masker, k(3)), (0, 0), 1.3)

    depan = np.dstack([bersih[:, :, ::-1], halus])
    simpan(Image.fromarray(depan), 'hero/kamera.webp', 1200, 80)
    # Versi layar lebar: kamera di kanan, latar disambung ke kiri untuk tempat tulisan. Dua file ini berukuran sama.
    atas, bawah = 400, 1590
    kosong = np.zeros((bawah - atas, w, 4), np.uint8)
    simpan(Image.fromarray(np.hstack([kosong, depan[atas:bawah]])), 'hero/kamera-lebar.webp', 2880, 80)

    # Latar tanpa tangan & kamera, supaya warna gelapnya tidak bocor ke blur
    lubang = cv2.dilate(masker, k(31))
    kecil = cv2.resize(bersih, (w // 4, h // 4), interpolation=cv2.INTER_AREA)
    lk = cv2.resize(lubang, (w // 4, h // 4), interpolation=cv2.INTER_NEAREST)
    isi = cv2.resize(cv2.inpaint(kecil, lk, 7, cv2.INPAINT_TELEA), (w, h), interpolation=cv2.INTER_CUBIC)
    a = cv2.GaussianBlur(lubang, (0, 0), 4)[:, :, None] / 255
    latar = bersih * (1 - a) + isi * a
    terang = (latar / 255) ** 2.4  # ruang terang, seperti cahaya di sensor
    # Kilau air dan celah daun dikuatkan supaya menjadi bulatan bokeh
    lum = cv2.cvtColor(latar.astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float64) / 255
    kilau = np.clip(lum - cv2.GaussianBlur(lum, (0, 0), 14) - 0.13, 0, 1) * (1 - a[:, :, 0])
    sumber = terang * (1 + 26 * kilau[:, :, None])

    def fokus(r):
        if not r:
            return np.clip(latar * 1.45 - cv2.GaussianBlur(latar, (0, 0), 2.2) * 0.45, 0, 255)
        cakram = k(2 * r + 1).astype(np.float64)
        g = cv2.filter2D(sumber if r > 15 else terang, -1, cakram / cakram.sum(), borderType=cv2.BORDER_REFLECT)
        return 255 * np.clip(g, 0, 1) ** (1 / 2.4)

    gambar = {r: fokus(r) for r in (60, 36, 20, 9, 3, 0)}
    pudar = np.clip((np.arange(w) - (w - 170)) / 170, 0, 1)[None, :, None]  # sambungan kiri selalu sedikit blur
    for f, r in (('1.8', 60), ('2.8', 36), ('4', 20), ('5.6', 9), ('8', 3), ('11', 0)):
        g = gambar[r]
        ke_rgb = lambda x: Image.fromarray(np.clip(x, 0, 255).astype(np.uint8)[:, :, ::-1])
        mutu = 72 if r < 5 else 84
        simpan(ke_rgb(g), f'hero/latar-{f}.webp', 1200 if r < 5 else 900, mutu)
        kiri = g[:, ::-1]
        if r < 20:
            kiri = g[:, ::-1] * pudar + gambar[20][:, ::-1] * (1 - pudar)
        simpan(ke_rgb(np.hstack([kiri, g])[atas:bawah]), f'hero/lebar-{f}.webp', 2400 if r < 5 else 1600, mutu)


def unit():
    """Foto produk berlatar putih dari postingan katalog: latar putih dibuang"""
    sumber = {'60d': 'DeqO4VakrBb/07', '600d': 'DeqO4VakrBb/08', '650d': 'DeqO4VakrBb/09', '700d': 'DeqO4VakrBb/10',
              '550d': 'DeqO4VakrBb/11', 'xa10': 'DeqO4VakrBb/06'}
    for nama, asal in sumber.items():
        a = np.array(buka(asal))
        h, w = a.shape[:2]
        a[: int(h * 0.335)] = 255  # tulisan nama unit
        gelap = 255 - a.min(axis=2)
        isi = cv2.floodFill(np.pad((gelap < 9).astype(np.uint8), 1, constant_values=1), None, (0, 0), 2)[1][1:-1, 1:-1]
        luar = (isi == 2).astype(np.uint8)
        alfa = cv2.GaussianBlur(cv2.erode(1 - luar, np.ones((3, 3), np.uint8)) * 255, (0, 0), 0.9)
        if nama == '550d':  # lensa tele di belakang kamera tidak termasuk paket, jadi dihapus
            ys, xs = np.where(alfa > 40)
            sk, x0, y0 = (xs.max() - xs.min() + 9) / 640, xs.min() - 4, ys.min() - 4
            tepi = [(345, 425), (400, 455), (455, 480), (520, 530), (560, 600), (572, 720), (582, 900), (583, 1200), (575, 1330), (548, 1402)]
            tepi = [(330 + x / 4, 120 + y / 4) for x, y in tepi]
            tepi = [(tepi[0][0], 0)] + tepi + [(tepi[-1][0], 480), (645, 480), (645, 0)]
            cv2.fillPoly(alfa, [np.array([(x0 + x * sk, y0 + y * sk) for x, y in tepi]).round().astype(np.int32)], 0, cv2.LINE_AA)
        _, lab, st, _ = cv2.connectedComponentsWithStats((alfa > 20).astype(np.uint8))
        alfa[lab != 1 + np.argmax(st[1:, 4])] = 0  # buang bintik sisa
        ys, xs = np.where(alfa > 40)
        im = Image.fromarray(np.dstack([a, alfa])).crop((xs.min() - 4, ys.min() - 4, xs.max() + 5, ys.max() + 5))
        print(nama, im.size)
        simpan(im, f'unit/{nama}.webp', 640, 82)


def foto():
    # (asal, tujuan, potongan)
    daftar = [
        ('sorotan_Lokasi/01', 'foto/toko', (0.004, 0.17, 0.972, 0.655)),
        ('sorotan_Unit Kami/02', 'foto/isi-tas', (0.04, 0.275, 0.96, 0.76)),
        ('sorotan_Unit Kami/04', 'foto/unit-kami', (0.0, 0.273, 1.0, 0.727)),
    ]
    daftar += [(f'DQA7goMEsCa/{n:02}', f'hasil/xa10-{i}', None) for i, n in enumerate((4, 2, 8, 5, 3), 1)]
    daftar += [(f'DXaqtYgkufJ/{n:02}', f'hasil/700d-{i}', None) for i, n in enumerate((2, 9, 11, 3, 12), 1)]
    for asal, tujuan, kotak in daftar:
        im = buka(asal)
        simpan(potong(im, kotak) if kotak else im, f'{tujuan}.webp', 1080 if kotak else 800, 72)


if __name__ == '__main__':
    with ThreadPoolExecutor(3) as t:
        for x in [t.submit(f) for f in (hero, unit, foto)]:
            x.result()
