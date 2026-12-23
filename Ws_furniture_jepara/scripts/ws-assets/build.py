# Olah aset Instagram @wsfurniture_jepara ("assets Ws_furniture_jepara", tidak di-commit) menjadi file web:
#   koleksi : foto -> public/koleksi/<slug>/NN.webp (1080, q70) + NN-thumb.webp (480, q66); video -> NN.mp4 (480px, maks 12 dtk; suara ikut bila aslinya bersuara)
#   proses : public/proses/<slug>/NN.(webp|mp4), banding: public/banding/<slug>-(a|b).webp
# Nomor foto = nama file di folder postingan. Foto pertama tiap model = sampul.
# Lalu menulis src/data/media.generated.ts. Jalankan: npm run assets (semua diolah ulang),
# atau python scripts/ws-assets/build.py --baru (hanya yang belum ada; dipakai saat menambah model)
import json, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets Ws_furniture_jepara', 'wsfurniture_jepara')
PUB = os.path.join(ROOT, 'public')

# <slug>: daftar "<kode post>:<nomor foto,...>"; v = video pertama post itu
KOLEKSI = {
    'dipan-laci': 'DhIP73-EcaY:1,3,4,v',
    'meja-tv-kisi': 'DVVUgzZkaiP:2,1,3,4',
    'meja-makan-220-hiro': 'DcqgPlJIPEZ:2,1,4,5,6,v',
    'lounger-bantal': 'DYIsJ9AEwQs:2,1,3,4,5',
    'meja-tv-hitam-emas': 'DZ2NGWqiSk-:1,3,2 DZ2LIJ5pBW1:v',
    'lemari-rotan-laci': 'DXB532VkcNx:2,1,3',
    'kursi-santai-jati': 'DYNGFkYiR4x:2,1,3,4',
    'meja-makan-rotan': 'DXEiIXAkaTn:1,3,6,2,8',
    'bufet-lengkung': 'DX1eOwukUzM:1,2,3',
    'dipan-rotan': 'DXy2ABbkQaQ:2,1,4,5,v',
    'meja-marmer-kisi': 'DXR6FR0iRDD:1,2,3,4',
    'lounger-pantai': 'DXMem7nkXI7:1,2,3,4,5 DXO2KZVEn86:v',
    'nakas-lampu': 'Dcqh39DgL62:v',
    'meja-bundar-kolom': 'DbRsu1Fj2z-:1,2,3',
    'lemari-ramping-rotan': 'DXrMaI7EVrK:1,2',
    'kursi-bar-anyaman': 'DaiKFaPiWVb:1,2,4,v',
    'meja-kopi-angkat': 'DZuzKrqibpa:3,1,v',
    'dipan-tiang': 'DbV0OaJiclW:2,1,3,4,5',
    'meja-tv-6-laci': 'DdNV6elvJhf:v',
    'sofa-240': 'DX9Z94Tkc3T:2,1,3',
    'meja-makan-klasik': 'DeJtwmMiehu:4,5,2,1,v',
    'meja-rias': 'DYDtrXpj3fb:1,2,3',
    'kursi-santai-anyaman': 'DXW6QAliRnk:1,2,3',
    'lemari-sepatu': 'DemEjtBCcKd:2,1,3',
    'meja-bundar-kisi': 'DXJnkOOEY45:1,3,4,v',
    'dipan-lampu': 'DcEJNoKCe1E:3,1,4,5,v',
    'lemari-pintu-3': 'DW6RH53EQL6:1,2,3,4',
    'meja-tv-gantung': 'Dfw55QLgyZ3:v',
    'kursi-tamu-rotan': 'DfMvw-tpsQC:v',
    'meja-makan-hitam': 'Df4dX0YIF6p:1,2,3',
    'rak-laci': 'DafaGwBiU-r:1,3,2,4,5',
    'dipan-melayang': 'DXjgJONEbzO:2,1,3,4',
    'kursi-bar-tali': 'DZ2N9NrCTcq:2,1,3',
    'lemari-rotan-2-pintu': 'DWtd1OZCZbW:1,4,3,2,5,6',
    'meja-kerja-190': 'DZn92r6Ezvz:1,2,3',
    'meja-tv-7-laci': 'Dbh7VqTRweB:v',
    'set-meja-bundar': 'DXmtdTSD3zT:1,2,3,v',
    'kursi-modular': 'Dd7m0iED5h0:1,2,4,5,v',
    'dipan-lengkung': 'DXUPjviiWIG:3,1,2',
    'kabinet-235': 'DgkJXYikfjQ:1,2,3,4',
    'meja-makan-150': 'Da-Y1mVCV5y:1,3,4,v',
    'dipan-180': 'DatdHbAE09P:2,1,v',
    'kursi-vero': 'DYe7yMUCfIj:3,1,2,4',
    'sofa-tamu-rotan': 'DWtc6ftCdOi:1',
    'kabinet-simpan-hpl': 'DYHZo29xcLV:v',
    'meja-konter-kafe': 'Db0kp-_iVwE:2,1,4,v',
    'meja-makan-bangku': 'Dau-9BdiXpF:1,3,v',
    'dipan-rendah': 'DaaZFOAiV7W:2,1,4,5,6,v',
    'bufet-150': 'DaFzrRHCUV5:2,1,v',
    'meja-hitam-75': 'DYaDdx3CZSs:1,2,4,5,v',
    'meja-kopi-bundar': 'DgZ7DqqoOIQ:1,2',
    'meja-tv-180': 'DemGdSUJW0A:v',
    'meja-marmer-oval': 'DXRYCafEbWR:1,2',
    'kabinet-100': 'DZUzohkCeoi:3,1,2,v',
    'dipan-platform': 'DX75soSDxjX:2,1,3',
    'meja-makan-oval': 'DYTqON4ERbX:1,2,3',
    'meja-makan-220-tebal': 'DgH4uh0ID_g:1,2,3,4',
    'rak-pajang': 'DeJsys3CYlD:1,2,3,4',
    'meja-tv-biru': 'DafcgDQJnPK:v',
    'meja-bundar-120': 'DYzrmhYCVtW:1,3,4,5,v',
    'dipan-lino': 'DdNSy3ZjxW9:2,1,3',
    'kabinet-200': 'DcMxPbbk-hG:1,3,v',
    'meja-kerja-hitam': 'DfroGz9n2QQ:3,1,2',
    'meja-makan-hiroshima': 'DZ4wd5biSee:1,2,3,4',
    'dipan-kokoh': 'DY7CfA5CTkv:3,1,4,v',
    'meja-tv-putih-hitam': 'Da17C0mRtWn:v',
    'meja-makan-240': 'Dbo0EyUD_1V:1,2,4,v',
    'kabinet-180': 'DYaBnuDifpv:1,2',
    'dipan-lebar': 'Dg9Rj03Eesa:1,3,4,5,v',
    'meja-persegi-200': 'DZCwVnsiSKZ:1,2,3',
    'dipan-garis': 'DYhgzkaiWEH:1,3,v',
    'meja-makan-set-6': 'DbRro2kj8G0:1,v',
    'dipan-minimalis': 'DhQLm3bnxmw:1,3,v',
    'lemari-simpan-hpl': 'DZhf6WjpbU9:v',
    'lounger-lengkung': 'DcgKKfyoK4V:2,1,3',
    'sofa-set-meja': 'DWv97MbkVo5:1',
    'meja-marmer-kerucut': 'MEJA_MARMER:1,2,3,4',
    'dipan-sandaran-rak': 'DXwkCH5R8DW:v',
    'kabinet-170': 'DX9X85jx9jQ:v',
    'lounger-roda': 'DcUodwKD-0P:2,1',
    'set-meja-kisi-2-kursi': 'SET_KURSI_TERAS:1',
    'sofabed-lengkung': 'DW1JruFETLu:1',
    'lemari-sepatu-100': 'DYdUYqBzj7V:v',
    'meja-makan-180': 'DbDj_WvpacQ:v',
    'kursi-bar-rotan': 'KURSI_BAR:3,2',
    'kursi-tunggal-busa': 'DdynBNAJCgx:1',
    'meja-kopi-kisi': 'De_1t3-J4LC:v',
    'lounger-anyaman': 'DcYPNrdIAbo:1,2',
    'kabinet-tv-150': 'DXbvYpJkRhk:v',
    'set-bundar-rotan': 'DYoOzmhxTt4:v',
    'sofa-tamu-set': 'DYFRMVKJAUl:v',
    'kursi-copenhagen': 'DaAd2IxJMTi:v',
    'meja-bundar-80': 'DW1LHFhkSbS:v',
    'bangku-rotan': 'DcgJUqvgkBE:v',
    'set-teras-anyaman': 'DXB-EssEfk4:v',
    'meja-kerja-kursi-rotan': 'DXUaokwiZJo:v',
    'kursi-makan-putih': 'DYZp68pJ3Bv:v',
    'set-teras-bundar': 'DdJe95SJybe:v',
    'kursi-makan-cokelat': 'DdoVkt-JIi5:v',
    'sofa-sudut-ukir': 'KURSI_SOFA:v3',
}
# Sorotan Instagram ditulis dengan namanya (spasi jadi "_")
PROSES = {
    'bahan': 'BAHAN_BAKU:v2 BAHAN_BAKU:v3 BAHAN_BAKU:v4',
    'pengerjaan': 'DfR1tzDA94L:v KURSI_CAFE:v3 MEJA_TV_PLYWOOD:v2 KURSI_SOFA:v2 TESTIMONI:v10',
    'pengiriman': 'Shipping:v3 Shipping:2 Shipping:1 Df7GnbJgnxN:v TESTIMONI:v4',
}
# slug: (kode, nomor, titik tengah potongan) untuk a dan b
BANDING = {
    'dipan-tiang': (('DbV0OaJiclW', 1, (.5, .7)), ('DbV0OaJiclW', 2, (.5, .7))),
    'lemari-pintu-3': (('DW6RH53EQL6', 1, (.5, .6)), ('DW6RH53EQL6', 2, (.5, .6))),
    'lemari-sepatu': (('DemEjtBCcKd', 1, (.5, .8)), ('DemEjtBCcKd', 2, (.5, .8))),
    'dipan-180': (('DatdHbAE09P', 1, (.5, .8)), ('DatdHbAE09P', 2, (.5, .8))),
    'meja-kopi-angkat': (('DZuzKrqibpa', 1, (.5, .7)), ('DZuzKrqibpa', 3, (.5, .7))),
}

