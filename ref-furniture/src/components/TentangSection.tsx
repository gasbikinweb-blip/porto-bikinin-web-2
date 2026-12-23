// Tentang kami. Isi dari caption Instagram @ref.interiorjogja; angka dihitung dari isi website.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faCube, faRulerCombined, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';
import { ArrowIcon } from './icons';
import { Logo } from './Logo';
import { jumlahFoto, products, site } from '@/data/ref';

const photos = [
  { src: '/foto/dapur-japandi-ruang-makan-1.webp', alt: 'Dapur japandi dengan ruang makan' },
  { src: '/workshop/papan.webp', alt: 'Papan nama Workshop REF Interior' },
  { src: '/foto/meja-rias-cangkrep-2-kecil.webp', alt: 'Meja rias berlampu di Cangkrep, Purworejo' },
];

const reasons = [
  { icon: faRulerCombined, title: 'Sesuai ukuran', text: 'Dibuat mengikuti ruang Anda, termasuk sudut dan bawah tangga.' },
  { icon: faCube, title: 'Desain 3D gratis', text: 'Lihat gambarnya dulu sebelum mulai produksi.' },
  { icon: faComments, title: 'Konsultasi & survei gratis', text: 'Bebas tanya lewat WhatsApp, kami bisa datang ke lokasi.' },
  { icon: faScrewdriverWrench, title: 'Finishing rapi', text: 'Bukan hanya bahannya, hasil akhirnya juga diperhatikan.' },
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
            <Logo full className="w-20 shrink-0" />
            <span className="min-w-0 leading-snug">
              <span className="block font-display text-lg">Barat bandara YIA</span>
              <span className="block text-sm text-[#f3ebe0]/70">Bagelen, Purworejo</span>
            </span>
          </div>
        </div>

        {/* Teks */}
        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4">
            Furniture dan interior custom untuk <em className="text-accent-text">rumah & tempat usaha</em>
          </h2>
          <div className="mt-6 space-y-4 text-[1.08rem] leading-relaxed text-muted">
            <p>
              REF Furniture, atau REF Interior, merancang dan membuat kitchen set, lemari, kamar set, backdrop TV, partisi, pintu HPL, sampai
              interior toko dan kantor. Workshop kami ada di Bagelen, Purworejo.
            </p>
            <p>
              Kami melayani Jogja, Purworejo, dan sekitarnya. Di website ini ada {jumlahFoto} foto dari {products.length} proyek yang bisa jadi
              referensi, dan semuanya bisa disesuaikan dengan ruang Anda.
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
              Lihat proses produksi <ArrowIcon className="ml-2 size-4" />
            </a>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center rounded-full border border-line px-6 text-base font-semibold transition hover:border-foreground">
              Buka di Maps<span className="sr-only"> (Google Maps, tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
