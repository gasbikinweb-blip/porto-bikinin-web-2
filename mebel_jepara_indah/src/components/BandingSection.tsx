'use client';

// Satu bangku, dua warna: dua foto ditumpuk, garis pembaginya digeser dengan jari, mouse, atau panah keyboard.
import Image from 'next/image';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faLeftRight } from '@fortawesome/free-solid-svg-icons';

const slug = 'bangku-suar-natural';

export function BandingSection() {
  const [pos, setPos] = useState(50);
  const label =
    'pointer-events-none absolute top-3 rounded-md bg-black/65 px-2.5 py-1 text-sm font-medium text-white';
  const gambar = (k: 'a' | 'b', alt: string) => (
    <Image
      src={`/banding/${slug}-${k}.webp`}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 55vw, 94vw"
      className="object-cover"
      style={k === 'a' ? { clipPath: `inset(0 ${100 - pos}% 0 0)` } : undefined}
    />
  );
  return (
    <section id="warna" className="bg-surface-2/60">
      <div className="wrap grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
        <div className="reveal relative mx-auto aspect-square w-full max-w-[42rem] min-w-0 overflow-hidden rounded-xl bg-surface-2 select-none">
          {gambar('b', 'Bangku balok kayu warna gelap')}
          {gambar('a', 'Bangku balok kayu warna natural')}
          <span className={`${label} left-3`}>Natural</span>
          <span className={`${label} right-3`}>Gelap</span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Geser untuk membandingkan warna natural dan gelap"
            className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.15)] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-gold"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-[#14212b] shadow-lg">
              <FontAwesomeIcon icon={faLeftRight} className="size-4" />
            </span>
          </span>
        </div>
        <div className="reveal min-w-0">
          <h2 className="h-section">Kayunya sama, warnanya Anda pilih</h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Bangku ini tersedia dalam warna natural dan gelap. Geser garisnya untuk membandingkan.
            Warna, ukuran, bahan, dan kain jok model lain juga bisa disesuaikan.
          </p>
          <a
            href={`#koleksi-${slug}`}
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text hover:underline"
          >
            Lihat bangkunya
            <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
