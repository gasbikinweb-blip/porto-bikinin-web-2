# Olah aset Instagram @amartha_interior ("assets amartha_interior/amartha_interior", tidak di-commit) menjadi file web:
#   proyek : foto -> public/proyek/<slug>/NN.webp (1080, q70) + NN-thumb.webp (480, q64); video -> NN.mp4 (480px, maks 12 dtk)
#   proses : public/proses/<slug>/NN.(webp|mp4) dari sorotan workshop/produksi/pemasangan (video 432px, maks 8 dtk)
#   banding: public/banding/<slug>-(a|b).webp, potongan slide "Before/After" & "3D Design/Reality"
# Slide promosi ("Konsultasi gratis") sengaja tidak dipakai. Foto pertama tiap proyek = sampul.
# Lalu menulis src/data/media.generated.ts. Jalankan: npm run assets (atau tambah argumen 'banding' untuk gambar banding saja)
import json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets amartha_interior', 'amartha_interior')
PUB = os.path.join(ROOT, 'public')

# <slug>: daftar "<kode post>:<nomor foto,...>"; v = video pertama post itu
PROYEK = {
    'l-house-dapur': 'DfgcyZao94n:1 Dfn4zGmo1O-:1 DfgcyZao94n:2,3 Dfn4zGmo1O-:3 Df6AgsapYr7:v',
    'djavaloka': 'DdSy-EeI6fj:4,1 DegJWafoxat:1 DelOEXFo4ss:1 DeGnn1zIyqx:1 DeqRA1bIzxy:1 DeszjcMoz3R:1,2 De3GE28I5WS:2,3,1 DdSy-EeI6fj:3 DegJWafoxat:3 De0jbk-o74i:2 DdS6gWspp8W:v DevdaEsJ4ui:v',
    'ic-house-dapur': 'DgMBLluozmT:4 DgOrvCuo4gF:3,1 DgMBLluozmT:2,3 DgOrvCuo4gF:2 DgRSPAiowZ7:2',
    'l-house-kamar': 'DfqokTRoyNH:1 DfoDKFyI7f8:1 DgjkH_Go4Kl:1 DftN-kNo2Fc:1 DfqokTRoyNH:2,3 DftN-kNo2Fc:2 DgjkH_Go4Kl:3 DftkZkJpRm6:v Df02dqSpXbW:v',
    'l-house-wardrobe': 'DguAC-8I1O-:3 Df3aTW4Iw1m:4 DfyfLAdI2dO:4 Df3aTW4Iw1m:1 DfyfLAdI2dO:1 Df_Pz89I0ZD:3,4 Dgq_VkXI3Fi:3 DfyfLAdI2dO:2',
    'spica-bakery': 'DTFno6xEh9K:1 DSl7rADkgKf:1 DTFny2xkvVg:1 DTFn_tUEqKa:1 DSjQCKPkjNS:1 DTFno6xEh9K:2 DSl7329kvbJ:1',
    'l-house-pantry': 'Df8piLTI6EL:1 Df6ELRpozft:2 Df_O55gozR9:2,1 Df6ELRpozft:1 Df8piLTI6EL:2,3 Df_O55gozR9:3',
    'malang-dapur-kayu': 'DBvRhjJP1BD:2,3,4,5 DBiF8hkP21Y:3,2,1',
    'gdl-ruang-keluarga': 'DSZc7oAkqIT:1 DSjNYc5ktnr:1 DSjNENUEgjk:1',
    'gdl-dapur': 'DTIAdTmkqOk:1 DTHvU-tklJE:1 DTHvoZNkovS:1 DTHvvwJEufB:1 DTHvU-tklJE:2,3 DTIAsJoknx8:1',
    'l-house-foyer': 'DfQsLecI78B:1 DfYtGPio9jb:1 DfTW63tIw5-:1 DfYtGPio9jb:3 DVc_mJXErwL:2,3,4 DfTW63tIw5-:2',
    'wave-cafe': 'DaU-A_GEg8_:3,1,2,4 DaOwIcdSLih:v DaDLRJZSriT:v',
    'mr-t-kediri': 'DeQaYw1I7nZ:1,3 DeN67LPowKs:1,4,3 DeQaYw1I7nZ:4,2,v',
    'its-teknik-mesin': 'DYgd-kiElla:1 DYl31LdEvDq:1,3,4,5,2 DYgd-kiElla:2 DYgeY3IyiyO:v',
    'puri-galaxy': 'DReCMbTEoMx:2 DRwBKUuEqko:2 DReCMbTEoMx:5,3 DRwzklOkpWW:3,1 DRwtS_qkgZC:1,3 DRwzBqZCaiV:v',
    'dapur-biru': 'DLFF7n0SiWK:2,1,3 DLTnuVQyGmn:v',
    'malang-kamar-panel': 'DB-SY9Zvo7T:3,2,4,1 DB-ShpCv71m:v',
    'backdrop-marmer': 'DQdtr6KEngx:1,2 DQdxH08kifM:v',
    'mr-r-nganjuk': 'DTaDo_akttC:1 DTaD1ZuEv5s:1,2 DTaEdGNknVx:1,v',
    'minibar-jombang': 'DSEjxV4krq1:1 DSEjj9Jkmxk:1 DSEj3R6knee:1',
    'peterongan-dapur': 'DUQH7-bkjVp:1 DUQI6tTEth4:1 DUQH7-bkjVp:2 DUQI6tTEth4:2 DUQIQohEnX9:v',
    'arus-booth': 'DVksYeSkrkG:1,2,3,4',
    'malang-kamar-abu': 'DQd2AcTEgBA:2,1 DQhOIPxCQOa:v',
    'l-house-mushola': 'DgEZIq7oxmo:3 DgJkEZ3I4JT:3 DgG91QLo0ij:1 DgEZIq7oxmo:2 DgJkEZ3I4JT:2',
    'mr-t-jombang': 'DeYxCVeo-xi:1 Deazt1EI3h_:1,3 DeYxCVeo-xi:3 DedPRXKJXXJ:v',
    'bojonegoro-kantor': 'DBOY9IkPBPv:1 DBOZAy0vu34:1 DBQwuYNP63Q:1,2 DBNsp0AvB4Q:v DBQDQvrPNrD:v',
    'desain-window-seat': 'DgWaFi4I-Es:3 DgY9yDko2Bq:3 DgbjDHloxaE:3 DgWaFi4I-Es:2 DgY9yDko2Bq:2',
    'desain-dapur-island': 'Dg6du19I92Y:2 Dg_nYL7o5_i:2,1 Dg6du19I92Y:1 Dg9Cm-0o127:2',
    'desain-kamar-panel-kayu': 'DgwJsPFI4Mk:3 Dg1XDKdIzRx:3 DgwJsPFI4Mk:1,2',
    'desain-kamar-japandi': 'DdGRrqto0fR:1,2,3',
    'desain-laundry': 'DeLTZ3fI1OV:3,1,2',
    'desain-dapur-marmer': 'DdiNjJOIxLA:3,4,1,2',
    'desain-ruang-tv': 'Db46_NMI_Fc:2,1,4,3',
    'desain-foyer': 'DeLTHoeIwKV:3,2,1',
    'desain-kamar-hijau': 'DZzRShOSFJy:1 DZzRCOKS5PV:1 DZzRd1lSa40:1',
    'desain-kamar-oak': 'DbkpfM5Eqkk:2,1,3',
    'desain-kamar-kerja': 'DXdCOFSElei:1 DXdCKwzkkHd:1 DXdCVkjEgOG:1',
    'desain-kamar-gelap': 'Dc5T-4dI6pK:3,1,2',
    'desain-kamar-garis': 'Ddk6G-eo8Vd:3,4,1',
    'desain-kamar-mandi': 'DcsiZwwo63h:3,4,2',
    'desain-dapur-bersih': 'DIJzTVvyVCu:1',
}
# <slug>: daftar "<awal nama sorotan>:<nomor file,...>"
PROSES = {
    'workshop': [('WORKSHOP', '10,9,5,1,14,19,2')],
    'produksi': [('PRODUKSI', '20,5,1,15'), ('MJI', '10,5'), ('INTERIOR', '4')],
    'pemasangan': [('L House', '17,13'), ('Djavaloka', '3,5,1,6'), ('V - Cafe', '3,5'), ('Mr T - Kdr', '1,3'), ('Mr T - Jbg', '4,5')],
}
# slug, kode, nomor, kotak (kiri, atas, kanan, bawah) dalam persen: a = sebelum / 3D, b = sesudah / nyata
def box(tile, x0, y0, x1, y1):  # koordinat dari lembar kontak 5 ubin (2576x644)
    k = 2700 / 2576
    return ((x0 * k - tile * 540) / 540, y0 * k / 675, (x1 * k - tile * 540) / 540, y1 * k / 675)
