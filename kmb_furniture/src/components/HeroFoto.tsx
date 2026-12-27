'use client';

// Pembuka Beranda: foto asli hasil kerja KMB memenuhi layar dan berganti tiap 7 detik. Judul di kiri, kartu produknya
// di kanan. Berhenti saat disorot, difokus, atau dijeda, dan tidak berganti sendiri kalau pengunjung memilih
// "kurangi animasi".
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faPause, faPlay } from '@fortawesome/free-solid-svg-icons';
import { fotoProduk, getProduct } from '@/data/products';
import { buildWhatsAppLink, productMessage } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';

const JEDA = 7000;
const slides = [
  { slug: 'sofa-hijau-bludru', awal: 'Furniture seukuran', tebal: 'rumah Anda', posisi: '50% 30%' },
  {
    slug: 'bufet-retro-rotan',
    awal: 'Bufet kayu jati dengan',
    tebal: 'pintu rotan',
    posisi: '50% 60%',
  },
  {
    slug: 'meja-makan-oval-salur',
    awal: 'Meja dan kursi makan',
    tebal: 'satu set',
    posisi: '50% 50%',
  },
  {
    slug: 'backdrop-tv',
    awal: 'Interior yang dipasang',
    tebal: 'langsung di rumah',
    posisi: '50% 40%',
  },
  {
    slug: 'sofa-selonjor-krem',
    awal: 'Sofa selonjor untuk',
    tebal: 'ruang keluarga',
    posisi: '50% 50%',
  },
].map((x) => ({ ...x, produk: getProduct(x.slug)! }));
const n = slides.length;
const dua = (x: number) => String(x).padStart(2, '0');
const bulat =
  'grid size-11 place-items-center rounded-full border border-foreground/40 bg-black/35 backdrop-blur-md transition hover:bg-black/60';

export function HeroFoto() {
  const [i, setI] = useState(0);
  const [tahan, setTahan] = useState(false);
  const [jeda, setJeda] = useState(false);
  // Foto lain baru diunduh setelah foto pertama tampil
  const [muat, setMuat] = useState(1);
  const ke = (d: number) => {
    setMuat(n);
    setI((v) => (v + d + n) % n);
  };
  useEffect(() => {
    const id = window.setTimeout(() => setMuat(n), 2500);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    if (tahan || jeda || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), JEDA);
    return () => window.clearTimeout(id);
  }, [i, tahan, jeda]);

  const s = slides[i]!;
  const lanjut = slides[(i + 1) % n]!;
  return (
    <section
      id="beranda"
      aria-label="Hasil kerja KMB Furniture"
      className="theme-dark relative isolate -mt-16 overflow-hidden bg-background sm:-mt-20"
      onMouseEnter={() => setTahan(true)}
      onMouseLeave={() => setTahan(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setTahan(true)}
      onBlur={() => setTahan(false)}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {slides.slice(0, muat).map((x, k) => (
          <Image
            key={x.slug}
            src={`/hero/${x.slug}.webp`}
            alt=""
            fill
            priority={k === 0}
            sizes="100vw"
            style={{ objectPosition: x.posisi }}
            className={`object-cover transition-[opacity,scale] duration-[1600ms] ease-out motion-reduce:transition-none ${k === i ? 'scale-105 opacity-100' : 'scale-100 opacity-0'}`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(6_24_18/0.86),rgb(6_24_18/0.5)_55%,rgb(6_24_18/0.2))] max-lg:bg-[linear-gradient(rgb(6_24_18/0.72),rgb(6_24_18/0.5))]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-[rgb(6_24_18/0.75)] to-transparent" />

      <div className="wrap grid min-h-[100svh] grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto] pt-24 pb-6 sm:pt-28 sm:pb-9">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <h1
            key={s.slug}
            className="animate-in max-w-[14ch] font-serif text-[clamp(1.6rem,0.5rem+7.6vw,4rem)] leading-[1.02] font-medium tracking-[-0.025em] text-balance [overflow-wrap:anywhere] lg:text-[clamp(3rem,0.6rem+4vw,7rem)]"
          >
            {s.awal} <strong className="font-bold text-accent">{s.tebal}</strong>
          </h1>

          <div className="w-full min-w-0 lg:self-end lg:pb-4">
            <div aria-hidden="true" className="flex items-center gap-4">
              <b className="font-semibold">{dua(i + 1)}</b>
              <span className="relative h-0.5 flex-1 bg-foreground/30">
                <span
                  className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-700"
                  style={{ width: `${((i + 1) / n) * 100}%` }}
                />
              </span>
              <span>{dua(n)}</span>
            </div>
            <div className="mt-5 flex items-stretch gap-4">
              <div
                key={`k-${s.slug}`}
                className="animate-in flex min-w-0 flex-1 gap-3 rounded-3xl border border-foreground/20 bg-[rgb(6_24_18/0.6)] p-2.5 backdrop-blur-md max-[299px]:flex-col sm:gap-4 sm:p-3"
              >
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl max-[299px]:w-full sm:w-40">
                  <Image
                    src={fotoProduk(s.slug, 0, true)}
                    alt={s.produk.name}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between py-1 pr-1">
                  <div>
                    <p className="font-serif text-lg leading-snug font-bold sm:text-xl">
                      {s.produk.name}
                    </p>
                    <p className="mt-1 text-[0.95rem] leading-snug text-foreground/85">
                      {s.produk.text}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <a
                      href={`#produk-${s.slug}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-center text-[0.95rem] leading-tight font-semibold text-background transition hover:bg-accent-strong"
                    >
                      Lihat detail
                    </a>
                    <a
                      href={buildWhatsAppLink(productMessage(s.produk))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Tanya ${s.produk.name} lewat WhatsApp (tab baru)`}
                      className={`${bulat} shrink-0`}
                    >
                      <WhatsAppIcon className="size-5" />
                    </a>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => ke(1)}
                aria-label={`Foto berikutnya: ${lanjut.produk.name}`}
                className="group relative hidden w-28 shrink-0 overflow-hidden rounded-3xl border border-foreground/20 sm:block"
              >
                <Image
                  src={fotoProduk(lanjut.slug, 0, true)}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pr-16 max-[299px]:pr-0 sm:pr-20">
          <a
            href="#rancang"
            className="inline-flex min-h-11 max-w-full min-w-0 items-center leading-snug font-semibold underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent"
          >
            Coba ukurannya di dinding Anda
          </a>
          <div
            role="group"
            aria-label="Ganti foto"
            className="flex flex-wrap gap-2 max-[199px]:gap-0.5"
          >
            <button
              type="button"
              onClick={() => setJeda((v) => !v)}
              aria-label={jeda ? 'Putar pergantian foto' : 'Jeda pergantian foto'}
              className={bulat}
            >
              <FontAwesomeIcon icon={jeda ? faPlay : faPause} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => ke(-1)}
              aria-label="Foto sebelumnya"
              className={bulat}
            >
              <FontAwesomeIcon icon={faChevronLeft} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => ke(1)}
              aria-label="Foto berikutnya"
              className={bulat}
            >
              <FontAwesomeIcon icon={faChevronRight} className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
