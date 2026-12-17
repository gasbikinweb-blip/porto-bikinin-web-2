'use client';

// Sorotan Instagram (fasad, arsitektur, interior, animasi, dll) sebagai kartu besar. Klik = pop-up detail
// dengan galeri di kiri dan penjelasan di kanan, sama seperti detail produk.
import Image from 'next/image';
import { useState } from 'react';
import { StoryModal } from './StoryModal';
import { sorotan } from '@/data/beranda';

export function SorotanSection() {
  const [open, setOpen] = useState<string | null>(null);
  const cur = sorotan.find((s) => s.slug === open) ?? null;

  return (
    <section id="sorotan" className="bg-surface-2/60">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="eyebrow" data-n="05">
              Sorotan
            </p>
            <h2 className="h-section mt-4">Fasad, interior, animasi, dan catatan arsitektur</h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-muted">
            Kumpulan foto dan video dari sorotan Instagram kami. Tekan kartu untuk melihat foto,
            video, dan penjelasannya.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {sorotan.map((s) => {
            const cover = s.items.find((i) => i.type === 'image') ?? s.items[0]!;
            const nVid = s.items.filter((i) => i.type === 'video').length;
            return (
              <li key={s.slug} className="reveal">
                <button
                  type="button"
                  onClick={() => setOpen(s.slug)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] bg-surface text-left ring-1 ring-line transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-surface-2">
                    <Image
                      src={cover.poster}
                      alt=""
                      fill
                      sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 480px) 46vw, 92vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-sm text-white backdrop-blur">
                      {[
                        s.items.length - nVid && `${s.items.length - nVid} foto`,
                        nVid && `${nVid} video`,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-sm font-semibold tracking-[0.14em] text-accent-text uppercase">
                      {s.name}
                    </span>
                    <span className="mt-1.5 font-display text-[1.35rem] leading-snug">
                      {s.title}
                    </span>
                    <span className="mt-2 line-clamp-3 text-[0.98rem] leading-relaxed text-muted">
                      {s.text}
                    </span>
                    <span className="mt-auto pt-4 text-base font-semibold text-accent-text">
                      Lihat detail →
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <StoryModal story={cur} start={0} onClose={() => setOpen(null)} />
    </section>
  );
}
