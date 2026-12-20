// Tentang kami. Isi dari caption Instagram @kitchen_set_majalengka; tanpa angka atau klaim karangan.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot,
  faCubes,
  faDroplet,
  faRulerCombined,
  faScrewdriverWrench,
} from '@fortawesome/free-solid-svg-icons';
import { foto, prinsip, site, workshop } from '@/data/mjl';

const kerja = workshop.find((w) => w.slug === 'workshop')?.items[1]?.poster;

const photos = [
  { src: foto('dapur-kabinet-lengkung').src, alt: 'Kitchen set abu dengan rak lengkung berlampu' },
  { src: kerja, alt: 'Pengerjaan furnitur di workshop Kitchen Set Majalengka' },
  {
    src: foto('backdrop-oak-marmer').thumb,
    alt: 'Backdrop TV kisi kayu dan panel motif marmer',
  },
];

const icons = [faDroplet, faCubes, faRulerCombined, faScrewdriverWrench];

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 2xl:gap-24">
        {/* Kolase foto */}
        <div className="reveal relative order-2 pb-8 lg:order-1">
          <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-3 sm:gap-4">
            {photos[0]?.src && (
              <div className="relative row-span-2 aspect-[3/4.3] overflow-hidden rounded-lg bg-surface-2">
                <Image
                  src={photos[0].src}
                  alt={photos[0].alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 52vw"
                  className="object-cover"
                />
              </div>
            )}
            {photos.slice(1).map(
              (p) =>
                p.src && (
                  <div
                    key={p.alt}
                    className="relative aspect-square overflow-hidden rounded-lg bg-surface-2"
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 44vw"
                      className="object-cover"
                    />
                  </div>
                ),
            )}
          </div>
          {/* Kartu lokasi */}
          <div className="absolute bottom-0 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-lg bg-ink px-5 py-4 text-[#f1f2f4] shadow-xl shadow-black/15 sm:left-6">
            <FontAwesomeIcon
              icon={faLocationDot}
              aria-hidden="true"
              className="size-7 shrink-0 text-gold"
            />
            <span className="min-w-0 leading-snug">
              <span className="block font-display text-base [overflow-wrap:anywhere] min-[300px]:text-xl">
                {site.city}
              </span>
              <span className="block text-sm [overflow-wrap:anywhere] text-[#f1f2f4]/70">
                Melayani sampai Indramayu & Cirebon
              </span>
            </span>
          </div>
        </div>

        {/* Teks */}
        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4">Dari dapur mungil sampai kamar satu set</h2>
          <div className="mt-6 space-y-4 text-[1.08rem] leading-relaxed text-muted">
            <p>
              Kitchen Set Majalengka membuat kitchen set, kamar set, lemari, meja TV, dan mebel
              custom lain. Semuanya dirakit di workshop, lalu kami pasang sendiri di rumah Anda.
            </p>
            <p>
              Kitchen set kami banyak memakai PVC dan aluminium supaya tahan rayap, air, dan jamur.
              Modelnya bebas: minimalis, japandi, classic modern, sampai American Classic.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prinsip.map((r, i) => (
              <li
                key={r.title}
                className="flex min-w-0 gap-3 rounded-lg border border-line bg-surface p-4 min-[300px]:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-xl text-accent-text"
                >
                  <FontAwesomeIcon icon={icons[i]!} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.35rem] leading-tight [overflow-wrap:anywhere]">
                    {r.title}
                  </span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">
                    {r.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyek"
              className="inline-flex min-h-13 items-center rounded-full bg-ink px-6 text-base font-semibold text-[#f1f2f4] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
            >
              Lihat proyek kami
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center rounded-full border border-line px-6 text-base font-semibold transition hover:border-foreground"
            >
              Majalengka di Maps<span className="sr-only"> (Google Maps, tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
