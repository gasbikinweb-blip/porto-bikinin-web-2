# Memotong logo asli klien (logo-asli.jpg) tepat ke objeknya dan membuang latar kremnya.
# Hasil: public/logo-kursi.webp (kursi + KMB), logo.webp dan logo-terang.webp (dengan tulisan FURNITURE dan since 2023).
# Tulisan FURNITURE aslinya hitam; di atas hijau tua dibuat krem supaya terbaca. Warna lain tetap.
import numpy as np
from PIL import Image

a = np.asarray(Image.open('scripts/kmb-assets/logo-asli.jpg').convert('RGB')).astype(float)
LATAR = np.array([243., 240., 235.])
jarak = np.abs(a - LATAR).max(2)
penuh = np.where(np.arange(1080)[:, None] < 380, 125., np.where(np.arange(1080)[:, None] < 610, 140., 215.))
alfa = np.clip((jarak / penuh - .1) / .8, 0, 1)
warna = np.clip((a - (1 - alfa[..., None]) * LATAR) / np.maximum(alfa[..., None], .05), 0, 255)
polos = np.dstack([warna, alfa * 255])


def simpan(nama, kotak, teks=None):
    x = polos.copy()
    if teks:
        x[620:, :, :3] = teks
    Image.fromarray(x.round().astype('uint8'), 'RGBA').crop(kotak).save(nama, lossless=True)


simpan('public/logo-kursi.webp', (311, 240, 740, 595))
# Jarak kosong di atas 'since 2023' dirapatkan 240 piksel supaya logonya tidak terlalu tinggi
polos[700:770] = polos[940:1010]
polos[770:] = 0
simpan('public/logo.webp', (311, 240, 740, 763), (245, 240, 220))
simpan('public/logo-terang.webp', (311, 240, 740, 763), (20, 48, 31))
