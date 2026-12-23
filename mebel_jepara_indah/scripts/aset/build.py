# Olah aset Instagram @mebel_jepara_indah ("assets mebel_jepara_indah", tidak di-commit) menjadi file web:
#   koleksi : foto -> public/koleksi/<slug>/NN.webp (1080, q70) + NN-thumb.webp (480, q66); video -> NN.mp4 (maks 540px, maks 12 dtk, dengan suara aslinya)
#   proses : public/proses/<slug>/NN.(webp|mp4), banding: public/banding/<slug>-(a|b).webp
# Nomor foto = nama file di folder postingan. Foto pertama tiap model = sampul.
# Lalu menulis src/data/media.generated.ts. Jalankan: npm run assets (semua diolah ulang),
# atau python scripts/aset/build.py --baru (hanya yang belum ada; dipakai saat menambah model)
# atau python scripts/aset/build.py --video (olah ulang videonya saja)
import json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets mebel_jepara_indah', 'mebel_jepara_indah')
PUB = os.path.join(ROOT, 'public')

# <slug>: daftar "<kode post>:<nomor foto,...>"; v = video pertama post itu
KOLEKSI = {
    'meja-suar-ujung-utuh': 'DghWrP0mgN2:2,1,3,4',
    'meja-suar-8-heroshima': 'DgcVxgbGiRS:2,1,3',
    'meja-sambung-selly': 'DgOkgVUo7Nu:1,2',
    'meja-suar-kaki-besi': 'DflruF7Gnmn:2,3,1,4',
    'set-jati-140': 'Dgo2Tb0GpoU:2,1,3',
    'sofa-jati': 'DgsV1lOGmFc:1,3,2,4',
    'kursi-selly-rotan': 'DfmgHKimkEu:4,1,3,2,5,6',
    'meja-suar-6-ropan': 'DgxOAAvIULy:1',
    'dipan-rotan-hitam': 'BED:1',
    'meja-kopi-suar': 'DhSvwsxIFNZ:v',
    'meja-trembesi-selly': 'DbMioyekyJW:1,2,3,4,5',
    'nakas-retro': 'Dg0rWewoipV:1',
    'meja-sambung-heroshima': 'DgK_ZiDkzww:1,2',
    'bangku-suar-natural': 'DZiKzviGrLX:1,2',
    'meja-suar-250': 'DZAT__TI8ZI:1',
    'kabinet-gantung-4-pintu': 'KABINET:4',
    'set-ropan-jati': 'DgF4cj4I_wF:1,2',
    'meja-suar-6-heroshima': 'Df4avDFIS9-:1',
    'kursi-ropan-jok': 'Df67R_smnun:1,2',
    'meja-trembesi-bangku': 'DbTn1gmk45I:1,3,2,4',
    'kursi-bar-selly-hijau': 'REAL:v4',
    'meja-suar-200': 'DY-VWIdzFSF:1',
    'set-jati-80': 'DhN0HjEI59X:v',
    'sofa-tiga-dudukan': 'REAL:v7',
    'papan-suar-sambung': 'DfwiH3pGnmi:1,2',
    'dipan-rotan-lengkung': 'BED:2',
    'meja-gelap-kaki-silang': 'DgAlNZiGt0-:3,1,2,4',
    'kursi-ropan-jati': 'Df9ygvJoYRM:v',
    'meja-suar-jumbo': 'DY-Vq3NzfAe:1',
    'set-sate': 'DfzLmGgIC1s:v',
    'kursi-santai-anyam-tali': 'DYz3aJzoYnI:v',
    'meja-suar-tanpa-sambungan': 'DZDkvPSz14r:1',
    'set-jati-200': 'DctYQ06oBi2:v',
    'kabinet-gantung-2-laci': 'KABINET:5',
    'meja-trembesi-ropan': 'DbUwsXFog6o:1',
    'bangku-suar-hitam': 'DaYSUjVmjOT:1,2',
    'meja-suar-rotan-heroshima': 'DZaKIPKmjAK:1,2',
    'kursi-selly-jok': 'Dbf8OMRILiu:v',
    'set-ropan-rotan': 'DZP-FtaGm8Z:1,2,3',
    'meja-suar-bangku-4-kursi': 'DZFkMSaIlz-:1',
    'dipan-rak-lampu': 'BED:3',
    'meja-trembesi-selly-rotan': 'DaztRQXoBAw:v',
    'meja-heroshima-4': 'DaR9LqMI3yi:1',
    'meja-suar-kaki-putih': 'DaR8b5JI6si:1',
    'sofa-rangka-kayu': 'REAL:v8',
    'meja-suar-bangku-5-kursi': 'DZICyWnINCc:1',
    'meja-ropan-kaki-u': 'DagKFceTn66:v',
    'kursi-lengan-kayu': 'REAL:v6',
    'meja-suar-8-selly': 'DZXP4uFoeyS:1',
    'set-meja-8-kursi': 'DY412GIonKQ:1',
    'meja-heroshima-jok': 'Dacl824Id4l:v',
    'kabinet-gantung-rak': 'KABINET:6',
    'meja-suar-bangku-silang': 'DZKfvcQoV3R:1',
    'set-ropan-kafe': 'DaAwYwOIGIk:1',
    'dipan-sandaran-kain': 'BED:4',
    'meja-suar-kursi-rotan': 'DZVSvZFIPYS:1',
    'set-ropan-jati-4': 'DaYTTjBzNl6:v',
    'kursi-bar-sandaran-tali': 'DY4zhFuGhBv:1,2,3',
    'kursi-wishbone': 'DYoz51kIa1N:1 DYozvwDIeXJ:1 DYoz2wBoxIQ:1',
    'kursi-santai-pijakan': 'DYmn9dWIeDE:1 DYmoCzNojos:1',
    'kursi-jeanneret': 'DYwnTMYo9fI:1',
    'kursi-cesca-rotan': 'DYwqnhOoaMS:1 DYyFcWrzkHl:1 DYyFsc4ziSs:1',
    'kursi-silang': 'DYsZLlgTlT_:1',
    'kursi-bar-lengan': 'DY40DP-oUZ6:1',
    'kursi-tanduk': 'DYozZBeo_5o:1',
    'kursi-santai-pasangan': 'DYmnd1wIvye:1',
    'kursi-besi-kulit': 'DYwo5P8opOm:1',
    'kursi-thonet-rotan': 'DYucI5eoDhv:1',
    'dipan-hitam-bergaris': 'BED:5',
    'kursi-lengan-tali': 'DYu1w2jE02B:1,2',
    'bangku-bar-tali': 'DYz7eqPziA2:1',
    'kursi-windsor-hitam': 'DYqyxFeodj6:1 DYqzAaCoGJL:1',
    'kursi-lengan-lengkung': 'DYozEKCIIpr:1',
    'kursi-santai-tali': 'DYmn3gTIgIw:1',
    'kursi-cesca-jok': 'DYxQVflo1LA:1 DYwruvRItK4:1',
    'kursi-punggung-rotan': 'DYucXUtob-j:1',
    'kursi-bar-punggung-kayu': 'DY40nfbmmPJ:2,1',
    'kursi-lapis-kain': 'DYmmW3TmpzM:1,2',
    'kursi-besi-hijau': 'DYwonDKIOyr:1',
    'kursi-anyam-lengan': 'DYozLt-o9wD:1 DYu2GTDz2mA:1',
    'kabinet-gantung-panjang': 'KABINET:1',
    'kursi-santai-rotan': 'DYmnOmcoJGL:1',
    'kursi-jeruji-warna': 'DYo0_iWmsSD:1,2',
    'kursi-besi-lengkung': 'DYwqAbEovSE:1 DYwqOimIhQa:1',
    'kursi-jari-jari': 'DYo0l1Joexb:1',
    'bangku-bar-kayu': 'DYz7qitTiWp:1',
    'kursi-tali-hitam': 'DYu17slzfy-:1',
    'kursi-santai-kain': 'DYmmutbmtCM:1,2',
    'kursi-cesca-lengan': 'DYxQqxRI2cO:1',
    'kursi-thonet-kayu': 'DYsaEYqzi6g:1',
    'kursi-bar-rendah': 'DY40SwMIdj7:1',
    'kursi-lengan-tegak': 'DYozfvool_O:1',
    'kursi-jok-abu': 'DYqzfw-IcSo:1',
    'kursi-besi-rotan': 'DYwpVJTod1X:1',
    'bangku-bar-dapur': 'DYz68IqTELd:1 DYz7ROMTmJe:1',
    'kursi-lengan-kecil': 'DYu2gCMzpwS:1',
    'kursi-jeanneret-terang': 'DYwnelIIo8N:1',
    'kursi-bar-sandaran-pendek': 'DY4zulPoj36:1',
    'kursi-jari-jok': 'DYo0tNOoaEK:1',
    'kursi-cesca-kain': 'DYyF4ckT7Lw:1',
}
# Sorotan Instagram ditulis dengan namanya (spasi jadi "_")
PROSES = {
    'asli': 'REAL:v1 REAL:v5 REAL:v13 REAL:v6 REAL:v8 REAL:v10 REAL:v2',
    'pengerjaan': 'KERJA:v1 DfwiH3pGnmi:1 DfwiH3pGnmi:2',
    'pengiriman': 'KIRIM:v1 KIRIM:v2',
}
# slug: (kode, nomor, titik tengah potongan) untuk a dan b
BANDING = {
    'bangku-suar-natural': (('DZiKzviGrLX', 1, (.5, .5)), ('DZiKzviGrLX', 2, (.5, .5))),
}