BANDING = [
    ('l-house', 'DfgcyZao94n', 2, box(0, 81, 98, 434, 312), box(0, 81, 391, 434, 605), None),
    ('wardrobe', 'DfyfLAdI2dO', 2, box(1, 648, 339, 898, 588), box(1, 648, 60, 898, 309), ((738, 440, 804, 466),)),
    ('dapur-kediri', 'DeQaYw1I7nZ', 3, box(2, 1108, 88, 1468, 293), box(2, 1108, 382, 1468, 587), None),
    ('meja-lipat', 'DeN67LPowKs', 3, box(3, 1623, 72, 1983, 291), box(3, 1623, 386, 1983, 605), None),
    ('backdrop', 'DeYxCVeo-xi', 2, box(4, 2163, 95, 2474, 300), box(4, 2163, 319, 2474, 523), ((2176, 256, 2250, 292), (2406, 318, 2464, 346))),
]

# 'Sesudah' wardrobe memakai foto asli tanpa tulisan (bukan potongan slide)
BERSIH = {'wardrobe': ('DguAC-8I1O-', 3, (0, 135, 1080, 1215))}
HANYA_BANDING = 'banding' in sys.argv[1:]

jobs = []
def ff(*a):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-threads', '2', *a], check=False)
def has_audio(src):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', src], capture_output=True, text=True)
    return bool(r.stdout.strip())
