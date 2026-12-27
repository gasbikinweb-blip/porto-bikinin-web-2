# Foto latar pembuka Beranda, langsung dari foto aslinya supaya tetap tajam di layar lebar.
# Hasil: public/hero/<slug>.webp. Daftar slug = urutan slide di src/components/HeroFoto.tsx.
# Jalankan dari folder project: python scripts/kmb-assets/hero.py
import os
from katalog import buka
from PIL import Image

SLUG = ['sofa-hijau-bludru', 'bufet-retro-rotan', 'meja-makan-oval-salur', 'backdrop-tv', 'sofa-selonjor-krem']
os.makedirs('public/hero', exist_ok=True)
for b in open('scripts/kmb-assets/katalog.txt', encoding='utf8'):
    k = [x.strip() for x in b.split('|')]
    if len(k) > 3 and k[1] in SLUG:
        im = buka(k[3].split()[0])
        im.thumbnail((1600, 2200), Image.LANCZOS)
        im.save(f'public/hero/{k[1]}.webp', quality=68, method=6)