# detik di video asli yang dipakai sebagai sampul
SAMPUL = {'sofa-tiga-dudukan': .6, 'kursi-ropan-jati': 1, 'set-jati-200': 1.2, 'kursi-santai-anyam-tali': 1, 'meja-trembesi-selly-rotan': 1, 'meja-heroshima-jok': 4.5, 'set-ropan-jati-4': 1.5, 'pengerjaan': 1}
def ff(*a): subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-threads', '2', *a], check=False)
def probe(src, *a): return subprocess.run(['ffprobe', '-v', 'error', *a, '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
# video dengan pita hitam di atas dan bawah
POTONG = {'DhN0HjEI59X': 'crop=iw:ih*0.80:0:ih*0.09,', 'DhSvwsxIFNZ': 'crop=iw:ih*0.80:0:ih*0.09,'}
AWAL = {'DctYQ06oBi2': 0, 'KERJA': 0, 'KIRIM': 0, 'Dbf8OMRILiu': 0}
PANJANG = {'KERJA': 10.0, 'KIRIM': 11.0, 'Dbf8OMRILiu': 11.0, 'DctYQ06oBi2': 11.0}
def kode(src): return next((k for k, v in dirs.items() if src.startswith(v + os.sep)), '')
def potong(src):
    dur = float(probe(src, '-show_entries', 'format=duration') or 0)
    return dur, AWAL.get(kode(src), max(0, min(dur - 13, 5)))  # lewati pembuka supaya hasil jadinya terlihat
def video(src, dst):
    dur, ss = potong(src); ss = str(ss)
    vf = POTONG.get(next((k for k, v in dirs.items() if src.startswith(v + os.sep)), ''), '') + "scale='min(540,iw)':-2"
    ff('-ss', ss, '-i', src, '-t', str(PANJANG.get(kode(src), 12)), '-vf', vf, '-c:a', 'aac', '-b:a', '80k', '-ac', '2', '-ar', '44100', '-c:v', 'libx264', '-crf', '32', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst + '.mp4')
    for t in (max(0, min(dur, 12) * .7), 0):
        ff('-ss', str(t), '-i', dst + '.mp4', '-frames:v', '1', dst + '.png')
        if os.path.exists(dst + '.png'): break
    if (d := SAMPUL.get(os.path.basename(os.path.dirname(dst)))): ff('-ss', str(d), '-i', src, '-vf', "scale='min(720,iw)':-2", '-frames:v', '1', dst + '.png')
    Image.open(dst + '.png').convert('RGB').save(dst + '.webp', quality=66, method=6); os.remove(dst + '.png')
def buka(src): return ImageOps.exif_transpose(Image.open(src)).convert('RGB')
KARTU = {'BED': {1: (396, 832), 2: (343, 883), 3: (436, 875), 4: (436, 875), 5: (352, 875)}, 'KABINET': {n: (264, 965) if n == 1 else (352, 875) for n in range(1, 8)}}
def photo(src, dst):
    im = buka(src)
    for k, v in KARTU.items():
        if k in dirs and src.startswith(dirs[k]):
            y0, y1 = v[int(os.path.basename(src)[:2])]; im = im.crop((78, y0 + 8, 641, y1 - 8))
    big = im.copy(); big.thumbnail((1080, 1440)); big.save(dst + '.webp', quality=70, method=6)
    im.thumbnail((480, 640)); im.save(dst + '-thumb.webp', quality=66, method=6)

BARU = '--baru' in sys.argv
VIDEO = '--video' in sys.argv
for d in () if BARU or VIDEO else ('koleksi', 'proses', 'banding'): shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)
dirs = {d[11:]: os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('20')}
NAMA = {'kabinet gantung': 'KABINET', 'tempat tidur_bed': 'BED', 'pengerjaan': 'KERJA', 'shiping': 'KIRIM', 'real pic of MJI': 'REAL', 'kursi_chair': 'KURSI', 'meja_table': 'MEJA'}
dirs |= {NAMA[d[8:].rsplit('_', 1)[0]]: os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('sorotan_')}
def file(code, n, ext): return os.path.join(dirs[code], f'{int(n):02d}{ext}')
def video_pertama(code): return os.path.join(dirs[code], next(f for f in sorted(os.listdir(dirs[code])) if f.endswith('.mp4')))
jobs = []
def olah(jenis, slug, spec, poster):
    out = os.path.join(PUB, jenis, slug); os.makedirs(out, exist_ok=True); items, link, dates = [], None, []
    for part in spec.split():
        code, nums = part.rsplit(':', 1)
        cp = os.path.join(dirs[code], 'caption.txt')
        if os.path.exists(cp):  # sorotan tidak punya caption
            cap = open(cp, encoding='utf8').read()
            link = link or re.search(r'Link\s*: (\S+)', cap).group(1)
            dates.append(re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1))
        elif jenis == 'koleksi':  # model dari sorotan: link ke sorotannya, tanpa tanggal
            link = link or re.search(r'Link\s*: (\S+)', open(os.path.join(dirs[code], 'info.txt'), encoding='utf8').read()).group(1)
        for x in nums.split(','):
            k = f'{len(items) + 1:02d}'; dst = os.path.join(out, k); url = f'/{jenis}/{slug}/{k}'
            if x[0] == 'v':
                src = file(code, x[1:], '.mp4') if x[1:] else video_pertama(code); jobs.append((video, src, dst))
                items.append({'type': 'video', 'src': url + '.mp4', poster: url + '.webp', 'audio': True})
            else:
                jobs.append((photo, file(code, x, '.jpg'), dst))
                items.append({'type': 'image', 'src': url + '.webp', poster: url + '-thumb.webp'})
    return items, link, max(dates, default='')
