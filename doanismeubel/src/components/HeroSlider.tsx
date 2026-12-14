'use client';
// Banner beranda: latar foto penuh berganti per kategori. Klik foto kecil di panel "Pilih koleksi"
// (atau panah/nomor) untuk mengganti latar, judul, penjelasan, dan kartu produk sekaligus.
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowRight, faChevronLeft, faChevronRight, faComments, faGem, faHammer, faRulerCombined, faSwatchbook, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export type Slide = { id: string; label: string; slug: string; name: string; src: string; thumb: string; title: [string, string]; text: string };

const pad = (n: number) => String(n).padStart(2, '0');

const perks = [
  { icon: faRulerCombined, title: 'Ukuran custom', text: 'Pas dengan ruangan' },
  { icon: faSwatchbook, title: 'Kain pilihan', text: 'Puluhan sampel jok' },
  { icon: faGem, title: 'Stainless gold', text: 'Aksen mewah' },
  { icon: faTruckFast, title: 'Kirim antar kota', text: 'Langsung dari workshop' },
];

export function HeroSlider({ slides, eyebrow }: { slides: Slide[]; eyebrow: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  useEffect(() => {
    setSeen((p) => (p.has(i) && p.has((i + 1) % n) ? p : new Set([...p, i, (i + 1) % n])));
  }, [i, n]);
  // Slide pertama tampil tanpa animasi supaya halaman terasa cepat
  const [moved, setMoved] = useState(false);
  const go = useCallback((k: number) => {
    setMoved(true);
    setI(((k % n) + n) % n);
  }, [n]);
  const anim = moved ? 'animate-in ' : '';

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  const s = slides[i]!;
  const d = (ms: number) => ({ '--delay': `${ms}ms` }) as React.CSSProperties;

  return (
    <div
      className="relative isolate flex min-h-[100svh] flex-col sm:min-h-[clamp(40rem,100svh,72rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Koleksi unggulan"
    >
      {slides.map((x, k) => seen.has(k) && (
        <Image key={x.id} src={x.src} alt="" fill priority={k === 0} sizes="100vw"
          className={`-z-20 object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'}`} />
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(20,19,17,.9)_0%,rgba(20,19,17,.62)_42%,rgba(20,19,17,.1)_75%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-gradient-to-b from-[rgba(20,19,17,.8)] to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[55%] bg-gradient-to-t from-[rgba(20,19,17,.92)] to-transparent" />

      <div className="wrap relative flex flex-1 flex-col pt-[calc(4.5rem+1.5rem)] pb-5 sm:pt-[calc(4.5rem+3.5rem)] sm:pb-8 lg:pt-[calc(4.5rem+4.5rem)]">
        <div className="flex flex-1 items-center gap-8">
          {/* Teks utama */}
          <div key={s.id} className="min-w-0 max-w-[44rem] flex-1" aria-live="polite">
            <p className={`${anim}inline-flex max-w-full items-center gap-2 rounded-full border border-[#f2efe9]/20 bg-[#141311]/45 py-1.5 pr-4 pl-1.5 text-[0.7rem] font-medium tracking-wide backdrop-blur-md sm:text-xs`}>
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-[#1d1c1a]"><FontAwesomeIcon icon={faHammer} className="size-3" aria-hidden="true" /></span>
              <span className="truncate">{eyebrow} · <span className="text-gold">{s.label}</span></span>
            </p>
            <h1 className={`${anim}mt-4 font-display text-[clamp(1.85rem,1rem+4.3vw,5.6rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance [overflow-wrap:anywhere] sm:mt-6`} style={d(80)}>
              {s.title[0]} <em className="font-normal text-[#dcb978]">{s.title[1]}</em>
            </h1>
            <p className={`${anim}mt-3 line-clamp-3 max-w-xl text-[clamp(0.95rem,0.88rem+0.35vw,1.2rem)] leading-relaxed text-[#f2efe9]/80 sm:mt-5 sm:line-clamp-none`} style={d(160)}>
              {s.text}
            </p>
            <div className={`${anim}mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8`} style={d(240)}>
              <a href="#koleksi" className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#f2efe9] px-5 text-sm font-semibold text-[#1d1c1a] transition hover:bg-white sm:min-h-12 sm:px-6">
                Lihat koleksi <FontAwesomeIcon icon={faArrowRight} className="size-3.5" aria-hidden="true" />
              </a>
              <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 text-sm font-semibold">
                <span className="grid size-11 place-items-center rounded-full border border-[#f2efe9]/40 bg-[#141311]/30 backdrop-blur-md transition group-hover:border-gold group-hover:text-gold sm:size-12">
                  <FontAwesomeIcon icon={faComments} className="size-4" aria-hidden="true" />
                </span>
                <span className="group-hover:text-gold">Konsultasi gratis</span><span className="sr-only"> via WhatsApp (tab baru)</span>
              </a>
            </div>

            {/* Keunggulan */}
            <ul className="mt-7 hidden max-w-2xl grid-cols-2 gap-x-6 gap-y-4 [@media(min-height:760px)]:grid sm:mt-10 md:!grid md:grid-cols-4">
              {perks.map((p) => (
                <li key={p.title} className="flex items-start gap-3 md:flex-col md:gap-2.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#f2efe9]/20 bg-[#f2efe9]/8 text-gold backdrop-blur-md">
                    <FontAwesomeIcon icon={p.icon} className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{p.title}</span>
                    <span className="block text-xs text-[#f2efe9]/65">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanan: kartu produk melayang + nomor slide vertikal */}
          <div className="hidden shrink-0 items-center gap-6 lg:flex">
            <a key={s.id} href={`#produk-${s.slug}`} className={`${anim}group w-64 rounded-3xl border border-[#f2efe9]/20 bg-[#141311]/45 p-3 backdrop-blur-xl transition hover:border-gold/60 2xl:w-72`} style={d(200)}>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={s.thumb} alt="" fill sizes="288px" className="object-cover transition duration-700 group-hover:scale-105" />
              </span>
              <span className="mt-3 flex items-end justify-between gap-3 px-1 pb-1">
                <span className="min-w-0">
                  <span className="block text-[0.7rem] tracking-[0.2em] text-gold uppercase">{s.label}</span>
                  <span className="mt-1 block font-display text-lg leading-tight">{s.name}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f2efe9]/10 transition group-hover:bg-gold group-hover:text-[#1d1c1a]">
                  <FontAwesomeIcon icon={faArrowRight} className="size-3.5 -rotate-45" aria-hidden="true" />
                </span>
              </span>
            </a>
            <div className="flex flex-col items-center gap-3 text-sm font-medium tabular-nums" aria-hidden="true">
              <span>{pad(i + 1)}</span>
              <span className="relative h-24 w-px bg-[#f2efe9]/25">
                <span className="absolute inset-x-0 top-0 bg-[#f2efe9] transition-[height] duration-700" style={{ height: `${((i + 1) / n) * 100}%` }} />
              </span>
              <span className="text-[#f2efe9]/55">{pad(n)}</span>
            </div>
          </div>
        </div>

        {/* Bawah: panel pilih koleksi + tombol scroll */}
        <div className="mt-6 flex items-end justify-between gap-4 pr-[4.25rem] sm:mt-10 md:pr-0">
          <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#f2efe9]/15 bg-[#141311]/50 p-2 backdrop-blur-xl sm:gap-4 sm:p-2.5">
            <p className="hidden shrink-0 pl-2 text-sm leading-tight font-medium sm:block">Pilih<br />koleksi</p>
            <button type="button" onClick={() => go(i - 1)} aria-label="Sebelumnya" className="grid size-10 shrink-0 place-items-center rounded-full text-[#f2efe9]/80 transition hover:text-gold min-[375px]:hidden">
              <FontAwesomeIcon icon={faChevronLeft} className="size-3.5" aria-hidden="true" />
            </button>
            <div className="flex min-w-0 gap-1 min-[400px]:gap-1.5 sm:gap-2" role="tablist" aria-label="Pilih koleksi">
              {slides.map((x, k) => (
                <button key={x.id} type="button" role="tab" aria-selected={k === i} aria-label={x.label} title={x.label} onClick={() => go(k)}
                  className={`relative size-9 shrink-0 overflow-hidden rounded-xl min-[400px]:size-10 min-[440px]:size-11 transition sm:size-14 2xl:size-16 ${k === i ? 'ring-2 ring-gold ring-offset-2 ring-offset-[#141311]' : 'opacity-60 hover:opacity-100'} ${k === i ? '' : 'max-[375px]:hidden'}`}>
                  <Image src={x.thumb} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(i + 1)} aria-label="Berikutnya" className="grid size-10 shrink-0 min-[375px]:max-[439px]:hidden place-items-center rounded-full bg-[#f2efe9] text-[#1d1c1a] transition hover:bg-white sm:size-11">
              <FontAwesomeIcon icon={faChevronRight} className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <a href="#tentang" className="mb-1 hidden shrink-0 flex-col items-center gap-2 text-xs text-[#f2efe9]/75 transition hover:text-gold md:flex">
            <span className="grid size-11 place-items-center rounded-full border border-[#f2efe9]/35">
              <FontAwesomeIcon icon={faArrowDown} className="size-3.5 animate-bounce" aria-hidden="true" />
            </span>
            Gulir ke bawah
          </a>
        </div>
      </div>
    </div>
  );
}
