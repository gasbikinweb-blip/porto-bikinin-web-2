// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/banyu';
import { HeroSlider, type Slide } from './HeroSlider';

// Foto banner dipilih manual: yang paling terang & paling menjual per kategori
const pick: Record<string, { slug: string; img: string }> = {
  makan: { slug: 'set-meja-makan-6-kursi', img: '/produk/De1_T04kz7F/01' },
  kursi: { slug: 'kursi-santai-jati', img: '/produk/CF3sPSls6o4/01' },
  tamu: { slug: 'chaise-lounge-jati', img: '/produk/DezZhvekw_X/01' },
  tidur: { slug: 'dipan-jati', img: '/produk/DevtBb_kVC5/03' },
  simpan: { slug: 'lemari-lengkung-rotan', img: '/produk/DeuDKE9k9l-/02' },
  lainnya: { slug: 'kursi-berjemur-jati', img: '/produk/DffSnBcE-cN/01' },
};

const copy: Record<string, { title: [string, string]; text: string }> = {
  makan: { title: ['Meja makan jati untuk', 'momen berkumpul keluarga.'], text: 'Set meja makan kayu jati model modern minimalis, persegi panjang maupun bundar, dengan kursi berjok.' },
  kursi: { title: ['Kursi jati yang nyaman,', 'kuat, dan tetap cantik.'], text: 'Kursi santai, kursi bar, sampai kursi teras dari kayu jati, untuk rumah maupun cafe.' },
  tamu: { title: ['Sofa, daybed & resban', 'untuk bersantai.'], text: 'Chaise lounge, sofa rotan, resban ukir, dan daybed jati dengan lekukan artistik dan bantalan empuk.' },
  tidur: { title: ['Dipan jati kokoh untuk', 'istirahat yang tenang.'], text: 'Tempat tidur jati minimalis, dengan laci bawah atau headboard rotan, ukuran sesuai kebutuhan.' },
  simpan: { title: ['Lemari & partisi jati', 'yang rapi dan menawan.'], text: 'Lemari pintu lengkung rotan, lemari klasik, partisi penyekat ruangan, dan bufet dari kayu jati.' },
  lainnya: { title: ['Furniture outdoor untuk', 'villa dan hotel.'], text: 'Kursi berjemur, set kursi teras, meja tamu, dan bench jati untuk taman dan kolam renang.' },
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