def ff(*a): subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-threads', '2', *a], check=False)
def probe(src, *a): return subprocess.run(['ffprobe', '-v', 'error', *a, '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip()
def potong(src):
    dur = float(probe(src, '-show_entries', 'format=duration') or 0)
    return dur, max(0, min(dur - 12, 5))  # lewati pembuka supaya hasil jadinya terlihat
def bersuara(src):  # ada jalur suara dan bukan senyap di bagian yang dipakai
    _, ss = potong(src)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-ss', str(ss), '-t', '12', '-i', src, '-vn', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf8', errors='ignore').stderr
    m = re.search(r'max_volume: (-?[\d.]+)', r)
    return bool(m and float(m.group(1)) > -60)
def opsi_suara(src):
    dur, ss = potong(src); p = min(dur - ss, 12)
    return ['-af', f'afade=t=in:d=0.2,afade=t=out:st={max(0, p - .6):.2f}:d=0.6', '-c:a', 'aac', '-b:a', '80k', '-ar', '44100'] if bersuara(src) else ['-an']
def video(src, dst):
    dur, ss = potong(src); ss = str(ss)
    vf = "scale='min(480,iw)':-2"
    ff('-ss', ss, '-i', src, '-t', '12', *opsi_suara(src), '-vf', vf, '-c:v', 'libx264', '-crf', '32', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst + '.mp4')
    for t in (max(0, min(dur, 12) * .7), 0):
        ff('-ss', str(t), '-i', dst + '.mp4', '-frames:v', '1', dst + '.png')
        if os.path.exists(dst + '.png'): break
    Image.open(dst + '.png').convert('RGB').save(dst + '.webp', quality=66, method=6); os.remove(dst + '.png')
def buka(src): return ImageOps.exif_transpose(Image.open(src)).convert('RGB')
def photo(src, dst):
    im = buka(src); big = im.copy(); big.thumbnail((1080, 1440)); big.save(dst + '.webp', quality=70, method=6)
    im.thumbnail((480, 640)); im.save(dst + '-thumb.webp', quality=66, method=6)

BARU = '--baru' in sys.argv
for d in () if BARU else ('koleksi', 'proses', 'banding'): shutil.rmtree(os.path.join(PUB, d), ignore_errors=True)
dirs = {d[11:]: os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('20')}
dirs |= {re.sub(r'\W.*', '', d[8:].rsplit('_', 1)[0].replace(' ', '_')): os.path.join(SRC, d) for d in os.listdir(SRC) if d.startswith('sorotan_')}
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
                items.append({'type': 'video', 'src': url + '.mp4', poster: url + '.webp', **({'audio': True} if bersuara(src) else {})})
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
        if BARU and os.path.exists(os.path.join(PUB, 'banding', f'{slug}-{k}.webp')): continue
        ImageOps.fit(buka(file(code, n, '.jpg')), (960, 960), Image.LANCZOS, centering=c).save(os.path.join(PUB, 'banding', f'{slug}-{k}.webp'), quality=74, method=6)
if BARU: jobs = [j for j in jobs if not os.path.exists(j[2] + '.webp')]
with ThreadPoolExecutor(max_workers=4) as ex: list(ex.map(lambda j: j[0](*j[1:]), jobs))
open(os.path.join(ROOT, 'src', 'data', 'media.generated.ts'), 'w', encoding='utf8').write(
    '// DIBUAT OTOMATIS oleh scripts/ws-assets/build.py dari aset Instagram @wsfurniture_jepara. Jangan diedit manual.\n\n'
    'export type Media = { type: "image" | "video"; src: string; thumb: string; audio?: boolean };\n'
    'export type HighlightItem = { type: "image" | "video"; src: string; poster: string; audio?: boolean };\n\n'
    f'export const koleksiMedia: Record<string, {{ date: string; link: string; media: Media[] }}> = {json.dumps(koleksi, indent=2)};\n\n'
    f'export const prosesMedia: Record<string, HighlightItem[]> = {json.dumps(proses, indent=2)};\n')
print(len(koleksi), 'koleksi,', sum(len(p['media']) for p in koleksi.values()), 'media;', {k: len(v) for k, v in proses.items()})
