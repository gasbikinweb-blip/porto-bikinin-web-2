# Olah aset Instagram @sigmaliving00 ("assets sigmaliving/sigmaliving00", tidak di-commit) menjadi file web di public/proyek/<kode>/:
#   foto  -> NN.webp (sisi terpanjang 1600) + NN-thumb.webp (560); bingkai putih/abu dari Instagram dipotong (POTONG)
#   video -> NN.mp4 (540px, maks 30 dtk, suara dipertahankan) + NN.webp sebagai poster
# lalu menulis src/data/media.generated.ts. Sekalian mengambil logo dari video. Jalankan: npm run assets
import json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops, ImageDraw, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets sigmaliving', 'sigmaliving00')
OUT = os.path.join(ROOT, 'public', 'proyek')
SOROTAN = {'sorotan_Interior': 'INT', 'sorotan_RAW DESIGN': 'RAW', 'sorotan_WIP': 'WIP'}
# Bingkai dari unggahan Instagram: (kiri, atas, kanan, bawah)
POTONG = {
    **{f'{k}:1': (60, 226, 1380, 1213) for k in 'CWVp3rQpIiM CWVp8_hJDI7 CWVpUafpJ0K CWVpdpXpn_P CWVpfo_JVQX CWVq0P9pI3c CWVq2APJDlN CWVqABIJisH CWVqxh0p3DR'.split()},
    'CfikjpNP_6a:1': (60, 250, 1382, 1192), 'CfikoMBvnwg:1': (60, 250, 1382, 1191),
    'Dc-Tt9NCQ0Y:1': (542, 152, 2883, 3915), 'Dc-Tt9NCQ0Y:2': (0, 388, 2272, 3678), 'Dc-Tt9NCQ0Y:3': (0, 152, 2064, 3440),
    'Dc-Tt9NCQ0Y:4': (0, 520, 2130, 3922), 'Dc-Tt9NCQ0Y:5': (796, 152, 3109, 3822), 'Dc-Tt9NCQ0Y:6': (308, 335, 2980, 3818),
}
# Poster video diambil pada detik ini (bawaan 0.5)
POSTER = {'DcCudqdpU6W:1': 16, 'DcSHIdyJnYh:1': 17, 'DfQuUUqpGqD:1': 14, 'WIP:2': 11, 'WIP:1': 5, 'DaWdKH2vb_y:1': 43, 'INT:1': 8, 'Cfk2uNOFK8S:1': 45}
MULAI = {'Cfk2uNOFK8S:1': 20}
SARING = {'Cfk2uNOFK8S:1': 'crop=720:438:0:421,'}  # buang pita hitam

jobs, posts = [], {}
def foto(src, dst, kunci):
    def run():
        im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
        if kunci in POTONG: im = im.crop(POTONG[kunci])
        for sisi, akhir, q in ((1600, '', 80), (560, '-thumb', 74)):
            x = im.copy(); x.thumbnail((sisi, sisi), Image.LANCZOS); x.save(f'{dst}{akhir}.webp', quality=q)
    jobs.append(run)
def video(src, dst, kunci):
    saring = SARING.get(kunci, '') + "scale='min(540,iw)':-2"
    def run():
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(MULAI.get(kunci, 0)), '-i', src, '-t', '30', '-vf', saring, '-c:v', 'libx264', '-crf', '30',
                        '-preset', 'medium', '-threads', '2', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-movflags', '+faststart', dst + '.mp4'], check=True)
        png = dst + '.png'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(POSTER.get(kunci, 0.5)), '-i', src, '-frames:v', '1', '-vf', saring, png], check=True)
        Image.open(png).convert('RGB').save(dst + '.webp', quality=76); os.remove(png)
    jobs.append(run)
def bersuara(src):
    return bool(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip())

