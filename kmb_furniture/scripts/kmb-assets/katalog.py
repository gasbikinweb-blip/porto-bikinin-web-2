# Menyusun katalog 35 produk dari katalog.txt.
#   foto : public/produk/<slug>.webp (besar) dan <slug>-k.webp (kartu)     video: public/video/<slug>.mp4 + poster .webp
#   data : src/data/products.ts dan src/data/stories.ts
# Jalankan dari folder project: python scripts/kmb-assets/katalog.py [foto] [video]  (tanpa argumen: data saja)
import io, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

SRC, SINI = 'assets kmb_furniture/kmb_furn', 'scripts/kmb-assets'
CATS = [('sofa', 'Sofa', 'Lurus, selonjor, sudut, sampai cinema.'),
        ('kursi', 'Kursi & Bench', 'Teras, makan, dan bench berlaci.'),
        ('meja', 'Meja', 'Meja tamu, makan, dan kerja.'),
        ('lemari', 'Lemari & Bufet', 'Bufet TV, nakas, rak, kitchen set.'),
        ('tidur', 'Dipan', 'Lesehan, berlaci, dan tingkat.'),
        ('interior', 'Cermin & Interior', 'Meja rias, cermin, partisi, pintu.')]
q = lambda s: "'" + s.replace("'", "\\'") + "'"
jalan = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout.strip()


def buka(ref):
    ref, _, potong = ref.partition('@')
    f, _, t = ref.partition(':')
    p = f'{SRC}/{f.replace("+", " ")}'
    if p.endswith('.mp4'):
        d = float(jalan('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p))
        b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(d * float(t or .5)), '-i', p, '-frames:v', '1',
                            '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
        im = Image.open(io.BytesIO(b))
    else:
        im = ImageOps.exif_transpose(Image.open(p))
    im = im.convert('RGB')
    if potong:
        a, l, b, r = map(float, potong.split(','))
        w, h = im.size
        im = im.crop((int(l * w), int(a * h), int(r * w), int(b * h)))
    return im


def foto(job):
    ref, dst = job
    im = buka(ref)
    im.thumbnail((1200, 1300), Image.LANCZOS)
    im.save(dst + '.webp', quality=76, method=6)
    im.thumbnail((620, 760), Image.LANCZOS)
    im.save(dst + '-k.webp', quality=72, method=6)


def video(job):
    ref, slug = job
    p, d = f'{SRC}/{ref.replace("+", " ")}', f'public/video/{slug}'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-vf', "scale='min(540,iw)':-2,fps=30", '-c:v', 'libx264', '-preset', 'medium',
                    '-crf', '30', '-maxrate', '900k', '-bufsize', '1800k', '-pix_fmt', 'yuv420p', '-threads', '3', '-c:a', 'aac',
                    '-b:a', '80k', '-ac', '2', '-movflags', '+faststart', d + '.mp4'], check=True)
    im = buka(ref + ':.3')
    im.thumbnail((480, 860), Image.LANCZOS)
    im.save(d + '.webp', quality=68, method=6)


def main():
    baris, jobs, vid = [], [], []
    for l in open(f'{SINI}/katalog.txt', encoding='utf8'):
        if l.startswith('#') or not l.strip():
            continue
        cat, slug, nama, f, v, ket = [x.strip() for x in l.split('|')]
        fs = [f'public/produk/{slug}' + (f'-{i + 1}' if i else '') for i in range(len(f.split()))]
        jobs += zip(f.split(), fs)
        if v:
            vid.append((v, slug, cat, nama))
        if fs:
            baris.append((slug, nama, cat, ket, fs))
    assert len(baris) == len({b[0] for b in baris}) == len({b[1] for b in baris}) == 35, len(baris)
    if 'foto' in sys.argv:
        os.makedirs('public/produk', exist_ok=True)
        with ThreadPoolExecutor(6) as ex:
            list(ex.map(foto, jobs))
    if 'video' in sys.argv:
        os.makedirs('public/video', exist_ok=True)
        with ThreadPoolExecutor(4) as ex:
            list(ex.map(video, [v[:2] for v in vid if not os.path.exists(f'public/video/{v[1]}.mp4')]))
    # Buang foto dan video produk yang tidak lagi ada di katalog.txt
    pakai = {x + a for _, _, _, _, fs in baris for x in fs for a in ('.webp', '-k.webp')} | {f'public/video/{v[1]}{a}' for v in vid for a in ('.webp', '.mp4')}
    for d in ('public/produk', 'public/video'):
        for f in os.listdir(d):
            if f'{d}/{f}' not in pakai:
                os.remove(f'{d}/{f}')
    ukur = lambda x: str(list(Image.open(x + '.webp').size))
    rows = '\n'.join(f"  {{ slug: {q(s)}, name: {q(n)}, category: {q(c)}, text: {q(k)}, photos: [{', '.join(map(ukur, fs))}] }},"
                     for s, n, c, k, fs in baris)
    kat = '\n'.join(f'  {{ slug: {q(a)}, name: {q(b)}, text: {q(c)} }},' for a, b, c in CATS)
    open('src/data/products.ts', 'w', encoding='utf8', newline='\n').write(f"""// 35 produk KMB Furniture. Dibuat oleh scripts/kmb-assets/katalog.py; ubah isinya di katalog.txt, bukan di sini.
// Foto: /produk/<slug>.webp (besar) dan /produk/<slug>-k.webp (kartu).
export type CategorySlug = {' | '.join(q(c[0]) for c in CATS)};
export type Category = {{ slug: CategorySlug; name: string; text: string }};
export type Product = {{
  slug: string;
  name: string;
  category: CategorySlug;
  text: string;
  /** Ukuran piksel tiap foto; foto pertama = sampul */
  photos: readonly (readonly [number, number])[];
}};

export const categories: readonly Category[] = [
{kat}
];

export const products: readonly Product[] = [
{rows}
];

export const fotoProduk = (slug: string, i = 0, kecil = false) =>
  `/produk/${{slug}}${{i ? `-${{i + 1}}` : ''}}${{kecil ? '-k' : ''}}.webp`;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
""")
    suara = [bool(jalan('ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0',
                        f'{SRC}/{v[0].replace("+", " ")}')) for v in vid]
    isi = '\n'.join(f"  {{ slug: {q(s)}, category: {q(c)}, title: {q(n)}, sound: {str(b).lower()} }},"
                    for (_, s, c, n), b in zip(vid, suara))
    open('src/data/stories.ts', 'w', encoding='utf8', newline='\n').write(f"""// Video Instagram @kmb_furn: /video/<slug>.mp4, poster /video/<slug>.webp. Slug sama dengan produknya.
// Dibuat oleh scripts/kmb-assets/katalog.py.
import type {{ CategorySlug }} from './products';

export type Story = {{
  slug: string;
  category: CategorySlug | 'proses' | 'kirim' | 'toko';
  title: string;
  /** true = video punya suara */
  sound: boolean;
}};

export const stories: readonly Story[] = [
{isi}
];
""")
    print(len(baris), 'produk,', len(jobs), 'foto,', len(vid), 'video,', sum(suara), 'bersuara')


if __name__ == '__main__':
    main()
