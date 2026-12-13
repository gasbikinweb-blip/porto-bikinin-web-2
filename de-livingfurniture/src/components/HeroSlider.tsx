'use client';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export type Slide = { id: string; label: string; slug: string; name: string; src: string; thumb: string; title: [string, string]; text: string };

const pad = (n: number) => String(n).padStart(2, '0');

export function HeroSlider({ slides, eyebrow }: { slides: Slide[]; eyebrow: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 6500);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  const s = slides[i]!;
  const next = slides[(i + 1) % n]!;

  return (
    <div
      className="relative isolate flex min-h-[clamp(38rem,100svh,68rem)] flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Koleksi unggulan"
    >
      {/* Latar foto berganti */}
      {slides.map((x, k) => (
        <Image
          key={x.id}
          src={x.src}
          alt=""
          fill
          priority={k === 0}
          sizes="100vw"
          className={`-z-20 object-cover transition-[opacity,transform] duration-[1200ms] ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,18,12,.92)_0%,rgba(26,18,12,.72)_45%,rgba(26,18,12,.25)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[rgba(26,18,12,.85)] to-transparent" />

      <div className="wrap flex flex-1 flex-col justify-between gap-10 pt-[calc(4.5rem+3rem)] pb-12 sm:pt-[calc(4.5rem+4rem)] sm:pb-16 lg:flex-row lg:items-end lg:gap-12 lg:pt-[calc(4.5rem+5rem)] lg:pb-20">
        <div key={s.id} className="max-w-2xl lg:self-center" aria-live="polite">
          <p className="animate-in text-xs font-semibold tracking-[0.28em] text-gold uppercase">
            {eyebrow} · {s.label}
          </p>
          <h1 className="animate-in mt-5 font-display text-[clamp(2.3rem,1.2rem+3.6vw,5.4rem)] leading-[1] font-medium tracking-[-0.03em] text-balance [overflow-wrap:anywhere]" style={{ '--delay': '80ms' } as React.CSSProperties}>
            {s.title[0]} <em className="font-normal text-[#d9a873]">{s.title[1]}</em>
          </h1>
          <p className="animate-in mt-6 max-w-xl text-[clamp(1rem,0.92rem+0.35vw,1.2rem)] leading-relaxed text-[#f3ebe0]/80" style={{ '--delay': '160ms' } as React.CSSProperties}>
            {s.text}
          </p>
          <div className="animate-in mt-8 flex flex-wrap gap-3" style={{ '--delay': '240ms' } as React.CSSProperties}>
            <a href="#koleksi" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f3ebe0] px-6 text-sm font-semibold text-[#2a1d14] transition hover:bg-white">
              Lihat koleksi <span aria-hidden="true">→</span>
            </a>
            <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-[#f3ebe0]/35 px-6 text-sm font-semibold backdrop-blur-sm transition hover:border-gold hover:text-gold">
              Tanya via WhatsApp<span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-5 lg:w-[min(42%,34rem)]">
          {/* Nomor slide + garis progres */}
          <div className="flex items-center gap-3 text-sm font-medium tabular-nums">
            <span>{pad(i + 1)}</span>
            <span className="relative h-px flex-1 bg-[#f3ebe0]/25">
              <span className="absolute inset-y-0 left-0 bg-[#f3ebe0] transition-[width] duration-700" style={{ width: `${((i + 1) / n) * 100}%` }} />
            </span>
            <span className="text-[#f3ebe0]/55">{pad(n)}</span>
          </div>

          <div className="flex items-stretch gap-3">
            {/* Kartu produk aktif */}
            <a key={s.id} href={`#produk-${s.slug}`} className="animate-in group flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-[#f3ebe0]/15 bg-[#1a120c]/45 p-2.5 backdrop-blur-md transition hover:border-gold/60 sm:gap-4 sm:p-3">
              <span className="relative block aspect-square w-16 shrink-0 overflow-hidden rounded-xl sm:w-24">
                <Image src={s.thumb} alt="" fill sizes="96px" className="object-cover transition duration-500 group-hover:scale-105" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.7rem] tracking-[0.2em] text-gold uppercase">{s.label}</span>
                <span className="mt-1 block truncate font-display text-lg leading-tight sm:text-xl">{s.name}</span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#f3ebe0]/70 group-hover:text-gold">Lihat detail →</span>
              </span>
            </a>
            {/* Intip slide berikutnya */}
            {n > 1 && (
              <button type="button" onClick={() => go(i + 1)} className="relative hidden w-24 shrink-0 overflow-hidden rounded-2xl border border-[#f3ebe0]/15 sm:block" aria-label={`Berikutnya: ${next.label}`}>
                <Image src={next.thumb} alt="" fill sizes="96px" className="object-cover opacity-80 transition hover:opacity-100" />
              </button>
            )}
          </div>

          {n > 1 && (
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih slide">
                {slides.map((x, k) => (
                  <button key={x.id} type="button" role="tab" aria-selected={k === i} aria-label={x.label} onClick={() => go(k)} className="grid min-h-10 min-w-10 place-items-center">
                    <span className={`block h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-gold' : 'w-1.5 bg-[#f3ebe0]/40'}`} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(i - 1)} aria-label="Sebelumnya" className="grid size-11 place-items-center rounded-full border border-[#f3ebe0]/30 transition hover:border-gold hover:text-gold">←</button>
                <button type="button" onClick={() => go(i + 1)} aria-label="Berikutnya" className="grid size-11 place-items-center rounded-full bg-[#f3ebe0] text-[#2a1d14] transition hover:bg-white">→</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
