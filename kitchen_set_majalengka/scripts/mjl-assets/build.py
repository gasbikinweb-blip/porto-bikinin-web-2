# Olah aset Instagram @kitchen_set_majalengka ("assets kitchen_set_majalengka", tidak di-commit) menjadi file web:
#   proyek : foto -> public/proyek/<slug>/NN.webp (1080, q70) + NN-thumb.webp (480, q66); video -> NN.mp4 (480px, maks 12 dtk)
#   proses : public/proses/<slug>/NN.(webp|mp4), banding: public/banding/<slug>-(a|b).webp
# Postingan inspirasi/repost (bukan pesanan sendiri) sengaja tidak dipakai. Foto pertama tiap proyek = sampul.
# Lalu menulis src/data/media.generated.ts. Jalankan: npm run assets
import json, os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets kitchen_set_majalengka', 'kitchen_set_majalengka')
PUB = os.path.join(ROOT, 'public')

# <slug>: daftar "<kode post>:<nomor foto,...>"; v = video pertama post itu
PROYEK = {
    'dapur-frameless': 'DCOtvyOTdaz:3,1,4,8,10 DCN_YrvgQpZ:v',
    'dapur-graphite': 'DgMHIgAkzVf:8,6,9,12,10,7 DgJzh4CzhNZ:v',
    'mini-bar-marmer': 'DPgqEowEUK0:1,2,3,4 DPaW1hZDhaT:v',
    'kamar-set-abu': 'DgHZ_-VkXy0:1,2,3,4,7 Df3tt9URad4:v',
    'backdrop-marmer-kayu': 'DfrgKBUn6kF:3,1,2,7 DfrP0c7AqIT:v',
    'american-classic': 'DWgtcIik7BS:1,6,3,5 DWgqYcSkQ_e:v',
    'dapur-bawah-tangga': 'DfqwGKDHzSF:1,3,7,6 DfqcZIUgESZ:v',
    'wardrobe-classic': 'Db7doc3kfpM:2,1,3,4 DbKgdnPRYjo:v',
    'dapur-dark-grey': 'DOTeMbik7f3:3,2,4,5 DOLnCONkyPE:v',
    'ruang-keluarga-marmer-hitam': 'DgPgk6Jk5az:2,1,3 DgOe-rJTfOu:v',
    'classic-putih-hitam': 'DSRcL58ESKq:4,1,5,2,3 DSICuUXEhEN:v',
    'lemari-pink': 'DQl1H-AE6Xh:3,1,4,7 DQItS6qDiLc:v',
    'dapur-kabinet-lengkung': 'DVsme8xEbEy:3,5,4',
    'partisi-mushola': 'Dfwna1_H7P6:5,6,4 DfwCElYgly_:v',
    'dapur-japandi': 'DBsYRsgT3l0:6,4,1,2,5 DBk2W3_gXEU:v',
    'dapur-abu-kayu': 'DONoLS_kYja:3,1,6,5 DNzXDrTZqcm:v',
    'kamar-3x3': 'DgM9dCEk3f8:3,1,5 DgMuqKLTuB_:v',
    'backdrop-kisi-walnut': 'DBk1XiXTk5l:3,1,4 DBkhjkUtq79:v',
    'dapur-krem-hitam': 'Dfg4LsBHeBX:1,2,4,5 DfUf3HzzxHv:v',
    'dapur-aluminium-l': 'DNuqkv0YjUk:5,3,4,1 DMzvkXwvegx:v',
    'dapur-marmer-abu': 'DcfPaxZkYWK:1,2,3,4 Db7fujGxkgZ:v',
    'lemari-geser-cermin': 'Dfl5zaVn_vE:6,3,7 DflXN75AKVr:v',
    'backdrop-kisi-oak': 'DBk15zBTJMk:2,1,3 C_xvhpEpUck:v',
    'dapur-maroon': 'DgBrumUkyJO:3,2,4,1 Df9jdNrA6aK:v',
    'dapur-aluminium-putih': 'DFsC4VUzqIK:4,1,3,7,8 DFHnKwHTu8B:v',
    'kamar-putih-marmer': 'DYvtxqfk62Y:3,1,2,4',
    'dapur-mini-bar-kuning': 'DgITnNcE6th:3,2,1,4',
    'dapur-lorong-putih': 'DgEQoK8E3oj:2,1,3,4 Dfzl3z2A_2p:v',
    'backdrop-rak-tinggi': 'Da5piyIk2rs:2,1,3 DaE_uDsxwfH:v',
    'dapur-kayu-jendela': 'DRGqcqvEVcJ:2,1,3,5 DQdkXSDjE42:v',
    'dapur-laundry': 'DYtvgxzkUSl:1,2,4,5 DYY4hc3xpm3:v',
    'wardrobe-kaca': 'DEg1V0hJGgE:1,3,2,4 DEg0oLGpm4Z:v',
    'dapur-classic-mini-bar': 'DCLSdTYTPzJ:2,4,5,7,8 DBu9-u3AJfk:v',
    'backdrop-krem': 'DDOvfo5zY2H:2,5,10,14 DDOakkXN-tv:v',
    'dapur-abu-glossy': 'DfYz2EpnY6p:1,2',
    'dapur-putih-oranye': 'DOm6mRwk3fz:2,3,1 DOi79u5kzl-:v',
    'wardrobe-meja-rias': 'DfoVysgnwGZ:1,3,4',
    'dapur-putih-lis-lampu': 'DOpwNcOEXZ_:3,1,4,5',
    'backdrop-oak-marmer': 'DVF028HE3_1:2,3,4',
    'dapur-mungil': 'DUm086uk7kV:1,3,2',
    'dapur-kayu-minimalis': 'DUqPZ01k899:2,1,3',
    'dapur-hijau': 'DVDK5NIE5MK:3,2',
    'lemari-krem-rias': 'DQL_0rnE8g5:2,3,1',
    'dapur-dark-cabinet': 'DHFz7lsRxi3:5,1,2,3',
    'backdrop-ruang-tinggi': 'DU2JUL2ijhH:2,1',
    'dapur-grey-cabinet': 'DEehKNLTwEU:1,2 DEeg0YAz_qb:v',
    'lemari-karangampel': 'DVKwKsKE0Oz:2,3',
    'mini-bar-kisi': 'DU7g26rE36A:2,1',
    'dapur-backsplash-motif': 'DNurx0r4kjq:4,1,3 DM9HLCvP3dl:v',
    'desain-dapur-classic': 'DVsxFQ6ERRf:1,2,3',
    'desain-dapur-hitam-emas': 'DQ8YHkRk1v-:3,1,2,4',
    'desain-kamar-anak': 'DU8Opljk7DW:2,1,3',
    'desain-rumah-classic': 'DTe8buVE7aB:2,1,5,4',
}
PROSES = {
    'workshop': 'DUhnTFgkWMD:v CqPIkaxvR9p:1 DVNjIgAk3na:1 DK2Z033TQ-b:v DVDwQmhk7sr:1 CqPIkaxvR9p:2',
    'pemasangan': 'DDbKjW7hiPb:v DVsme8xEbEy:2 DfrgKBUn6kF:4 DCx8-EytCk7:v DgPgk6Jk5az:6 DXw9QyoTg1C:v DcfPaxZkYWK:5',
    'detail': 'DftcbT1AKyq:v DCx97qyBL20:2 DKFV51CzdkK:v DCx97qyBL20:1 DUlWGqOEQ85:v',
}
# slug: (kode, nomor, titik tengah potongan) untuk a = gambar 3D / proses, b = hasil jadi
BANDING = {
    'american-classic': (('DVsxFQ6ERRf', 1, (.35, .5)), ('DWgtcIik7BS', 1, (.5, .4))),
    'classic-putih-hitam': (('DQ8YHkRk1v-', 3, (.3, .5)), ('DSRcL58ESKq', 4, (.5, .5))),
    'lemari-geser-cermin': (('Dfl5zaVn_vE', 2, (.5, .5)), ('Dfl5zaVn_vE', 3, (.5, .5))),
    'backdrop-marmer-kayu': (('DfrgKBUn6kF', 6, (.5, .6)), ('DfrgKBUn6kF', 5, (.5, .6))),
    'dapur-abu-kayu': (('DONoLS_kYja', 10, (.5, .5)), ('DONoLS_kYja', 1, (.5, .5))),
}

