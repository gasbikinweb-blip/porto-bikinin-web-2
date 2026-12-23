import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from './icons';
import { categories, labelKategori, products } from '@/data/ref';

const sizes = '(min-width: 1024px) 22vw, (min-width: 400px) 48vw, 92vw';

// Beranda: satu proyek teratas dari tiap kategori, ditambah proyek teratas lain sampai 8. Sisanya di halaman Proyek.
const perKategori = categories.flatMap((c) => products.find((p) => p.category === c.id) ?? []);
const pilihan = [...perKategori, ...products.filter((p) => !perKategori.includes(p))].slice(0, 8);

export function ProyekPilihan() {
  return (
    <section aria-labelledby="proyek-judul" className="wrap pb-20 sm:pb-28">
      <div className="reveal">
        <p className="eyebrow">Proyek</p>
        <h2 id="proyek-judul" className="h-section mt-4 max-w-3xl">
          Dari dapur sampai toko, <em className="text-accent-text">semua dibuat sesuai ruang</em>
        </h2>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-x-4 gap-y-9 min-[400px]:grid-cols-2 lg:grid-cols-4">
        {pilihan.map((p) => (
          <li key={p.slug} className="group relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2">
              {p.media[0] && <Image src={p.media[0].thumb} alt="" fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105" />}
            </div>
            <h3 className="mt-3.5 font-display text-[1.2rem] leading-snug font-medium">
              <Link href={`/proyek#produk-${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {p.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-muted">{labelKategori[p.category]}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 text-center">
        <Link href="/proyek" className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 py-2 text-base font-semibold text-[#f3ebe0] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink">
          Lihat semua {products.length} proyek <ArrowIcon className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