def video(src, dst, width, maxs, crf):
    vf = f"scale='min({width},iw)':-2"
    ff('-i', src, '-t', str(maxs), '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-vf', vf, '-c:v', 'libx264', '-crf', str(crf), '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst + '.mp4')
    for ss in ('2', '0'):
        ff('-ss', ss, '-i', src, '-frames:v', '1', '-vf', vf, dst + '.jpg')
        if os.path.exists(dst + '.jpg'): break
    Image.open(dst + '.jpg').convert('RGB').save(dst + '.webp', quality=66, method=6); os.remove(dst + '.jpg')
def photo(src, dst):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    big = im.copy(); big.thumbnail((1080, 1440)); big.save(dst + '.webp', quality=70, method=6)
    im.thumbnail((480, 640)); im.save(dst + '-thumb.webp', quality=66, method=6)

for d in ('banding',) if HANYA_BANDING else ('proyek', 'proses', 'banding'):
    shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)
dirs = {d[11:]: os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('20')}
def files(path, ext): return [os.path.join(path, f) for f in sorted(os.listdir(path)) if f.endswith(ext)]

proyek, proses = {}, {}
for slug, spec in ({} if HANYA_BANDING else PROYEK).items():
    out = os.path.join(PUB, 'proyek', slug); os.makedirs(out)
    media, n, link, dates = [], 0, None, []
    for part in spec.split():
        code, nums = part.rsplit(':', 1)
        cap = open(os.path.join(dirs[code], 'caption.txt'), encoding='utf8').read()
        link = link or re.search(r'Link\s*: (\S+)', cap).group(1)
        dates.append(re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1))
        for x in nums.split(','):
            n += 1; dst = os.path.join(out, f'{n:02d}'); url = f'/proyek/{slug}/{n:02d}'
            if x == 'v':
                src = files(dirs[code], '.mp4')[0]; jobs.append((video, src, dst, 480, 12, 32))
                media.append({'type': 'video', 'src': url + '.mp4', 'thumb': url + '.webp', 'audio': has_audio(src)})
            else:
                jobs.append((photo, files(dirs[code], '.jpg')[int(x) - 1], dst))
                media.append({'type': 'image', 'src': url + '.webp', 'thumb': url + '-thumb.webp'})
    proyek[slug] = {'date': max(dates), 'link': link, 'media': media}
