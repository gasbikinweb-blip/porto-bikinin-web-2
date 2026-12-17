# Olah aset Instagram @berandastudio ("berandastudio/berandastudio", tidak di-commit) menjadi file web:
#   proyek : foto -> public/proyek/<kode>/NN.webp (1080, q70) + NN-thumb.webp (480, q64); video proses -> NN.mp4 (480px, maks 12 dtk, crf32) + poster
#   sorotan: public/sorotan/<slug>/NN.(webp|mp4) (foto 640px q66, video 432px maks 6 dtk crf33)
#   logo   : public/brand/mark-dark.png & mark-light.png (tanda "B" resmi dari logo-b.jpg, latar dibuang)
# lalu menulis src/data/media.generated.ts. Jalankan: npm run assets
import os, re, json, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'berandastudio', 'berandastudio')
PUB = os.path.join(ROOT, 'public')
for d in ('proyek', 'produk', 'sorotan'):
    shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)

# Hanya post karya & video proses yang dipakai; poster kutipan/grafis tidak
CODES = set('''DYy_1gBSqJu DYy_CPuyotK DYy_p6gksi3 DYyk_YkEr2_ DYylrJ_EtQj DYymBtyElxl
DY_g8CWyBos DY_heZ5ksWe DY_hs2lS3vY DY_lA-zEhuz DY_l_xGyG-f DY_lyGrEq6K
DZKVy3gkutO DZKXRuRkk6T DZKXghiykHs DZKYe_dyZis DZKYwNREkAe DZKZcdXku3k
Ddxc9FUErva Ddxe2a-Eg4_ DdxeLujyxvt Ddxf8bGEreY Ddxg0F3y7fF DdxgidiEqPu
Dd_iD5VkjIP DeB25AsSBDI DeB32QnSqfF DeB4q-eEiyS DeB5VQ8EhkR DeBXP3XEv8Z
DeO-PSHEmGX DeO7rqbSVlk DeO_aP7Ep2O DeTnCroksBr DeTnp_BktBt DeToBcRyu61
Dei0DvSEuxa Dei1XJdyefA DeiXr4xEhwh DejmjQvycTX Dejn97kkrwr DejnbAvkhAy
Det5DrtySUp DeweSsAEvAt Dey6k2kErsv De1h3PyknXu De4IkU_kiTP De4KCxoS8Y6
DfD38oAEizw DfGGYTEEu2g DfIyJsnknf3 DfKBpyEyX_B DfKGJU6krjp DfKHkasEnDE
DfcI29ikqnI DfcMalJEhoP DfcMomRyH96 DfeHGfXGmb3 DfephctGrnI Dfeqd2COBLx
Dfvjw09Ev1Q Dfvl0cnkmbN DfvmHkkSiiG Dfw0DuZEmec DfwXIkKSj7m DfwzjOtEuiz
Df65iibkoSp Df6V-XLgNt7 Df7OFEhEnlF Df8yb8RjJMY Df9cj_YEmCk Df9zMuVNCK6
DgO1LdzkhDe DgPhFPwksFf DgPoWSHyLOp DgRVj93yaf4 DgSZihjEj4P DgSikFJEme3
Dgg_ZRRBkOK Dgh6lSXkpHs Dghetrhklk1 DgjMM1DjO71 DgjpajLEmef DgkPcv9BiGx
Dgy2mvMDYSs Dgz8f2wpbZm DgzcJ-_CZyH Dg1HqSPMRNu Dg1jP87DD5F Dg2cMKZku_P
DdcnJ6vSed2 DddRViRSyCM DdfLG_CyfCo DdoZJA-SV77 Ddq9TwdSVmL Dduz9dNSWd9 DgKV1wZyC0D'''.split())
HL = {'Site Survey': 'survey', 'WIP': 'wip', 'dsg': 'desain', '9_16': 'fasad', 'Animasi': 'animasi', 'Architect': 'arsitektur',
      'Interior Design': 'interior', 'Vizual': 'visual', 'FYI': 'fyi', 'A+W House': 'aw-house', 'NAW House': 'naw-house'}

jobs = []
def has_audio(src):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', src], capture_output=True, text=True)
    return bool(r.stdout.strip())

