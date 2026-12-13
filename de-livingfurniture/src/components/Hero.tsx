// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/delf';
import { HeroSlider, type Slide } from './HeroSlider';

// Foto banner dipilih manual: yang paling terang & paling menjual per kategori
const pick: Record<string, { slug: string; img: string }> = {
  makan: { slug: 'living-dining-set', img: '/produk/Df6yZOIo73o/03' },
  kursi: { slug: 'kursi-retro-rotan', img: '/produk/DTpKinliV5g/01' },
  tamu: { slug: 'lounger-rotan', img: '/produk/DXVWT7SE-VA/02' },
  tidur: { slug: 'dipan-jok', img: '/produk/DXRAKMqiUFX/02' },
  simpan: { slug: 'meja-tv-rotan', img: '/produk/DWVJD8FiTDh/01' },
};

const copy: Record<string, { title: [string, string]; text: string }> = {
  makan: { title: ['Meja makan jati untuk', 'momen berkumpul keluarga.'], text: 'Set meja makan kayu jati dengan kursi berjok, bebas pilih ukuran meja, jumlah kursi, dan warna finishing.' },
  kursi: { title: ['Kursi jati yang nyaman,', 'kuat, dan tetap cantik.'], text: 'Kursi makan, kursi cafe, hingga kursi rotan, dibuat dari jati dengan jok yang bisa Anda pilih sendiri.' },
  tamu: { title: ['Sofa & meja tamu untuk', 'menyambut setiap tamu.'], text: 'Set sofa dan meja tamu jati untuk ruang tamu rumah, lobi hotel, maupun villa, desain bisa custom.' },
  tidur: { title: ['Dipan jati kokoh untuk', 'istirahat yang tenang.'], text: 'Dipan dan perlengkapan kamar tidur dari kayu jati, ukuran dan model headboard sesuai keinginan.' },
  simpan: { title: ['Bufet & meja TV yang', 'rapi menyimpan segalanya.'], text: 'Bufet, lemari, dan meja TV jati, termasuk model rotan dan lampu LED, ukuran menyesuaikan ruangan.' },
};

const slides: Slide[] = categories
  .filter((c) => copy[c.id])
  .flatMap((c) => {
    const want = pick[c.id];
    const p = products.find((x) => x.slug === want?.slug) ?? products.find((x) => x.category === c.id && x.media.some((m) => m.type === 'image'));
    const imgs = p?.media.filter((m) => m.type === 'image') ?? [];
    const img = imgs.find((m) => want && m.src.startsWith(want.img)) ?? imgs[0];
    if (!p || !img) return [];
    return [{ id: c.id, label: c.label, slug: p.slug, name: p.name, src: img.src, thumb: img.thumb, ...copy[c.id]! }];
  });

const covers = products.slice(0, 24).map((p) => ({ slug: p.slug, img: p.media.find((m) => m.type === 'image') })).filter((c) => c.img);

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f3ebe0]">
      <HeroSlider slides={slides} eyebrow={`${site.tagline} · ${site.city}`} />
      {/* Pita foto produk */}
      <div aria-hidden="true" className="marquee-pause overflow-hidden border-t border-[#f3ebe0]/10 py-4">
        <div className="marquee-x flex w-max gap-3">
          {[...covers, ...covers].map((c, i) => (
            <span key={c.slug + i} className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-xl sm:w-32 2xl:w-40">
              <Image src={c.img!.thumb} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
