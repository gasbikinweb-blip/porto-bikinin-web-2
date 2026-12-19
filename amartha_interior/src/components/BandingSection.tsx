'use client';

// Sebelum & sesudah: dua foto ditumpuk, garis pembagi digeser dengan jari, mouse, atau panah keyboard.
// Pengendalinya <input type="range"> transparan supaya aksesibel dan scroll halaman di HP tetap jalan.
import Image from 'next/image';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faLeftRight } from '@fortawesome/free-solid-svg-icons';
import { banding } from '@/data/amartha';

export function BandingSection() {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const b = banding[idx]!;
  const label =
    'pointer-events-none absolute top-3 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white sm:text-sm';

  return (
    <section id="hasil" className="bg-surface-2/70">
      <div className="wrap grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
        <div className="reveal min-w-0">
          <p className="eyebrow">Sebelum & sesudah</p>
          <h2 className="h-section mt-4">Geser, lihat bedanya</h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Foto asli dari proyek kami: gambar 3D dengan hasil jadinya, dan kondisi ruang sebelum
            serta sesudah dikerjakan.
          </p>
          <ul className="mt-8 border-t border-line">
            {banding.map((x, i) => (
              <li key={x.slug} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => {
                    setIdx(i);
                    setPos(50);
                  }}
                  className="group flex min-h-13 w-full items-center gap-3 py-2 text-left text-muted transition hover:text-foreground aria-pressed:font-semibold aria-pressed:text-foreground"
                >
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{x.name}</span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="size-3.5 shrink-0 text-accent-text opacity-0 transition group-aria-pressed:opacity-100"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure className="reveal min-w-0">
          <div
            className={`relative mx-auto w-full overflow-hidden rounded-xl bg-surface-2 select-none ${b.slug === 'wardrobe' ? 'aspect-square max-w-[40rem]' : b.slug === 'backdrop' ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
          >
            <Image
              key={`${b.slug}-b`}
              src={`/banding/${b.slug}-b.webp`}
              alt={`${b.name}: ${b.b.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 55vw, 94vw"
              className="object-cover"
            />
            <Image
              key={`${b.slug}-a`}
              src={`/banding/${b.slug}-a.webp`}
              alt={`${b.name}: ${b.a.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 55vw, 94vw"
              className="object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />
            <span className={`${label} left-3`}>{b.a}</span>
            <span className={`${label} right-3`}>{b.b}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`Geser untuk membandingkan ${b.a.toLowerCase()} dan ${b.b.toLowerCase()}`}
              className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.15)] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-gold"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-[#1d2420] shadow-lg">
                <FontAwesomeIcon icon={faLeftRight} className="size-4" />
              </span>
            </span>
          </div>
          <figcaption className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span className="text-muted">{b.text}</span>
            <a
              href={`#proyek-${b.proyek}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-accent-text hover:underline"
            >
              Lihat proyeknya
              <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
