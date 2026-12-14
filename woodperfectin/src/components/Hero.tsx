// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/wood';
import { HeroSlider, type Slide } from './HeroSlider';
import { PauseOffscreen } from './PauseOffscreen';

// Foto banner dipilih manual: yang paling terang & paling menjual per kategori
const pick: Record<string, { slug: string; img: string }> = {
  keluarga: { slug: 'ruang-keluarga-modern', img: '/produk/DGc6arJSxEm/01' },
  dapur: { slug: 'kitchen-set-putih-klasik', img: '/produk/C2iI0Fevy2W/01' },
  kamar: { slug: 'kamar-tidur-klasik', img: '/produk/C2kRgKvPgWi/01' },
  lemari: { slug: 'wardrobe-walk-in', img: '/produk/C4vFtkEvDvP/01' },
  makan: { slug: 'ruang-makan-elegan', img: '/produk/C43s8K0y9tj/01' },
  komersial: { slug: 'interior-kafe', img: '/produk/DF_ANxfTOUm/01' },
};

const copy: Record<string, { title: [string, string]; text: string }> = {
  keluarga: { title: ['Ubah ruang biasa', 'jadi luar biasa.'], text: 'Build interior & furniture residensial: dari konsep hingga kenyataan, dikerjakan dan dipasang oleh tim Woodperfectin.' },
  dapur: { title: ['Kitchen set yang rapi,', 'bersih, dan berkelas.'], text: 'Kabinet atas-bawah, island, dan lemari pantry custom mengikuti ukuran dapur Anda, finishing duco yang halus.' },
  kamar: { title: ['Kamar tidur hangat', 'untuk pulang & beristirahat.'], text: 'Headboard berjok, panel dinding, drop ceiling, dan meja rias, dari gaya klasik mewah sampai modern minimalis.' },
  lemari: { title: ['Wardrobe custom,', 'rapi sampai ke detail.'], text: 'Pembagian rak, laci, hingga tinggi gantungan disesuaikan dengan kebutuhan Anda. Walk-in closet juga bisa.' },
  makan: { title: ['Ruang makan untuk', 'momen kebersamaan.'], text: 'Meja makan, kursi berjok, panel dinding, dan lampu gantung yang hangat dan elegan.' },
  komersial: { title: ['Interior kafe yang', 'bikin betah.'], text: 'Meja bar, area duduk, dan pencahayaan yang elegan dan nyaman untuk ruang usaha Anda.' },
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

const covers = products.filter((p) => p.category !== 'furniture').slice(0, 24).map((p) => ({ slug: p.slug, img: p.media.find((m) => m.type === 'image') })).filter((c) => c.img);

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f1efe8]">
      <HeroSlider slides={slides} eyebrow={site.tagline} />
      {/* Pita foto produk */}
      <PauseOffscreen className="marquee-pause overflow-hidden border-t border-[#f1efe8]/10 py-4">
        <div className="marquee-x flex w-max gap-3">
          {[...covers, ...covers].map((c, i) => (
            <span key={c.slug + i} className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-xl sm:w-32 2xl:w-40">
              <Image src={c.img!.thumb} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </PauseOffscreen>
    </section>
  );
}
