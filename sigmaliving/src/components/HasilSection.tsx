// Hasil kerja yang sudah jadi, bisa digeser ke samping di HP. Tiap foto membuka detailnya.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { cariProyek, proyek } from '@/data/katalog';

const pilihan = [
  'dapur-l-abu',
  'kamar-japandi',
  'wallpanel-puskesmas',
  'taman-gapura-jawa',
  'powder-room-kafe',
];

export function HasilSection() {
  const jadi = proyek.filter((p) => p.status === 'jadi').length;
  return (
    <section aria-labelledby="hasil-judul" className="bg-surface-2">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
          <h2 id="hasil-judul" className="h-section max-w-3xl">
            Ini yang sudah selesai dikerjakan
          </h2>
          <p className="leading-relaxed text-muted">
            Foto dan video dari lokasi, bukan gambar rancangan. Tekan untuk melihat semuanya.
          </p>
        </div>
        <ul className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-10 flex snap-x snap-mandatory scroll-px-[clamp(1rem,4vw,3rem)] gap-3 overflow-x-auto px-[clamp(1rem,4vw,3rem)] lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0">
          {pilihan.map((slug, i) => {
            const p = cariProyek(slug);
            return (
              <li
                key={slug}
                className={`reveal w-[min(74vw,19rem)] shrink-0 snap-start lg:w-auto lg:shrink ${i % 2 ? 'lg:mt-14' : ''}`}
              >
                <a href={`#proyek-${slug}`} className="group block">
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-surface">
                    <Image
                      src={p.media[0]!.type === 'video' ? p.media[0]!.thumb : p.media[0]!.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 19vw, 74vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 block font-display text-[clamp(1.2rem,1rem+0.5vw,1.5rem)] leading-tight group-hover:underline">
                    {p.name}
                  </span>
                  <span className="mt-1 block text-[0.95rem] text-muted">{p.place}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <Link
          href="/proyek/#hasil-jadi"
          className="mt-9 inline-flex min-h-12 items-center gap-2.5 text-lg font-semibold text-accent-text hover:underline"
        >
          Lihat {jadi} hasil jadi
          <FontAwesomeIcon icon={faArrowRight} className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
