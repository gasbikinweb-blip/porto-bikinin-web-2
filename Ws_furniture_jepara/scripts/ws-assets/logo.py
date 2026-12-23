# Logo dari pemilik (assets Ws_furniture_jepara/Logo WS.jpg) -> public/logo.webp (lingkaran penuh), public/logo-ws.webp (tanda WS untuk header),
# public/logo.png (untuk data Google), dan ikon tab src/app/icon.png + apple-icon.png
# Jalankan: python scripts/ws-assets/logo.py
import os
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
im = Image.open(os.path.join(ROOT, 'assets Ws_furniture_jepara', 'Logo WS.jpg')).convert('RGB')
def bulat(box, size, radius):
    a = im.crop(box).resize((size * 2, size * 2), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', a.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, size * 2 - 1, size * 2 - 1), radius * 2, fill=255)
    a.putalpha(m); return a.resize((size, size), Image.LANCZOS)
penuh = (145, 140, 945, 940)  # lingkaran kuas + jarak tepi
P = lambda *x: os.path.join(ROOT, *x)
bulat(penuh, 480, 240).save(P('public', 'logo.webp'), quality=90)
im.crop(penuh).resize((512, 512), Image.LANCZOS).save(P('public', 'logo.png'), optimize=True)
ws = im.crop((379, 345, 721, 641)); kotak = Image.new('RGB', (380, 380), im.getpixel((20, 20))); kotak.paste(ws, (19, 38))
def ikon(size, r):
    a = kotak.resize((size * 2, size * 2), Image.LANCZOS).convert('RGBA'); m = Image.new('L', a.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size * 2 - 1, size * 2 - 1), r * 2, fill=255); a.putalpha(m)
    return a.resize((size, size), Image.LANCZOS)
ikon(144, 34).save(P('public', 'logo-ws.webp'), quality=92)
ikon(96, 20).save(P('src', 'app', 'icon.png'))
kotak.resize((180, 180), Image.LANCZOS).save(P('src', 'app', 'apple-icon.png'))
