'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faExpand } from '@fortawesome/free-solid-svg-icons';

export type Slide = { slug: string; name: string; place: string; src: string };

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  // Foto dimuat bertahap: slide aktif + berikutnya saja
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  const go = useCallback(
    (k: number) => {
      const to = (k + n) % n;
      setI(to);
      setSeen((p) => new Set([...p, to, (to + 1) % n]));
    },
    [n],
  );

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  const s = slides[i]!;
  const tombol =
    'grid size-11 shrink-0 place-items-center rounded-full border border-line transition hover:border-foreground';

  return (
    <div
      className="min-w-0 lg:ml-auto lg:w-full lg:max-w-[min(100%,max(22rem,calc((min(100svh,64rem)-12rem)*0.8)))]"
      role="group"
      aria-roledescription="carousel"
      aria-label="Proyek pilihan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <a
        href={`#proyek-${s.slug}`}
        aria-label={`Lihat proyek ${s.name}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-surface-2 sm:aspect-[16/11] lg:aspect-[4/5]"
      >
        {slides.map(
          (x, k) =>
            seen.has(k) && (
              <Image
                key={x.slug}
                src={x.src}
                alt=""
                fill
                priority={k === 0}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={`object-cover transition-opacity duration-1000 ${k === i ? 'opacity-100' : 'opacity-0'}`}
              />
            ),
        )}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-lg bg-black/55 text-white transition group-hover:bg-black/75"
        >
          <FontAwesomeIcon icon={faExpand} className="size-4" />
        </span>
      </a>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => go(i - 1)} aria-label="Sebelumnya" className={tombol}>
          <FontAwesomeIcon icon={faArrowLeft} className="size-4" />
        </button>
        <button type="button" onClick={() => go(i + 1)} aria-label="Berikutnya" className={tombol}>
          <FontAwesomeIcon icon={faArrowRight} className="size-4" />
        </button>
        <p className="min-w-0 flex-1 pl-2">
          <span className="block font-medium [overflow-wrap:anywhere]">{s.name}</span>
          <span className="block text-sm text-muted">{s.place}</span>
        </p>
      </div>
    </div>
  );
}
