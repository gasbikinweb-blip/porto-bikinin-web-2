'use client';

// Video workshop: diputar tanpa suara saat terlihat, tombol speaker menyalakan suaranya.
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVolumeHigh, faVolumeXmark } from '@fortawesome/free-solid-svg-icons';
import { stories } from '@/data/stories';

type Props = { slug: string; judul: string; saatKlik?: () => void; className?: string };

export function LazyVideo({ slug, judul, saatKlik, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [senyap, setSenyap] = useState(true);
  const bersuara = stories.find((s) => s.slug === slug)?.sound;

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e?.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Hanya satu video yang bersuara
  useEffect(() => {
    const lain = (e: Event) => {
      const v = ref.current;
      if (v && (e as CustomEvent<HTMLVideoElement | null>).detail !== v) {
        v.muted = true;
        setSenyap(true);
      }
    };
    window.addEventListener('reel-sound', lain);
    return () => window.removeEventListener('reel-sound', lain);
  }, []);

  const suara = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setSenyap(v.muted);
    if (!v.muted) {
      window.dispatchEvent(new CustomEvent('reel-sound', { detail: v }));
      v.play().catch(() => {});
    }
  };

  return (
    <div className={`bantal relative aspect-[9/16] overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        src={`/video/${slug}.mp4`}
        poster={`/video/${slug}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Video: ${judul}`}
        className="absolute inset-0 size-full object-cover"
      />
      {saatKlik && (
        <button
          type="button"
          onClick={saatKlik}
          aria-label={`Putar layar penuh: ${judul}`}
          className="absolute inset-0 cursor-zoom-in"
        />
      )}
      {bersuara && (
        <button
          type="button"
          onClick={suara}
          aria-pressed={!senyap}
          aria-label={`${senyap ? 'Nyalakan' : 'Matikan'} suara: ${judul}`}
          className="absolute right-2 bottom-2 grid size-11 place-items-center rounded-xl bg-black/70 text-white transition hover:bg-black aria-pressed:bg-emas aria-pressed:text-black"
        >
          <FontAwesomeIcon icon={senyap ? faVolumeXmark : faVolumeHigh} className="size-4" />
        </button>
      )}
    </div>
  );
}
