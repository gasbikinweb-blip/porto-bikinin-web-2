// Hero: banner geser per kategori. Latar foto berganti, judul & penjelasan ikut berganti,
// panel "Pilih koleksi" di bawah, kartu produk melayang & nomor slide vertikal di kanan.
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

// Slide khusus kayu jati (ditaruh ke-2): permintaan pemilik agar produk jati lebih menonjol
const jati = products.find((x) => x.slug === 'sofa-tamu-ukir-jati');
const jatiImg = jati?.media.find((m) => m.type === 'image');
if (jati && jatiImg) {
  slides.splice(1, 0, {
    id: 'jati', label: 'Kayu jati', slug: jati.slug, name: jati.name, src: jatiImg.src, thumb: jatiImg.thumb,
    title: ['Kayu jati asli Jepara,', 'ukir & natural.'],
    text: 'Sofa ukir, gebyok, lemari, ranjang kanopi, sampai meja trembesi utuh. Dikerjakan pengrajin Jepara sesuai ukuran Anda.',
  });
}

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f2efe9]">
      <HeroSlider slides={slides} eyebrow={`${site.tagline} · ${site.city}`} />
    </section>
  );
}
