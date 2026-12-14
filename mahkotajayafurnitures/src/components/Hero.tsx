// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/mahkota';
import { HeroSlider, type Slide } from './HeroSlider';
import { PauseOffscreen } from './PauseOffscreen';

// Foto banner dipilih manual: yang paling terang & paling menjual per kategori
const pick: Record<string, { slug: string; img: string }> = {
  makan: { slug: 'meja-makan-stainless-marmer', img: '/produk/Dew3WZ_H4K3/01' },
  konsol: { slug: 'meja-konsol', img: '/produk/De0zIjTH_TX/01' },
  kursi: { slug: 'kursi-cantilever', img: '/produk/DfAOqBunxkw/01' },
  sofa: { slug: 'sofa-ruang-tamu', img: '/produk/DfZg6DDH4Tw/01' },
  kamar: { slug: 'set-kamar', img: '/produk/De55Fg2HwcS/01' },
  bufet: { slug: 'meja-tv-stainless', img: '/produk/DfbO8WbhVdY/01' },
};

const copy: Record<string, { title: [string, string]; text: string }> = {
  makan: { title: ['Meja makan mewah', 'untuk keluarga tercinta.'], text: 'Stainless steel gold & silver dengan top marmer import. Ukuran, warna, dan kain kursi by request, langsung dari Jepara.' },
  konsol: { title: ['Meja konsol berkilau', 'yang jadi pusat perhatian.'], text: 'Kaki stainless gold berbentuk artistik dengan top marmer, untuk foyer, ruang tamu, atau lobi.' },
  kursi: { title: ['Kursi stainless', 'yang lagi hits.'], text: 'Model cantilever, kaki tabung, hingga kursi bar, dengan dudukan jok, kulit sintetis, atau rotan.' },
  sofa: { title: ['Sofa idaman untuk', 'ruang tamu yang hangat.'], text: 'Sofa minimalis, modular, dan sofa L dengan kain serta warna pilihan Anda.' },
  kamar: { title: ['Set kamar yang', 'nyaman dan berkelas.'], text: 'Tempat tidur dengan headboard berjok tinggi, nakas, dan bangku ujung ranjang, ukuran custom.' },
  bufet: { title: ['Bufet & meja TV', 'dengan aksen emas.'], text: 'Bufet lengkung modern dan meja TV panjang dengan aksen stainless gold dan top marmer.' },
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
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f6f0e4]">
      <HeroSlider slides={slides} eyebrow="Furniture custom Jepara" />
      {/* Pita foto produk */}
      <PauseOffscreen className="marquee-pause overflow-hidden border-t border-[#f6f0e4]/10 py-4">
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
