import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from './icons';
import { areas, hrefArea } from '@/data/area';
import { hrefLayanan, layanan, proyekLayanan } from '@/data/layanan';

// Beranda: daftar layanan dan daerah, masing-masing menuju halamannya sendiri
export function LayananSection() {
  return (
    <section id="layanan" aria-labelledby="layanan-judul" className="border-y border-line bg-surface">
      <div className="wrap grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="reveal min-w-0 lg:sticky lg:top-28 lg:self-start">
          <h2 id="layanan-judul" className="h-section">Mau bikin apa?</h2>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-muted">Pilih yang Anda butuhkan untuk melihat contoh, pilihan model, dan apa saja yang perlu diukur.</p>
          <p className="mt-8 font-display text-[1.35rem]">Atau lihat proyek di daerah Anda</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={hrefArea(a.slug)} className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 py-1.5 leading-tight font-semibold transition hover:border-accent hover:text-accent-text">
                  {a.nama}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ul className="min-w-0 border-b border-line">
          {layanan.map((l) => {
            const proyek = proyekLayanan(l);
            const foto = proyek.find((p) => p.slug === l.foto[0].slug)!.media[l.foto[0].n - 1]!;
            return (
              <li key={l.slug} className="reveal group relative grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 border-t border-line py-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-6">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-2">
                  <Image src={foto.thumb} alt="" fill sizes="(min-width: 640px) 120px, 80px" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.3rem,1.1rem+0.9vw,2rem)] leading-tight transition-colors group-hover:text-accent-text">
                    <Link href={hrefLayanan(l.slug)} className="after:absolute after:inset-0 after:content-['']">{l.nama}</Link>
                  </h3>
                  <p className="mt-1.5 leading-snug text-muted">{l.ringkas}</p>
                </div>
                <span className="col-start-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-text sm:col-start-3">
                  {proyek.length} proyek <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
