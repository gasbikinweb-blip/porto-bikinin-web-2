'use client';

// Video pilihan dari toko dan workshop; ditekan untuk layar penuh.
import { useState } from 'react';
import { getProduct } from '@/data/products';
import { stories } from '@/data/stories';
import { LazyVideo } from './LazyVideo';
import { VideoLightbox } from './VideoLightbox';

export function ProjectStories() {
  const [buka, setBuka] = useState<number | null>(null);
  return (
    <>
      <ul
        tabIndex={0}
        aria-label="Daftar video"
        className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-color:var(--muted)_transparent] [scrollbar-width:thin]"
      >
        {stories.map((s, i) => (
          <li key={s.slug} className="w-[min(66vw,14.5rem)] shrink-0 snap-start">
            <LazyVideo slug={s.slug} judul={s.title} saatKlik={() => setBuka(i)} />
            {getProduct(s.slug) ? (
              <a
                href={`#produk-${s.slug}`}
                className="mt-2 inline-flex min-h-11 items-center leading-snug font-semibold underline decoration-transparent underline-offset-4 hover:decoration-accent"
              >
                {s.title}
              </a>
            ) : (
              <p className="mt-2 min-h-11 py-2.5 leading-snug font-semibold">{s.title}</p>
            )}
          </li>
        ))}
      </ul>
      <VideoLightbox
        items={stories.map((s) => ({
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
