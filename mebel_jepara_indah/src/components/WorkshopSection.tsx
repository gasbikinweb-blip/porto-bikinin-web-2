'use client';

// Galeri proses kerja: tab Pengerjaan / Bahan / Packing & kirim. Satu video besar di depan, sisanya grid.
// Klik apa saja = pop-up detail dengan penjelasan.
import Image from 'next/image';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { StoryModal } from './StoryModal';
import { LazyVideo } from './LazyVideo';
import { workshop } from '@/data/mebel';

export function WorkshopSection() {
  const [tab, setTab] = useState(workshop[0]!.slug);
  const [open, setOpen] = useState<{ slug: string; i: number } | null>(null);
  const cur = workshop.find((w) => w.slug === tab) ?? workshop[0]!;
  const featured = cur.items.findIndex((it) => it.type === 'video');
  const fIdx = featured < 0 ? 0 : featured;
  const f = cur.items[fIdx];

  return (
    <section id="proses" className="bg-ink text-[#eef2f3]">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <h2 className="h-section">Lihat pengerjaannya</h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-[#eef2f3]/75">
            Cuplikan pengerjaan, barang yang sudah jadi, sampai pengiriman. Pilih tab, lalu tekan
            foto atau video untuk memperbesar.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Galeri proses kerja">
          {workshop.map((w) => (
            <button
              key={w.slug}
              type="button"
              role="tab"
              aria-selected={tab === w.slug}
              onClick={() => setTab(w.slug)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#eef2f3]/25 px-5 text-base font-semibold transition hover:border-gold aria-selected:border-gold aria-selected:bg-gold aria-selected:text-[#14212b]"
            >
              {w.name}
              <span className="text-sm opacity-70">{w.items.length}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6">
          {/* Sorotan utama */}
          {f && (
            <button
              type="button"
              onClick={() => setOpen({ slug: cur.slug, i: fIdx })}
              className="group relative block aspect-[4/5] overflow-hidden rounded-lg bg-ink-2 text-left sm:aspect-[16/12] lg:aspect-auto lg:min-h-[34rem]"
            >
              {f.type === 'video' ? (
                <LazyVideo
                  key={f.src}
                  src={f.src}
                  poster={f.poster}
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <Image
                  src={f.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-5 pt-24 sm:p-7 sm:pt-28">
                <span className="block font-display text-[clamp(1.4rem,1.1rem+1vw,2.1rem)] leading-tight text-white">
                  {cur.title}
                </span>
                <span className="mt-2 block max-w-xl text-[0.98rem] leading-relaxed text-white/80">
                  {cur.text}
                </span>
                <span className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#eef2f3] px-5 text-base font-semibold text-[#14212b] transition group-hover:bg-white">
                  <FontAwesomeIcon icon={faPlay} className="size-3.5" />{' '}
                  {f.type === 'video' ? 'Putar & lihat detail' : 'Lihat detail'}
                </span>
              </span>
            </button>
          )}

          <ul
            className={`grid grid-cols-2 gap-3 self-start ${cur.items.length > 3 ? 'sm:grid-cols-3' : ''}`}
          >
            {cur.items.map((it, i) =>
              i === fIdx ? null : (
                <li key={it.src}>
                  <button
                    type="button"
                    onClick={() => setOpen({ slug: cur.slug, i })}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-ink-2 ring-1 ring-[#eef2f3]/10"
                  >
                    <Image
                      src={it.poster}
                      alt={`${cur.name} ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    {it.type === 'video' && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2 left-2 grid size-9 place-items-center rounded-full bg-gold text-xs text-[#14212b] shadow"
                      >
                        <FontAwesomeIcon icon={faPlay} className="size-3" />
                      </span>
                    )}
                  </button>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
      <StoryModal
        story={open ? (workshop.find((w) => w.slug === open.slug) ?? null) : null}
        start={open?.i ?? 0}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
