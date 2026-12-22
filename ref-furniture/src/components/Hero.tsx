// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/ref';
import { HeroSlider, type Slide } from './HeroSlider';

// Foto banner dipilih manual per kategori (public/hero, lebih besar dari foto katalog)
const pilihan: Pick<Slide, 'id' | 'slug' | 'title' | 'text'>[] = [
  { id: 'dapur', slug: 'dapur-japandi-cangkrep', title: ['Kitchen set yang pas', 'sampai ke sudutnya.'], text: 'Dapur segaris, sudut, atau dengan mini bar. Ukuran, warna, dan isi laci mengikuti kebutuhan Anda.' },
  { id: 'lemari', slug: 'lemari-wonosari', title: ['Lemari rapi di luar,', 'lega di dalam.'], text: 'Lemari setinggi plafon, pintu geser, sampai rak bawah tangga, dibuat sesuai ukuran ruang Anda.' },
  { id: 'kamar', slug: 'kamar-utama-palagan', title: ['Kamar tidur yang', 'bikin betah istirahat.'], text: 'Panel dinding, dipan, lemari, dan meja rias dalam satu desain yang menyatu.' },
  { id: 'keluarga', slug: 'backdrop-lemari-kaca', title: ['Backdrop TV untuk', 'kumpul keluarga.'], text: 'Panel marmer, kisi kayu, rak pajangan, dan lampu hangat untuk ruang keluarga.' },
  { id: 'usaha', slug: 'barbershop-kulon-progo', title: ['Tempat usaha yang', 'mudah diingat.'], text: 'Kedai, butik, barbershop, dan toko, dari gambar desain sampai terpasang.' },
];

const slides: Slide[] = pilihan.map((x) => {
  const p = products.find((q) => q.slug === x.slug)!;
  return { ...x, label: categories.find((c) => c.id === x.id)!.label, name: p.name, src: `/hero/${x.id}.webp`, thumb: p.media[0]!.thumb };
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
