// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// kartu produk + nomor slide + panah di kanan bawah. Lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { categories, products, site } from '@/data/doanis';
import { HeroSlider, type Slide } from './HeroSlider';

// Foto banner dipilih manual: yang paling terang & paling menjual per kategori (foto pertama produknya)
const pick: Record<string, { slug: string; img: string }> = {
  sofa: { slug: 'sofa-pisang', img: '' },
  kursi: { slug: 'lounge-chair-stainless', img: '' },
  makan: { slug: 'ruang-makan-mewah', img: '' },
  meja: { slug: 'meja-tamu-marmer-gold', img: '' },
  konsul: { slug: 'konsul-kupu-gold', img: '' },
};

const copy: Record<string, { title: [string, string]; text: string }> = {
  sofa: { title: ['Sofa custom yang pas', 'dengan ruang & gaya Anda.'], text: 'Sofa lengkung, sofa L, sampai sofa modular. Pilih ukuran, bentuk, dan kain jok sesuai selera Anda.' },
  kursi: { title: ['Kursi yang nyaman', 'dan tampil mewah.'], text: 'Kursi makan, kursi bar, dan kursi santai, dari rangka kayu sampai stainless gold dengan jok pilihan Anda.' },
  makan: { title: ['Ruang makan yang', 'elegan untuk keluarga.'], text: 'Set meja makan top marmer atau kaca dengan kaki stainless, lengkap kursi berjok sesuai jumlah yang Anda butuhkan.' },
  meja: { title: ['Meja tamu marmer', 'sebagai pusat ruangan.'], text: 'Meja tamu top marmer dengan list atau badan stainless gold, bundar, oval, sampai bentuk awan.' },
  konsul: { title: ['Konsul & credenza', 'untuk sentuhan akhir.'], text: 'Meja konsul dan credenza dengan aksen stainless gold untuk foyer, ruang tamu, atau kantor.' },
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
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f2efe9]">
      <HeroSlider slides={slides} eyebrow={`${site.tagline} · ${site.city}`} />
      {/* Pita foto produk */}
      <div aria-hidden="true" className="marquee-pause overflow-hidden border-t border-[#f2efe9]/10 py-4">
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