for slug, parts in ({} if HANYA_BANDING else PROSES).items():
    out = os.path.join(PUB, 'proses', slug); os.makedirs(out); items = []
    for name, nums in parts:
        path = next(os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('sorotan_' + name)); fs = files(path, ('.jpg', '.mp4'))
        for x in nums.split(','):
            src = fs[int(x) - 1]; k = f'{len(items) + 1:02d}'; dst = os.path.join(out, k); url = f'/proses/{slug}/{k}'
            if src.endswith('.mp4'):
                jobs.append((video, src, dst, 432, 8, 32)); items.append({'type': 'video', 'src': url + '.mp4', 'poster': url + '.webp', 'audio': has_audio(src)})
            else:
                jobs.append((photo, src, dst)); items.append({'type': 'image', 'src': url + '.webp', 'poster': url + '-thumb.webp'})
    proses[slug] = items

def hapus_teks(im, r):  # tulisan putih "Before/After" ditutup dengan interpolasi vertikal per kolom
    px = im.load(); x0, y0, x1, y1 = r
    for x in range(x0, x1):
        a, b = px[x, y0], px[x, y1]
        for y in range(y0, y1 + 1):
            t = (y - y0) / (y1 - y0); px[x, y] = tuple(round(a[c] * (1 - t) + b[c] * t) for c in range(3))
os.makedirs(os.path.join(PUB, 'banding'))
for i, (slug, code, n, a, b, teks) in enumerate(BANDING):
    im = Image.open(files(dirs[code], '.jpg')[n - 1]).convert('RGB'); W, H = im.size
    for r in teks or (): q = box(i, *r); hapus_teks(im, (int(q[0] * W), int(q[1] * H), int(q[2] * W), int(q[3] * H)))
    for k, q in (('a', a), ('b', b)):
        potong = im.crop((int(q[0] * W), int(q[1] * H), int(q[2] * W), int(q[3] * H)))
        if k == 'b' and slug in BERSIH:
            c, m, r = BERSIH[slug]; potong = Image.open(files(dirs[c], '.jpg')[m - 1]).convert('RGB').crop(r)
        ImageOps.fit(potong, {'wardrobe': (900, 900), 'backdrop': (900, 600)}.get(slug, (900, 675))).save(os.path.join(PUB, 'banding', f'{slug}-{k}.webp'), quality=76, method=6)

if HANYA_BANDING: sys.exit(print('banding selesai'))
with ThreadPoolExecutor(max_workers=4) as ex:
    list(ex.map(lambda j: j[0](*j[1:]), jobs))
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(
    '// DIBUAT OTOMATIS oleh scripts/amartha-assets/build.py dari aset Instagram @amartha_interior. Jangan diedit manual.\n\n'
    'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
    'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
    f'export const proyekMedia: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(proyek, indent=2)};\n\n'
    f'export const prosesMedia: Record<string, HighlightItem[]> = {json.dumps(proses, indent=2)};\n')
print(len(proyek), 'proyek,', sum(len(p['media']) for p in proyek.values()), 'media;', {k: len(v) for k, v in proses.items()})
