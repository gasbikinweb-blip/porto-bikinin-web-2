// Tentang kami: siapa De Living Furniture, apa yang dibuat, dan kenapa memilih kami.
// Isi dari caption & sorotan Instagram @de.livingfurniture; angka dihitung dari isi website (bukan karangan).
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faHandshake, faRulerCombined, faTree } from '@fortawesome/free-solid-svg-icons';
import { products, site, sorotan, workshop } from '@/data/delf';

const story = (slug: string) => [...workshop, ...sorotan].find((s) => s.slug === slug);
const poster = (slug: string) => story(slug)?.items.find((i) => i.type === 'image')?.poster ?? story(slug)?.items[0]?.poster;
const productImg = (slug: string) => products.find((p) => p.slug === slug)?.media.find((m) => m.type === 'image')?.thumb;

const photos = [
  { src: productImg('set-kursi-selly'), alt: 'Set meja makan kursi Selly dari kayu jati' },
  { src: poster('progres'), alt: 'Progres produksi De Living Furniture' },
  { src: productImg('nakas-rotan'), alt: 'Nakas jati kombinasi rotan' },
];

const reasons = [
  { icon: faTree, title: 'Kayu jati solid', text: 'Bahan utama produk kami, dipadukan rotan alami, jok busa, atau marmer sesuai model.' },
  { icon: faRulerCombined, title: 'Bebas custom', text: 'Desain, ukuran, warna finishing, dan cover busa mengikuti keinginan Anda.' },
  { icon: faComments, title: 'Konsultasi gratis', text: 'Kirim foto atau gambar referensi, kami bantu hitung dan wujudkan.' },
  { icon: faHandshake, title: 'Transparan', text: 'Progres produksi dibagikan, dikemas rapi, lalu dikirim ke alamat Anda.' },
];

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 2xl:gap-24">
        {/* Kolase foto */}
        <div className="reveal relative order-2 pb-8 lg:order-1">
          <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-3 sm:gap-4">
            {photos[0]?.src && (
              <div className="relative row-span-2 aspect-[3/4.3] overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image src={photos[0].src} alt={photos[0].alt} fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
              </div>
            )}
            {photos.slice(1).map(
              (p) =>
                p.src && (
                  <div key={p.alt} className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-surface-2">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
                  </div>
                ),
            )}
          </div>
          {/* Kartu lokasi */}
          <div className="absolute bottom-0 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-[#f3ebe0] shadow-xl shadow-black/15 sm:left-6">
            <span aria-hidden="true" className="mark-mask block h-5 w-[4.6rem] shrink-0 text-gold" />
            <span className="min-w-0 leading-snug">
              <span className="block font-display text-lg">Jepara, Jawa Tengah</span>
              <span className="block text-sm text-[#f3ebe0]/70">Kota asal furniture jati</span>
            </span>
          </div>
        </div>

        {/* Teks */}
        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4">
            Furniture jati custom untuk <em className="text-accent-text">hunian & usaha</em> Anda
          </h2>
          <div className="mt-6 space-y-4 text-[1.08rem] leading-relaxed text-muted">
            <p>
              De Living Furniture (DLF) adalah pembuat custom furniture kayu jati dari Jepara, Jawa Tengah. Kami mengerjakan set meja makan,
              kursi makan dan kursi cafe, sofa, dipan, nakas, bufet, lemari, hingga meja TV, untuk rumah, villa, cafe, resto, dan hotel.
            </p>
            <p>
              Prinsip kami sederhana: furniture yang nyaman, aman, fleksibel, dan mudah dirawat, dengan kepuasan pelanggan sebagai prioritas utama.
              Saat ini ada {products.length} model di koleksi website, dan semuanya bisa disesuaikan dengan kebutuhan Anda.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="flex min-w-0 gap-3 rounded-2xl border border-line bg-surface p-4 min-[300px]:gap-4">
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-xl text-accent-text">
                  <FontAwesomeIcon icon={r.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.2rem] leading-tight [overflow-wrap:anywhere]">{r.title}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{r.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#produksi" className="inline-flex min-h-13 items-center rounded-full bg-ink px-6 text-base font-semibold text-[#f3ebe0] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink">
              Lihat proses produksi →
            </a>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center rounded-full border border-line px-6 text-base font-semibold transition hover:border-foreground">
              Jepara di Maps<span className="sr-only"> (Google Maps, tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
