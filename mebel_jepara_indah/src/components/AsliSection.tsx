// Etalase foto yang diambil di workshop sendiri: satu foto besar, sisanya tersusun mengikuti bentuk papannya.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { foto, products } from '@/data/mebel';

const pilihan: [slug: string, n: number, kelas: string, fokus: string][] = [
  ['meja-suar-ujung-utuh', 3, 'col-span-2 row-span-2 aspect-square', '50% 60%'],
  ['papan-suar-sambung', 1, 'row-span-2', '50% 40%'],
  ['meja-suar-8-heroshima', 1, 'aspect-square', '50% 60%'],
  ['kursi-selly-rotan', 1, 'aspect-square', '50% 50%'],
];

export function AsliSection() {
  const n = products.filter((p) => p.asli).length;
  return (
    <section aria-labelledby="asli-judul" className="bg-ink text-[#eef2f3]">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
          <h2 id="asli-judul" className="h-section max-w-3xl">
            Tidak ada dua papan yang sama
          </h2>
          <p className="leading-relaxed text-[#eef2f3]/80">
            Tepi kuning, mata kayu, dan lekuknya mengikuti pohonnya. Semua foto di sini diambil di
            workshop kami. Tekan untuk melihat detailnya.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {pilihan.map(([slug, k, kelas, fokus]) => {
            const p = products.find((x) => x.slug === slug)!;
            return (
              <li key={slug} className={`relative min-w-0 overflow-hidden rounded-lg ${kelas}`}>
                <a href={`#koleksi-${slug}`} className="group absolute inset-0 block">
                  <Image
                    src={foto(slug, k).src}
                    alt=""
                    fill
                    sizes={
                      kelas.includes('col-span-2')
                        ? '(min-width: 1024px) 48vw, 94vw'
                        : '(min-width: 1024px) 24vw, 47vw'
                    }
                    style={{ objectPosition: fokus }}
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-14 text-[0.95rem] leading-snug font-medium text-white [overflow-wrap:anywhere] group-hover:underline sm:p-4 sm:pt-16 sm:text-[1.05rem]">
                    {p.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <Link
          href="/koleksi/#foto-workshop"
          className="mt-7 inline-flex min-h-12 items-center gap-2.5 text-lg font-semibold text-gold hover:underline"
        >
          Lihat {n} model yang difoto di workshop
          <FontAwesomeIcon icon={faArrowRight} className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
