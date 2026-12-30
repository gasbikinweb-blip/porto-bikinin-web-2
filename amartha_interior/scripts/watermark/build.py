"""Buat petak watermark Kenalin Web: python scripts/watermark/build.py -> public/watermark.webp"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

DI_SINI = Path(__file__).parent
L, T = 1600, 1000  # satu petak berisi dua cap berselang-seling, sambungannya tidak terlihat

logo = Image.open(DI_SINI / "logo-kenalin.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo = logo.resize((round(logo.width * 150 / logo.height), 150), Image.LANCZOS)
font = ImageFont.truetype("seguisb.ttf", 104)

cap = Image.new("RGBA", (800, 200), (0, 0, 0, 0))
d = ImageDraw.Draw(cap)
lebar = logo.width + 28 + d.textlength("Kenalin Web", font)
x = round((800 - lebar) / 2)
cap.alpha_composite(logo, (x, 25))
d.text((x + logo.width + 28, 100), "Kenalin Web", font=font, fill="white", anchor="lm")

# Bayangan gelap tipis supaya tulisan putih tetap terbaca di latar terang
bayang = Image.new("RGBA", cap.size, (10, 25, 60, 0))
bayang.putalpha(cap.getchannel("A").filter(ImageFilter.GaussianBlur(5)).point(lambda a: min(255, round(a * 1.5))))
bayang.alpha_composite(cap)
cap = bayang.rotate(24, expand=True, resample=Image.BICUBIC)

petak = Image.new("RGBA", (L, T), (0, 0, 0, 0))
for cx, cy in ((L // 4, T // 4), (L * 3 // 4, T * 3 // 4)):
    for dx in (-L, 0, L):
        for dy in (-T, 0, T):
            lapis = Image.new("RGBA", (L, T), (0, 0, 0, 0))
            lapis.paste(cap, (cx - cap.width // 2 + dx, cy - cap.height // 2 + dy))
            petak.alpha_composite(lapis)
petak.save(DI_SINI.parents[1] / "public" / "watermark.webp", quality=82, method=6)