def ff(*a): subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-threads', '2', *a], check=False)
def probe(src, *a): return subprocess.run(['ffprobe', '-v', 'error', *a, '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
def has_audio(src): return bool(probe(src, '-select_streams', 'a', '-show_entries', 'stream=index'))
def video(src, dst):
    dur = float(probe(src, '-show_entries', 'format=duration') or 0)
    ss = str(max(0, min(dur - 12, 5)))  # lewati pembuka supaya hasil jadinya terlihat
    vf = "scale='min(480,iw)':-2"
    ff('-ss', ss, '-i', src, '-t', '12', '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-vf', vf, '-c:v', 'libx264', '-crf', '32', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst + '.mp4')
    for t in (max(0, min(dur, 12) * .7), 0):
        ff('-ss', str(t), '-i', dst + '.mp4', '-frames:v', '1', dst + '.png')
        if os.path.exists(dst + '.png'): break
    Image.open(dst + '.png').convert('RGB').save(dst + '.webp', quality=66, method=6); os.remove(dst + '.png')
def buka(src): return ImageOps.exif_transpose(Image.open(src)).convert('RGB')
def photo(src, dst):
    im = buka(src); big = im.copy(); big.thumbnail((1080, 1440)); big.save(dst + '.webp', quality=70, method=6)
    im.thumbnail((480, 640)); im.save(dst + '-thumb.webp', quality=66, method=6)

for d in ('proyek', 'proses', 'banding'): shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)
dirs = {d[11:]: os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('20')}
def files(code, ext): return [os.path.join(dirs[code], f) for f in sorted(os.listdir(dirs[code])) if f.endswith(ext)]
jobs = []
def olah(jenis, slug, spec, poster):
    out = os.path.join(PUB, jenis, slug); os.makedirs(out); items, link, dates = [], None, []
    for part in spec.split():
        code, nums = part.rsplit(':', 1)
        cap = open(os.path.join(dirs[code], 'caption.txt'), encoding='utf8').read()
        link = link or re.search(r'Link\s*: (\S+)', cap).group(1)
        dates.append(re.search(r'Tanggal: (\d{4}-\d{2}-\d{2})', cap).group(1))
        for x in nums.split(','):
            k = f'{len(items) + 1:02d}'; dst = os.path.join(out, k); url = f'/{jenis}/{slug}/{k}'
            if x == 'v':
                src = files(code, '.mp4')[0]; jobs.append((video, src, dst))
                items.append({'type': 'video', 'src': url + '.mp4', poster: url + '.webp', 'audio': has_audio(src)})
            else:
                jobs.append((photo, files(code, '.jpg')[int(x) - 1], dst))
                items.append({'type': 'image', 'src': url + '.webp', poster: url + '-thumb.webp'})
    return items, link, max(dates)
proyek = {}
for slug, spec in PROYEK.items():
    media, link, date = olah('proyek', slug, spec, 'thumb'); proyek[slug] = {'date': date, 'link': link, 'media': media}
proses = {slug: olah('proses', slug, spec, 'poster')[0] for slug, spec in PROSES.items()}
os.makedirs(os.path.join(PUB, 'banding'))
for slug, pasang in BANDING.items():
    for k, (code, n, c) in zip('ab', pasang):
        ImageOps.fit(buka(files(code, '.jpg')[n - 1]), (960, 960), Image.LANCZOS, centering=c).save(os.path.join(PUB, 'banding', f'{slug}-{k}.webp'), quality=74, method=6)
with ThreadPoolExecutor(max_workers=4) as ex: list(ex.map(lambda j: j[0](*j[1:]), jobs))
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(
    '// DIBUAT OTOMATIS oleh scripts/mjl-assets/build.py dari aset Instagram @kitchen_set_majalengka. Jangan diedit manual.\n\n'
    'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
    'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
    f'export const proyekMedia: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(proyek, indent=2)};\n\n'
    f'export const prosesMedia: Record<string, HighlightItem[]> = {json.dumps(proses, indent=2)};\n')
print(len(proyek), 'proyek,', sum(len(p['media']) for p in proyek.values()), 'media;', {k: len(v) for k, v in proses.items()})
