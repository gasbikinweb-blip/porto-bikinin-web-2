# Logo Mebel Jepara Indah digambar ulang sebagai vektor dari akhir video sorotan "pengerjaan" (aslinya tertimpa watermark).
# Hasil: public/logo.svg, lalu logo.png/logo.webp dan ikon tab lewat sharp. Ganti dengan file asli bila pemilik punya.
# Jalankan: python scripts/aset/logo.py
import os, subprocess
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
f = TTFont('C:/Windows/Fonts/BOD_BLAI.TTF'); gs = f.getGlyphSet(); cap = f['glyf']['I'].yMax
def huruf(ch, x0, x1, y=695, t=245):  # huruf ditaruh pas di kotaknya
    g = f['glyf'][ch]; k = t / cap; kx = (x1 - x0) / (g.xMax - g.xMin)
    p = SVGPathPen(gs, lambda v: f'{v:.1f}'); gs[ch].draw(TransformPen(p, (kx, 0, 0, -k, x0 - g.xMin * kx, y))); return p.getCommands()
mji = huruf('M', 312, 652) + huruf('J', 620, 845) + huruf('I', 805, 980)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -25 1350 1350"><defs><linearGradient id="n" x1="312" x2="980" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0b0b3c"/><stop offset="1" stop-color="#0b4da2"/></linearGradient></defs>
<path fill="#3a812c" d="M330 228C120 320 0 500 0 730C0 1050 250 1298 560 1298C670 1298 770 1265 845 1220C760 1258 690 1266 620 1262C310 1245 66 1000 66 690C66 500 170 330 330 228Z"/>
<path fill="#7dc22a" d="M660 238C380 240 170 460 170 725C170 1000 390 1216 660 1216C790 1216 900 1165 970 1102C880 1165 800 1187 710 1187C450 1187 240 980 240 720C240 470 430 265 690 258C770 258 820 275 862 306C800 278 720 272 642 297C690 400 800 430 880 428C930 427 975 418 1005 405C950 270 880 200 770 200C720 202 690 220 660 238Z"/>
<path fill="#7dc22a" d="M485 38C420 75 372 130 372 190C372 225 385 250 405 268C402 205 415 150 440 105C420 170 418 220 435 264C480 245 505 200 505 140C505 100 498 65 485 38Z"/>
<path fill="#3a812c" d="M745 35C640 45 545 95 545 170C545 188 547 200 551 210C575 150 615 100 668 75C620 125 590 170 582 220C680 222 730 150 745 35Z"/>
<path fill="#f7941d" d="M655 452C880 440 1063 590 1063 800C1063 1000 900 1143 720 1143C670 1143 620 1132 580 1114C640 1130 700 1132 750 1125C900 1100 1012 960 1012 800C1012 610 850 460 630 475Z"/>
<path fill="#808285" d="M605 583C650 560 700 560 740 570C860 600 927 700 927 810C927 950 820 1052 690 1052C650 1052 615 1045 588 1032C630 1045 670 1046 710 1040C810 1020 893 930 893 800C893 690 800 570 605 583Z"/>
<path fill="url(#n)" d="{mji}M300 723H928V743H300Z"/></svg>'''
open(os.path.join(ROOT, 'public', 'logo.svg'), 'w', encoding='utf8').write(svg)
js = '''const s=require('sharp');const q=n=>s('public/logo.svg',{density:220}).resize(n,n);
const bulat=n=>s(Buffer.from(`<svg width="${n}" height="${n}"><circle cx="${n/2}" cy="${n/2}" r="${n/2}" fill="#fff"/></svg>`));
(async()=>{const k=async(n,r,d,bg)=>{const l=await q(Math.round(n*r)).png().toBuffer();const b=bg?s({create:{width:n,height:n,channels:4,background:'#fff'}}):bulat(n);await b.composite([{input:l,gravity:'center'}]).png().toFile(d)};
await k(480,.8,'public/logo.png');await k(96,.84,'src/app/icon.png');await k(180,.8,'src/app/apple-icon.png',true)})()'''
subprocess.run(['node', '-e', js], cwd=ROOT, check=True)