def video(src, dst, width, maxs, crf):
    def run():
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-t', str(maxs), '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-vf', f"scale='min({width},iw)':-2",
                        '-c:v', 'libx264', '-crf', str(crf), '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst + '.mp4'], check=False)
        jpg = dst + '.jpg'
        for ss in ('1.5', '0'):
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', ss, '-i', src, '-frames:v', '1', '-vf', f"scale='min({width},iw)':-2", jpg])
            if os.path.exists(jpg): break
        Image.open(jpg).convert('RGB').save(dst + '.webp', quality=64, method=6); os.remove(jpg)
    jobs.append(run)

posts, highlights = {}, {}
for folder in sorted(os.listdir(SRC)):
    path = os.path.join(SRC, folder)
    if not os.path.isdir(path):
        continue
    files = sorted(f for f in os.listdir(path) if f.lower().endswith(('.jpg', '.mp4')))
    if folder.startswith('sorotan_'):
        name = re.sub(r'_\d+$', '', folder[len('sorotan_'):]).strip()
        slug = HL.get(name)
        if not slug:
            continue
        out = os.path.join(PUB, 'sorotan', slug); os.makedirs(out, exist_ok=True)
        items = []
        for n, f in enumerate(files, 1):
            src = os.path.join(path, f); base = f'{n:02d}'
            if f.lower().endswith('.mp4'):
                video(src, os.path.join(out, base), 432, 6, 33)
                items.append({'type': 'video', 'src': f'/sorotan/{slug}/{base}.mp4', 'poster': f'/sorotan/{slug}/{base}.webp', 'audio': has_audio(src)})
            else:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((640, 1136))
                im.save(os.path.join(out, base + '.webp'), quality=66)
                items.append({'type': 'image', 'src': f'/sorotan/{slug}/{base}.webp', 'poster': f'/sorotan/{slug}/{base}.webp'})
        highlights[slug] = {'name': name, 'items': items}
    else:
        code = folder.split('_', 1)[1]
        if code not in CODES:
            continue
        out = os.path.join(PUB, 'proyek', code); os.makedirs(out, exist_ok=True)
        media = []
        for n, f in enumerate(files, 1):
            src = os.path.join(path, f); base = f'{n:02d}'
            if f.lower().endswith('.mp4'):
                video(src, os.path.join(out, base), 480, 12, 32)
                media.append({'type': 'video', 'src': f'/proyek/{code}/{base}.mp4', 'thumb': f'/proyek/{code}/{base}.webp', 'audio': has_audio(src)})
            else:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
                big = im.copy(); big.thumbnail((1080, 1350)); big.save(os.path.join(out, base + '.webp'), quality=70, method=6)
                th = im.copy(); th.thumbnail((480, 600)); th.save(os.path.join(out, base + '-thumb.webp'), quality=64, method=6)
                media.append({'type': 'image', 'src': f'/proyek/{code}/{base}.webp', 'thumb': f'/proyek/{code}/{base}-thumb.webp'})
        cap = open(os.path.join(path, 'caption.txt'), encoding='utf8').read()
        posts[code] = {'date': re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1), 'link': re.search(r'Link\s*: (\S+)', cap).group(1), 'media': media}

# Logo: tanda "B" resmi (scripts/beranda-assets/logo-b.jpg dari pemilik), hitam di latar putih -> alpha dari kegelapan piksel
brand = os.path.join(PUB, 'brand'); shutil.rmtree(brand, ignore_errors=True); os.makedirs(brand)
g = Image.open(os.path.join(ROOT, 'scripts', 'beranda-assets', 'logo-b.jpg')).convert('L')
a = g.point(lambda v: 0 if v > 230 else min(255, int((230 - v) * 255 / 170)))
a = a.crop(a.getbbox()); a.thumbnail((400, 400))
for name, rgb in (('mark-dark.png', (17, 17, 17)), ('mark-light.png', (244, 239, 231))):
    im = Image.new('RGBA', a.size, rgb + (0,)); im.putalpha(a); im.save(os.path.join(brand, name), optimize=True)
print('logo', a.size)

with ThreadPoolExecutor(max_workers=6) as ex:
    list(ex.map(lambda j: j(), jobs))

ts = ('// DIBUAT OTOMATIS oleh scripts/beranda-assets/build.py dari aset Instagram @berandastudio. Jangan diedit manual.\n\n'
      'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
      'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
      f'export const posts: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(posts, indent=2)};\n\n'
      f'export const highlights: Record<string, {{ name: string; items: HighlightItem[] }}> = {json.dumps(highlights, indent=2, ensure_ascii=False)};\n')
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(ts)
print('posts', len(posts), 'of', len(CODES), {k: len(v['items']) for k, v in highlights.items()})
