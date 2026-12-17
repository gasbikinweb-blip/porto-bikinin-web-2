'use client';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

export type Slide = {
  id: string;
  label: string;
  slug: string;
  name: string;
  src: string;
  thumb: string;
  title: [string, string];
  text: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

export function HeroSlider({ slides, eyebrow }: { slides: Slide[]; eyebrow: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  // Foto latar dimuat bertahap: slide aktif + berikutnya saja
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  // Slide pertama langsung tampil (tanpa animasi) supaya halaman terasa cepat; animasi saat berganti slide
  const [moved, setMoved] = useState(false);
  const go = useCallback(
    (k: number) => {
      const to = ((k % n) + n) % n;
      setMoved(true);
      setI(to);
      setSeen((p) => (p.has(to) && p.has((to + 1) % n) ? p : new Set([...p, to, (to + 1) % n])));
    },
    [n],
  );
  const anim = moved ? 'animate-in ' : '';

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 6500);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  const s = slides[i]!;
  const next = slides[(i + 1) % n]!;

  return (
    <div
      className="relative isolate flex min-h-[100svh] sm:min-h-[clamp(38rem,100svh,68rem)] flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Proyek unggulan"
    >
      {/* Latar foto berganti */}
      {slides.map(
        (x, k) =>
          seen.has(k) && (
            <Image
              key={x.id}
              src={x.src}
              alt=""
              fill
              priority={k === 0}
              sizes="100vw"
              className={`-z-20 object-cover transition-[opacity,transform] duration-[1200ms] ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
            />
          ),
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,19,17,.92)_0%,rgba(20,19,17,.72)_45%,rgba(20,19,17,.25)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-2/5 bg-gradient-to-b from-[rgba(20,19,17,.9)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[rgba(20,19,17,.85)] to-transparent"
      />

      <div className="wrap flex flex-1 flex-col justify-between gap-5 pt-[calc(4.5rem+1.25rem)] pb-5 sm:gap-10 sm:pt-[calc(4.5rem+4rem)] sm:pb-16 lg:flex-row lg:items-end lg:gap-12 lg:pt-[calc(4.5rem+5rem)] lg:pb-20">
        <div key={s.id} className="max-w-2xl lg:self-center" aria-live="polite">
          <p className={`${anim}text-xs font-semibold tracking-[0.28em] text-gold uppercase`}>
            {eyebrow} · {s.label}
          </p>
          <h1
            className={`${anim}mt-3 font-display sm:mt-5 text-[clamp(1.85rem,1rem+4.2vw,5.4rem)] leading-[1] text-balance [overflow-wrap:anywhere]`}
            style={{ '--delay': '80ms' } as React.CSSProperties}
          >
            {s.title[0]} <em>{s.title[1]}</em>
          </h1>
          <p
            className={`${anim}mt-3 line-clamp-3 max-w-xl text-[clamp(0.95rem,0.88rem+0.35vw,1.2rem)] sm:mt-6 sm:line-clamp-none leading-relaxed text-[#f1ede6]/80`}
            style={{ '--delay': '160ms' } as React.CSSProperties}
          >
            {s.text}
          </p>
          <div
            className={`${anim}mt-5 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3`}
            style={{ '--delay': '240ms' } as React.CSSProperties}
          >
            <a
              href="#proyek"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f1ede6] px-5 sm:min-h-12 sm:px-6 text-sm font-semibold text-[#1c1b19] transition hover:bg-white"
            >
              Lihat proyek <span aria-hidden="true">→</span>
            </a>
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-[#f1ede6]/35 px-5 sm:min-h-12 sm:px-6 text-sm font-semibold transition hover:border-gold hover:text-gold"
            >
              Konsultasi<span className="hidden min-[400px]:inline">&nbsp;via</span>&nbsp;
              {kontak.name}
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:gap-5 lg:w-[min(42%,34rem)]">
          {/* Nomor slide + garis progres */}
          <div className="flex items-center gap-3 text-sm font-medium tabular-nums">
            <span>{pad(i + 1)}</span>
            <span className="relative h-px flex-1 bg-[#f1ede6]/25">
              <span
                className="absolute inset-y-0 left-0 bg-[#f1ede6] transition-[width] duration-700"
                style={{ width: `${((i + 1) / n) * 100}%` }}
              />
            </span>
            <span className="text-[#f1ede6]/55">{pad(n)}</span>
          </div>

          <div className="flex items-stretch gap-3">
            {/* Kartu produk aktif */}
            <a
              key={s.id}
              href={`#proyek-${s.slug}`}
              className={`${anim}group hidden min-w-0 flex-1 [@media(min-width:400px)_and_(min-height:700px)]:flex sm:!flex items-center gap-3 rounded-2xl border border-[#f1ede6]/15 bg-[#171614]/70 p-2.5 transition hover:border-gold/60 sm:gap-4 sm:p-3`}
            >
              <span className="relative block aspect-square w-12 shrink-0 min-[400px]:w-16 overflow-hidden rounded-xl sm:w-24">
                <Image
                  src={s.thumb}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.7rem] tracking-[0.2em] text-gold uppercase">
                  {s.label}
                </span>
                <span className="mt-0.5 block truncate font-display text-base min-[400px]:text-lg leading-tight sm:text-xl">
                  {s.name}
                </span>
                <span className="mt-1 hidden items-center gap-1 text-xs min-[400px]:inline-flex text-[#f1ede6]/70 group-hover:text-gold">
                  Lihat detail →
                </span>
              </span>
            </a>
            {/* Intip slide berikutnya */}
            {n > 1 && (
              <button
                type="button"
                onClick={() => go(i + 1)}
                className="relative hidden w-24 shrink-0 overflow-hidden rounded-2xl border border-[#f1ede6]/15 sm:block"
                aria-label={`Berikutnya: ${next.label}`}
              >
                <Image
                  src={next.thumb}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover opacity-80 transition hover:opacity-100"
                />
              </button>
            )}
          </div>

          {n > 1 && (
            <div className="flex items-center justify-between gap-3 pr-[4.25rem] sm:pr-[4.75rem]">
              <div className="flex gap-0 sm:gap-1.5" role="tablist" aria-label="Pilih slide">
                {slides.map((x, k) => (
                  <button
                    key={x.id}
                    type="button"
                    role="tab"
                    aria-selected={k === i}
                    aria-label={x.label}
                    onClick={() => go(k)}
                    className="grid min-h-10 min-w-7 place-items-center sm:min-w-10"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-gold' : 'w-1.5 bg-[#f1ede6]/40'}`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(i - 1)}
                  aria-label="Sebelumnya"
                  className="grid size-11 place-items-center rounded-full border border-[#f1ede6]/30 transition hover:border-gold hover:text-gold"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => go(i + 1)}
                  aria-label="Berikutnya"
                  className="grid size-11 place-items-center rounded-full bg-[#f1ede6] text-[#1c1b19] transition hover:bg-white"
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
