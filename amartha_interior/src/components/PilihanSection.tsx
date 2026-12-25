// Enam proyek pilihan di Beranda. Klik = pop-up detail (ProyekModal).
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/amartha';

const pilihan = [
  { slug: 'djavaloka', kelas: 'sm:col-span-2 lg:col-span-2 lg:row-span-2' },
  { slug: 'l-house-wardrobe', kelas: '' },
  { slug: 'minibar-jombang', kelas: '' },
  { slug: 'malang-dapur-kayu', kelas: '' },
  { slug: 'ic-house-dapur', kelas: '' },
].map((x) => ({ ...x, p: products.find((p) => p.slug === x.slug)! }));

export function PilihanSection() {
  return (
    <section id="pilihan" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <h2 className="h-section">Yang sudah terpasang</h2>
        <p className="text-[1.05rem] leading-relaxed text-muted">
          Dari cafe di Madura sampai lemari di Malang. Tekan foto untuk melihat cerita dan
          materialnya.
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {pilihan.map(({ p, kelas }, i) => (
          <li
            key={p.slug}
            className={`reveal zoom-img relative overflow-hidden rounded-lg bg-surface-2 ${kelas} ${i ? 'aspect-[4/5]' : 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto'}`}
          >
            <Image
              src={i ? p.media[0]!.thumb : p.media[0]!.src}
              alt=""
              fill
              sizes={
                i
                  ? '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw'
                  : '(min-width: 1024px) 46vw, 92vw'
              }
              className="object-cover"
            />
            <a
              href={`#proyek-${p.slug}`}
              className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 text-white focus-visible:-outline-offset-4 focus-visible:outline-white sm:p-5"
            >
              <span
                className={`font-display leading-tight [overflow-wrap:anywhere] ${i ? 'text-[1.25rem]' : 'text-[clamp(1.4rem,1rem+1.6vw,2.4rem)]'}`}
              >
                {p.name}
              </span>
              <span className="mt-1 text-[0.95rem] text-white/85">{p.place}</span>
            </a>
          </li>
        ))}
      </ul>
      <Link
        href="/proyek/"
        className="reveal mt-8 inline-flex min-h-13 items-center rounded-md bg-ink px-6 font-semibold text-[#eef1ec] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
      >
        Lihat semua {products.length} pekerjaan
      </Link>
    </section>
  );
}
