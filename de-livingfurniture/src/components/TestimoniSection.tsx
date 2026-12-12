'use client';

// Testimoni: tangkapan layar chat & bukti transfer pelanggan dari sorotan Instagram.
// Ditampilkan apa adanya seperti di sorotan Instagram @de.livingfurniture (Testi & Payment).
import Image from 'next/image';
import { useState } from 'react';
import { DetailModal } from './DetailModal';
import { testimoni } from '@/data/delf';
import { site } from '@/data/delf';

export function TestimoniSection() {
  const [open, setOpen] = useState<number | null>(null);
  const images = testimoni.map((t, i) => ({ src: t.src, thumb: t.poster, video: t.type === 'video', alt: `Testimoni pelanggan ${i + 1}` }));

  return (
    <section id="testimoni" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-14">
        <div>
          <p className="eyebrow">Testimoni</p>
          <h2 className="h-section mt-4">
            Dipercaya pelanggan, <em className="text-accent-text">dari chat sampai lunas</em>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Ini sebagian testimoni dan bukti pembayaran pelanggan, diambil langsung dari sorotan Instagram @de.livingfurniture. Tekan salah satu
            untuk melihat lebih jelas.
          </p>
          <dl className="mt-8 grid grid-cols-1 gap-4 min-[340px]:grid-cols-2">
            <div className="rounded-2xl bg-surface p-5 ring-1 ring-line">
              <dt className="text-sm text-muted">Bukti di sorotan</dt>
              <dd className="mt-1 font-display text-4xl text-accent-text">{testimoni.length}</dd>
            </div>
            <div className="rounded-2xl bg-surface p-5 ring-1 ring-line">
              <dt className="text-sm text-muted">Lihat semuanya</dt>
              <dd className="mt-2">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-accent-text hover:underline">
                  Instagram ↗<span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Tumpukan tangkapan layar yang bergeser */}
        <div className="relative min-w-0">
          <ul className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-3 lg:mx-0 lg:px-0">
            {testimoni.map((t, i) => (
              <li key={t.src} className="w-[58vw] max-w-[14rem] shrink-0 snap-start sm:w-[34vw] lg:w-[11.5rem] 2xl:w-[14rem]">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[1.25rem] bg-surface-2 shadow-lg ring-1 shadow-black/5 ring-line"
                >
                  <Image src={t.poster} alt={`Testimoni pelanggan ${i + 1}`} fill sizes="14rem" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-x-2 bottom-2 rounded-full bg-black/60 px-3 py-1.5 text-center text-xs font-medium text-white backdrop-blur">
                    {t.type === 'video' ? '▶ Video' : 'Chat & bukti'} {i + 1}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Geser ke samping untuk melihat lainnya →</p>
        </div>
      </div>

      <DetailModal key={open ?? 'tutup'} open={open !== null} onClose={() => setOpen(null)} images={images} initial={open ?? 0} labelledBy="modal-testi" portrait>
        <p className="text-sm font-semibold tracking-[0.18em] text-accent-text uppercase">Testimoni</p>
        <h3 id="modal-testi" className="mt-3 font-display text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)] leading-tight font-medium">
          Percakapan & bukti dari pelanggan
        </h3>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          Tangkapan layar ini berasal dari sorotan &ldquo;Testi&rdquo; dan &ldquo;Payment&rdquo; di Instagram @de.livingfurniture. Geser atau tekan gambar kecil untuk melihat
          bukti lainnya.
        </p>
      </DetailModal>
    </section>
  );
}
