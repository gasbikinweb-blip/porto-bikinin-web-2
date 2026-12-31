# Olah aset Instagram @woodenfurni.id ("assets woodenfurni-id/woodenfurni.id", tidak di-commit) menjadi file web:
#   post  : foto -> public/produk/<kode>/NN.webp (1080) + NN-thumb.webp (480); video -> NN.mp4 (540px, maks 20 dtk, audio AAC mono 64k) + poster
#   sorotan: public/sorotan/<slug>/NN.(webp|mp4) dari daftar GALERI (480px, maks 15 dtk, audio dipertahankan bila ada)
# lalu menulis src/data/media.generated.ts. Jalankan: python scripts/aset/build.py
import os, re, json, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets woodenfurni-id', 'woodenfurni.id')
PUB = os.path.join(ROOT, 'public')
for d in ('produk', 'sorotan'):
    shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)

jobs = []
def has_audio(src):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', src], capture_output=True, text=True)
    return bool(r.stdout.strip())

def video(src, dst_noext, width, maxs):
    def run():
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-t', str(maxs), '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-vf', f"scale='min({width},iw)':-2",
                        '-c:v', 'libx264', '-crf', '30', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst_noext + '.mp4'], check=False)
        jpg = dst_noext + '.jpg'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '0.5', '-i', src, '-frames:v', '1', '-vf', f"scale='min({width},iw)':-2", jpg])
        if not os.path.exists(jpg):
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-frames:v', '1', '-vf', f"scale='min({width},iw)':-2", jpg])
        Image.open(jpg).convert('RGB').save(dst_noext + '.webp', quality=72); os.remove(jpg)
    jobs.append(run)

def slugify(s):
    s = re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
    return s or 'kayu'

posts, highlights = {}, {}
# Hanya berkas di daftar ini yang diambil dari sorotan. Bukti transfer, chat, pesanan Tokopedia, testimoni,
# dan paket yang label alamatnya terbaca SENGAJA tidak masuk karena memuat data pelanggan.
GALERI = {
    'pengerjaan': [('PADELNCO.PKU', '07 04 03 05 08'), ('PADELBALIKPAPAN', '04 03 02')],
    'proyek': [('PADELBALIKPAPAN', '10 08 14 15 06 13 09'), ('JOLTCOFFEE', '04')],
    'kamar': [('PROJECTKOSTDIY', '02 07 03 04'), ('VILACASAIMABALI', '05 02 03 04 08')],
    'gambar': [('Drawing 3D', '08 06 07 09 10 05 01 02')],
    'kirim': [('SHIPPING', '14 03 13 02'), ('PADELNCO.PKU', '01 06'), ('JOLTCOFFEE', '02 05')],
}
def cari_sorotan(nama):
    return next(f for f in os.listdir(SRC) if f.startswith('sorotan_' + nama))
for slug, isi in GALERI.items():
    out = os.path.join(PUB, 'sorotan', slug); os.makedirs(out, exist_ok=True)
    items = []
    for nama, nomor in isi:
        path = os.path.join(SRC, cari_sorotan(nama))
        for no in nomor.split():
            f = next(x for x in os.listdir(path) if x.startswith(no + '.'))
            src = os.path.join(path, f); base = f'{len(items) + 1:02d}'
            if f.lower().endswith('.mp4'):
                video(src, os.path.join(out, base), 480, 15)
                items.append({'type': 'video', 'src': f'/sorotan/{slug}/{base}.mp4', 'poster': f'/sorotan/{slug}/{base}.webp', 'audio': has_audio(src)})
            else:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((1080, 1920) if slug == 'gambar' else (720, 1280))
                im.save(os.path.join(out, base + '.webp'), quality=76)
                items.append({'type': 'image', 'src': f'/sorotan/{slug}/{base}.webp', 'poster': f'/sorotan/{slug}/{base}.webp'})
    highlights[slug] = {'name': slug, 'items': items}
# Post: hanya yang dipakai di src/data/katalog.ts
katalog = open(os.path.join(ROOT, 'src', 'data', 'katalog.ts'), encoding='utf8').read()
for folder in sorted(os.listdir(SRC)):
    path = os.path.join(SRC, folder)
    if folder.startswith('sorotan_') or not os.path.isdir(path): continue
    code = folder.split('_', 1)[1]
    if code not in katalog: continue
    files = sorted(f for f in os.listdir(path) if f.lower().endswith(('.jpg', '.mp4')))
    if True:
        out = os.path.join(PUB, 'produk', code); os.makedirs(out, exist_ok=True)
        media = []
        for n, f in enumerate(files, 1):
            src = os.path.join(path, f); base = f'{n:02d}'
            if f.lower().endswith('.mp4'):
                video(src, os.path.join(out, base), 540, 20)
                media.append({'type': 'video', 'src': f'/produk/{code}/{base}.mp4', 'thumb': f'/produk/{code}/{base}.webp', 'audio': has_audio(src)})
            else:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
                big = im.copy(); big.thumbnail((1080, 1600)); big.save(os.path.join(out, base + '.webp'), quality=80)
                th = im.copy(); th.thumbnail((480, 720)); th.save(os.path.join(out, base + '-thumb.webp'), quality=72)
                media.append({'type': 'image', 'src': f'/produk/{code}/{base}.webp', 'thumb': f'/produk/{code}/{base}-thumb.webp'})
        cap = open(os.path.join(path, 'caption.txt'), encoding='utf8').read()
        date = re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1)
        link = re.search(r'Link\s*: (\S+)', cap).group(1)
        posts[code] = {'date': date, 'link': link, 'media': media}

with ThreadPoolExecutor(max_workers=4) as ex:
    list(ex.map(lambda j: j(), jobs))

ts = ('// DIBUAT OTOMATIS oleh scripts/aset/build.py dari aset Instagram @woodenfurni.id. Jangan diedit manual.\n\n'
      'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
      'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
      f'export const posts: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(posts, indent=2)};\n\n'
      f'export const highlights: Record<string, {{ name: string; items: HighlightItem[] }}> = {json.dumps(highlights, indent=2, ensure_ascii=False)};\n')
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(ts)
print('posts', len(posts), {k: len(v['items']) for k, v in highlights.items()})
