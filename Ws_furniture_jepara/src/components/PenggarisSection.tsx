// Etalase penggaris: lebar tiap foto sebanding dengan panjang barang aslinya, dengan penggaris di bawahnya.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { foto, products } from '@/data/ws';

// Panjang (cm) dari caption tiap model; object-position supaya barangnya tetap terlihat saat foto dipotong
const deret: [slug: string, cm: number, fokus: string][] = [
  ['meja-hitam-75', 75, '50% 80%'],
  ['meja-bundar-kolom', 90, '50% 60%'],
  ['meja-rias', 100, '50% 60%'],
  ['meja-bundar-120', 120, '50% 80%'],
  ['bufet-150', 150, '50% 75%'],
  ['dipan-180', 180, '50% 75%'],
  ['meja-makan-220-hiro', 220, '50% 85%'],
  ['kabinet-235', 235, '50% 78%'],
];

export function PenggarisSection() {
  return (
    <section aria-labelledby="penggaris-judul" className="overflow-hidden pt-20 sm:pt-28">
      <div className="wrap flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="penggaris-judul" className="h-section max-w-3xl">
          Dari meja 75 cm sampai kabinet 235 cm
        </h2>
        <p className="max-w-sm leading-relaxed text-muted">
          Lebar tiap foto mengikuti panjang barang aslinya. Geser ke samping, lalu tekan untuk
          melihat detailnya.
        </p>
      </div>
      <div
        role="region"
        aria-label="Koleksi menurut panjang"
        tabIndex={0}
        className="mt-10 overflow-x-auto pb-4 [--cm:1.75px] sm:[--cm:2.6px] xl:[--cm:3.2px] 2xl:[--cm:3.8px]"
      >
        <ul className="flex w-max gap-2 px-[max(clamp(1rem,4vw,3rem),calc((100vw-90rem)/2+3rem))]">
          {deret.map(([slug, cm, fokus]) => {
            const p = products.find((x) => x.slug === slug)!;
            return (
              <li key={slug} style={{ width: `calc(${cm} * var(--cm))` }}>
                <a href={`#koleksi-${slug}`} className="group block">
                  <span className="relative block h-[19rem] overflow-hidden bg-surface-2 sm:h-[25rem] xl:h-[29rem]">
                    <Image
                      src={foto(slug).src}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 760px, 420px"
                      style={{ objectPosition: fokus }}
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  {/* Penggaris: garis kecil tiap 5 cm, garis panjang tiap 25 cm */}
                  <span
                    aria-hidden="true"
                    className="block h-5 border-t border-foreground bg-[repeating-linear-gradient(90deg,var(--foreground)_0_1px,transparent_1px_calc(25*var(--cm))),repeating-linear-gradient(90deg,var(--foreground)_0_1px,transparent_1px_calc(5*var(--cm)))] bg-[length:100%_100%,100%_45%] bg-no-repeat"
                  />
                  <span className="mt-2 block font-display text-xl tabular-nums sm:text-2xl">
                    {cm} cm
                  </span>
                  <span className="block pr-2 leading-snug text-muted group-hover:underline">
                    {p.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="wrap mt-6">
        <Link
          href="/koleksi/"
          className="inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-accent-text hover:underline"
        >
          Lihat semua {products.length} model
          <FontAwesomeIcon icon={faArrowRight} className="size-4" />
        </Link>
      </div>
    </section>
  );
}