def logo():
    # Kartu penutup video WIP: logo resmi merah-emas di atas hitam. Kecerahan dipakai sebagai transparansi.
    png = os.path.join(ROOT, 'public', '_logo.png')
    wip = next(x for x in os.listdir(SRC) if x.startswith('sorotan_WIP'))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '45', '-i', os.path.join(SRC, wip, '05.mp4'), '-frames:v', '1', png], check=True)
    im = Image.open(png).convert('RGB').crop((84, 544, 650, 738)); os.remove(png)
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    r, g, b = im.split()
    a = ImageChops.lighter(ImageChops.lighter(r, g), b).point(lambda v: max(0, min(255, int((v - 40) * 1.75))))
    batas = 290  # x < batas = lambang, sisanya tulisan
    brand = os.path.join(ROOT, 'public', 'brand'); os.makedirs(brand, exist_ok=True)
    for nama, lambang, tulisan in (('dark', (165, 18, 42), (28, 20, 22)), ('light', (212, 30, 58), (232, 190, 112))):
        w = Image.new('RGB', im.size, tulisan); w.paste(lambang, (0, 0, batas, im.height)); w.putalpha(a)
        w.crop(w.getbbox()).save(os.path.join(brand, f'logo-{nama}.png'), optimize=True)
    m = a.crop((0, 0, batas, im.height)); m = m.crop(m.point(lambda v: 255 if v > 60 else 0).getbbox())
    for nama, s in (('icon', 96), ('apple-icon', 180)):
        k = Image.new('RGBA', (s * 4, s * 4), (0, 0, 0, 0)); d = ImageDraw.Draw(k)
        d.rounded_rectangle((0, 0, s * 4 - 1, s * 4 - 1), 0 if nama == 'apple-icon' else s // 2, fill=(165, 18, 42, 255))
        h = int(s * 2.5); t = m.resize((round(h * m.width / m.height), h), Image.LANCZOS)
        k.paste((255, 255, 255, 255), ((s * 4 - t.width) // 2, (s * 4 - h) // 2), t)
        k.resize((s, s), Image.LANCZOS).save(os.path.join(ROOT, 'src', 'app', nama + '.png'), optimize=True)
if '--logo' in sys.argv: logo(); sys.exit()

katalog = open(os.path.join(ROOT, 'src', 'data', 'katalog.ts'), encoding='utf8').read()
shutil.rmtree(OUT, ignore_errors=True)
for folder in sorted(os.listdir(SRC)):
    path = os.path.join(SRC, folder)
    kode = next((v for k, v in SOROTAN.items() if folder.startswith(k)), None) or folder.split('_', 1)[1]
    if kode not in katalog: print('tidak dipakai:', kode); continue
    os.makedirs(os.path.join(OUT, kode))
    media = []
    for n, f in enumerate(sorted(x for x in os.listdir(path) if x.endswith(('.jpg', '.mp4'))), 1):
        src, web = os.path.join(path, f), f'/proyek/{kode}/{n:02d}'
        dst = os.path.join(OUT, kode, f'{n:02d}')
        if f.endswith('.mp4'):
            video(src, dst, f'{kode}:{n}'); media.append({'type': 'video', 'src': web + '.mp4', 'thumb': web + '.webp', 'audio': bersuara(src)})
        else:
            foto(src, dst, f'{kode}:{n}'); media.append({'type': 'image', 'src': web + '.webp', 'thumb': web + '-thumb.webp'})
    ket = next(x for x in os.listdir(path) if x.endswith('.txt'))
    link = re.search(r'Link\s*: (\S+)', open(os.path.join(path, ket), encoding='utf8').read()).group(1)
    posts[kode] = {'link': link, 'media': media}

jobs.append(logo)

with ThreadPoolExecutor(4) as ex: list(ex.map(lambda j: j(), jobs))
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8', newline='\n').write(
    '// DIBUAT OTOMATIS oleh scripts/aset/build.py dari aset Instagram @sigmaliving00. Jangan diedit manual.\n\n'
    'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n\n'
    f'export const posts: Record<string, {{ link: string; media: Media[] }}> = {json.dumps(posts, indent=2)};\n')
print(len(posts), 'post,', sum(len(p['media']) for p in posts.values()), 'berkas')
