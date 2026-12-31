// Foto kabinet yang pernah diposting, masing-masing bisa dibuka di studio 3D lalu diubah.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCube } from '@fortawesome/free-solid-svg-icons';
import { contohBeranda, contohStudio } from '@/data/contoh';
import { products } from '@/data/katalog';

export function ContohSection() {
  return (
    <section aria-labelledby="contoh-judul" className="bg-surface-2">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
          <h2 id="contoh-judul" className="h-section max-w-3xl">
            Mulai dari yang sudah jadi
          </h2>
          <p className="leading-relaxed text-muted">
            Suka salah satu kabinet ini? Buka di studio, lalu ganti ukuran, isi, dan warnanya.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-x-3 gap-y-8 min-[340px]:grid-cols-2 sm:gap-x-4 lg:grid-cols-4">
          {contohBeranda.map((slug) => {
            const p = products.find((x) => x.slug === slug)!;
            return (
              <li key={slug} className="reveal flex min-w-0 flex-col">
                <a
                  href={`#koleksi-${slug}`}
                  className="group relative block aspect-square overflow-hidden rounded-lg bg-surface"
                >
                  <Image
                    src={p.media[0]!.src}
                    alt={`Lihat detail ${p.name}`}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 340px) 47vw, 92vw"
                    className="object-cover object-bottom transition duration-700 group-hover:scale-[1.03]"
                  />
                </a>
                <h3 className="mt-4 font-display flex-1 text-[clamp(1.02rem,0.9rem+0.5vw,1.25rem)] leading-tight">
                  {p.name}
                </h3>
                <a
                  href={`#kabinet=${contohStudio[slug]}`}
                  className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-foreground px-2 text-center font-semibold transition hover:bg-foreground hover:text-background"
                >
                  <FontAwesomeIcon icon={faCube} className="size-4 shrink-0" />
                  Ubah di 3D
                </a>
              </li>
            );
          })}
        </ul>
        <Link
          href="/koleksi/#kategori-simpan"
          className="mt-9 inline-flex min-h-12 items-center gap-2.5 text-lg font-semibold text-accent-text hover:underline"
        >
          Lihat semua kabinet dan meja TV
          <FontAwesomeIcon icon={faArrowRight} className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
