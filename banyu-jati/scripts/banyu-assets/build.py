# Olah aset Instagram @banyujati_furniture_jepara ("assets banyu-jati/banyujati_furniture_jepara", tidak di-commit) menjadi file web:
#   post  : foto -> public/produk/<kode>/NN.webp (1080) + NN-thumb.webp (480); video -> NN.mp4 (540px, maks 20 dtk, audio AAC mono 64k) + poster
#   sorotan: public/sorotan/<slug>/NN.(webp|mp4) (480px, maks 15 dtk, audio dipertahankan bila ada)
# lalu menulis src/data/media.generated.ts. Jalankan: python scripts/banyu-assets/build.py
import os, re, json, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets banyu-jati', 'banyujati_furniture_jepara')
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
for folder in sorted(os.listdir(SRC)):
    path = os.path.join(SRC, folder)
    if not os.path.isdir(path):
        continue
    files = sorted(f for f in os.listdir(path) if f.lower().endswith(('.jpg', '.mp4')))
    if folder.startswith('sorotan_'):
        name = re.sub(r'_\d+$', '', folder[len('sorotan_'):]).strip()
        name = re.sub(r'[^\w\s&/.-]', '', name).strip()
        slug = slugify(name)
        out = os.path.join(PUB, 'sorotan', slug); os.makedirs(out, exist_ok=True)
        items = []
        for n, f in enumerate(files, 1):
            src = os.path.join(path, f); base = f'{n:02d}'
            if f.lower().endswith('.mp4'):
                video(src, os.path.join(out, base), 480, 15)
                items.append({'type': 'video', 'src': f'/sorotan/{slug}/{base}.mp4', 'poster': f'/sorotan/{slug}/{base}.webp', 'audio': has_audio(src)})
            else:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((720, 1280))
                im.save(os.path.join(out, base + '.webp'), quality=76)
                items.append({'type': 'image', 'src': f'/sorotan/{slug}/{base}.webp', 'poster': f'/sorotan/{slug}/{base}.webp'})
        highlights[slug] = {'name': name or 'Kayu', 'items': items}
    else:
        code = folder.split('_', 1)[1]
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

ts = ('// DIBUAT OTOMATIS oleh scripts/banyu-assets/build.py dari aset Instagram @banyujati_furniture_jepara. Jangan diedit manual.\n\n'
      'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
      'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
      f'export const posts: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(posts, indent=2)};\n\n'
      f'export const highlights: Record<string, {{ name: string; items: HighlightItem[] }}> = {json.dumps(highlights, indent=2, ensure_ascii=False)};\n')
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(ts)
print('posts', len(posts), {k: len(v['items']) for k, v in highlights.items()})