koleksi = {}
for slug, spec in KOLEKSI.items():
    media, link, date = olah('koleksi', slug, spec, 'thumb'); koleksi[slug] = {'date': date, 'link': link, 'media': media}
proses = {slug: olah('proses', slug, spec, 'poster')[0] for slug, spec in PROSES.items()}
os.makedirs(os.path.join(PUB, 'banding'), exist_ok=True)
for slug, pasang in BANDING.items():
    for k, (code, n, c) in zip('ab', pasang):
        if (BARU or VIDEO) and os.path.exists(os.path.join(PUB, 'banding', f'{slug}-{k}.webp')): continue
        ImageOps.fit(buka(file(code, n, '.jpg')), (960, 960), Image.LANCZOS, centering=c).save(os.path.join(PUB, 'banding', f'{slug}-{k}.webp'), quality=74, method=6)
if BARU: jobs = [j for j in jobs if not os.path.exists(j[2] + '.webp')]
if VIDEO: jobs = [j for j in jobs if j[0] is video]
with ThreadPoolExecutor(max_workers=4) as ex: list(ex.map(lambda j: j[0](*j[1:]), jobs))
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(
    '// DIBUAT OTOMATIS oleh scripts/aset/build.py dari aset Instagram @mebel_jepara_indah. Jangan diedit manual.\n\n'
    'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
    'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
    f'export const koleksiMedia: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(koleksi, indent=2)};\n\n'
    f'export const prosesMedia: Record<string, HighlightItem[]> = {json.dumps(proses, indent=2)};\n')
print(len(koleksi), 'koleksi,', sum(len(p['media']) for p in koleksi.values()), 'media;', {k: len(v) for k, v in proses.items()})
