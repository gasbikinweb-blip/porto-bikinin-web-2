'use client';

// Satu proyek taman, empat sudut: saat dibangun dan sesudah jadi; digeser dengan jari, mouse, atau tombol panah.
import Image from 'next/image';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faLeftRight } from '@fortawesome/free-solid-svg-icons';

const pasang = [
  {
    id: 'gapura',
    nama: 'Gapura',
    teks: 'Tiang polos dilapis batu alam, lampu dinding dipasang, dan pagarnya ditanami.',
  },
  {
    id: 'gazebo',
    nama: 'Gazebo',
    teks: 'Rangka besi dan pagar ukirnya dirakit di tempat, lalu diberi lantai kayu dan atap.',
  },
  {
    id: 'taman',
    nama: 'Taman',
    teks: 'Lahan yang penuh bahan bangunan berubah jadi rumput, tanaman, dan dinding batu alam.',
  },
  {
    id: 'gerbang',
    nama: 'Gerbang',
    teks: 'Dari dalam halaman: gerbang besi terpasang dan lantainya selesai.',
  },
] as const;
const label = 'absolute bottom-3 rounded-lg bg-black/70 px-3 py-1.5 text-[0.92rem] text-white';

export function BandingSection() {
  const [v, setV] = useState(50);
  const [ke, setKe] = useState(0);
  const p = pasang[ke]!;
  return (
    <section aria-labelledby="banding-judul" className="wrap py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[44rem] overflow-hidden rounded-lg bg-surface-2 select-none has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
          <Image
            src={`/banding/${p.id}-jadi.webp`}
            alt={`${p.nama} setelah selesai`}
            fill
            sizes="(min-width: 1024px) 50vw, 92vw"
            className="object-cover"
          />
          <span
            className={`${label} right-3 transition-opacity ${v > 78 ? 'opacity-0' : ''}`}
            aria-hidden="true"
          >
            Sesudah jadi
          </span>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
            <Image
              src={`/banding/${p.id}-dibangun.webp`}
              alt={`${p.nama} yang sama saat masih dikerjakan`}
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="object-cover"
            />
            <span className={`${label} left-3`} aria-hidden="true">
              Saat dibangun
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
            style={{ left: `${v}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-[#a5122a] shadow-lg">
              <FontAwesomeIcon icon={faLeftRight} className="size-4" />
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            aria-label="Geser untuk membandingkan saat dibangun dan sesudah jadi"
            className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
        <div>
          <h2 id="banding-judul" className="h-section">
            Tempat yang sama, sebelum dan sesudah
          </h2>
          <div role="group" aria-label="Pilih bagian" className="mt-7 flex flex-wrap gap-2">
            {pasang.map((x, i) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={i === ke}
                onClick={() => {
                  setKe(i);
                  setV(50);
                }}
                className="min-h-12 rounded-lg border border-line bg-surface px-5 font-semibold transition hover:border-foreground aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
              >
                {x.nama}
              </button>
            ))}
          </div>
          <p
            aria-live="polite"
            className="mt-5 max-w-lg text-[1.08rem] leading-relaxed text-muted lg:min-h-[5.5rem]"
          >
            {p.teks} Geser fotonya untuk melihat bedanya.
          </p>
          <a
            href="#proyek-taman-gapura-jawa"
            className="mt-6 inline-flex min-h-12 items-center gap-2.5 text-lg font-semibold text-accent-text hover:underline"
          >
            Lihat video prosesnya
            <FontAwesomeIcon icon={faArrowRight} className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
