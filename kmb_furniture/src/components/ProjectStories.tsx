'use client';

// Semua video workshop dari Instagram, bisa disaring per kategori dan diputar layar penuh.
import { useState } from 'react';
import { categories } from '@/data/products';
import { stories, type Story } from '@/data/stories';
import { LazyVideo } from './LazyVideo';
import { VideoLightbox } from './VideoLightbox';

export function ProjectStories() {
  const [saring, setSaring] = useState<Story['category'] | null>(null);
  const [buka, setBuka] = useState<number | null>(null);
  const daftar = stories.filter((s) => !saring || s.category === saring);
  const opsi = [
    { id: null, nama: 'Semua', n: stories.length },
    ...[
      ...categories,
      { slug: 'proses' as const, name: 'Di workshop' },
      { slug: 'kirim' as const, name: 'Pengiriman' },
    ].map((c) => ({
      id: c.slug,
      nama: c.name,
      n: stories.filter((s) => s.category === c.slug).length,
    })),
  ];
  return (
    <>
      <div role="group" aria-label="Saring video" className="flex flex-wrap gap-2">
        {opsi.map((o) => (
          <button
            key={o.nama}
            type="button"
            aria-pressed={saring === o.id}
            onClick={() => setSaring(o.id)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3.5 text-left leading-tight font-semibold transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[219px]:px-2"
          >
            {o.nama} <span className="font-normal opacity-70">{o.n}</span>
          </button>
        ))}
      </div>
      <ul
        key={saring}
        tabIndex={0}
        aria-label="Daftar video"
        className="mt-7 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-color:var(--muted)_transparent] [scrollbar-width:thin]"
      >
        {daftar.map((s, i) => (
          <li key={s.slug} className="w-[min(66vw,14.5rem)] shrink-0 snap-start">
            <LazyVideo slug={s.slug} judul={s.title} saatKlik={() => setBuka(i)} />
            {s.category === 'proses' || s.category === 'kirim' ? (
              <p className="mt-2 min-h-11 py-2.5 leading-snug font-semibold">{s.title}</p>
            ) : (
              <a
                href={`#produk-${s.slug}`}
                className="mt-2 inline-flex min-h-11 items-center leading-snug font-semibold underline decoration-transparent underline-offset-4 hover:decoration-accent"
              >
                {s.title}
              </a>
            )}
          </li>
        ))}
      </ul>
      <VideoLightbox
        items={daftar.map((s) => ({
          src: `/video/${s.slug}.mp4`,
          poster: `/video/${s.slug}.webp`,
          title: s.title,
        }))}
        index={buka}
        onIndex={setBuka}
      />
    </>
  );
}
