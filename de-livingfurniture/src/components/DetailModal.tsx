'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

// Kerangka modal detail (koleksi & proses): galeri di kiri (sticky di layar lebar), info di kanan.
// Satu area scroll saja, tombol tutup selalu terlihat, Esc / klik latar menutup, panah kiri-kanan ganti foto.
import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';

// Putar dengan suara. Bila browser menolak (halaman dibuka lewat link, belum ada sentuhan), putar tanpa suara dulu;
// pengunjung bisa menyalakannya dari tombol speaker di video.
function putar(v: HTMLVideoElement | null) {
  if (!v) return;
  v.play().catch((e: DOMException) => {
    if (e.name !== 'NotAllowedError') return;
    v.muted = true;
    v.play().catch(() => {});
  });
}

export type ModalImage = {
  src: string;
  thumb: string;
  alt: string;
  badge?: string;
  video?: boolean;
};

export function DetailModal({
  open,
  onClose,
  images,
  initial = 0,
  labelledBy,
  portrait = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  images: readonly ModalImage[];
  initial?: number;
  labelledBy: string;
  /** Foto potret/poster: ditampilkan utuh (contain) tanpa terpotong */
  portrait?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [idx, setIdx] = useState(initial);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.scrollTop = 0;
      document.documentElement.style.overflow = 'hidden';
    } else if (!open && d.open) d.close();
    // Modal bisa hilang karena alamatnya berubah, tanpa sempat ditutup
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const n = images.length;
  const img = images[idx] ?? images[0];
  const go = (step: number) => setIdx((i) => (i + step + n) % n);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === 'INPUT') return;
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      aria-labelledby={labelledBy}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain bg-background p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[fade-in_.25s_ease] md:m-auto md:h-auto md:max-h-[92dvh] md:w-[min(76rem,calc(100%-3rem))] md:rounded-xl"
    >
      {open && img && (
        <>
          {/* Tombol tutup menempel di pojok kanan atas selama di-scroll */}
          <div className="pointer-events-none sticky top-0 z-20 flex h-0 justify-end">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="pointer-events-auto mt-3 mr-3 grid size-11 place-items-center rounded-full bg-background/90 shadow-md ring-1 ring-line backdrop-blur transition hover:bg-surface-2 sm:mt-4 sm:mr-4"
            >
              <span className="sr-only">Tutup</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            {/* Galeri */}
            <div className="min-w-0 p-3 sm:p-4 md:sticky md:top-0 md:self-start md:p-5 md:pr-0">
              <div
                className={`relative overflow-hidden rounded-lg bg-surface-2 ${portrait ? 'aspect-[4/5] md:aspect-auto md:h-[min(68dvh,46rem)]' : 'aspect-[4/3]'}`}
              >
                {img.video ? (
                  <video
                    key={img.src}
                    src={img.src}
                    poster={img.thumb}
                    ref={putar}
                    controls
                    playsInline
                    aria-label={img.alt}
                    className="fade-swap absolute inset-0 size-full bg-black object-contain"
                  />
                ) : (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={`fade-swap ${portrait ? 'object-contain' : 'object-cover'}`}
                  />
                )}
                <span
                  className={`absolute left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur ${img.video ? 'top-3' : 'bottom-3'}`}
                >
                  {img.badge ? `${img.badge} · ` : ''}
                  {idx + 1}/{n}
                </span>
                {n > 1 && (
                  <div
                    className={`absolute right-3 flex gap-2 ${img.video ? 'bottom-20' : 'bottom-3'}`}
                  >
                    {[-1, 1].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => go(s)}
                        className="grid size-10 place-items-center rounded-full bg-white/90 text-[#15211c] shadow transition hover:bg-white sm:size-11"
                      >
                        <span className="sr-only">
                          {s < 0 ? 'Foto sebelumnya' : 'Foto berikutnya'}
                        </span>
                        <svg
                          viewBox="0 0 16 16"
                          aria-hidden="true"
                          className={`size-4 ${s < 0 ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {n > 1 && (
                <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto p-1 md:mx-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(4.25rem,1fr))] md:overflow-visible md:p-0">
                  {images.map((im, i) => (
                    <button
                      key={im.src}
                      type="button"
                      aria-pressed={i === idx}
                      onClick={() => setIdx(i)}
                      ref={
                        i === idx
                          ? (el) => el?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
                          : undefined
                      }
                      className={`relative aspect-square w-14 shrink-0 overflow-hidden rounded-xl ring-2 md:w-auto ring-offset-2 ring-offset-background transition ${
                        i === idx ? 'ring-accent' : 'opacity-60 ring-transparent hover:opacity-100'
                      }`}
                    >
                      <Image src={im.thumb} alt="" fill sizes="72px" className="object-cover" />
                      {im.video && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 grid place-items-center bg-black/30 text-xs text-white"
                        >
                          <FontAwesomeIcon icon={faPlay} className="size-3" />
                        </span>
                      )}
                      <span className="sr-only">
                        Lihat {im.video ? 'video' : 'foto'} {i + 1}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="min-w-0 px-5 pt-3 pb-8 sm:px-8 md:pt-8 md:pr-16 lg:px-10 lg:pr-20">
              {children}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
