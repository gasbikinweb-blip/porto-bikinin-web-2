'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type PointerEvent } from 'react';
import { ArrowIcon, WhatsAppIcon } from './icons';

export type Pasangan = { slug: string; nama: string; label: string; desain: string; jadi: string; thumb: string; posDesain: string; posJadi: string };

const label = 'pointer-events-none absolute top-4 rounded-md bg-black/65 px-3 py-1.5 leading-tight font-bold text-white';

export function GeserDesain({ pasangan, wa }: { pasangan: Pasangan[]; wa: string }) {
  const [aktif, setAktif] = useState(0);
  // Posisi garis dalam persen; kiri = gambar desain, kanan = hasil jadi
  const [posisi, setPosisi] = useState(50);
  const [disentuh, setDisentuh] = useState(false);
  const p = pasangan[aktif]!;

  const geser = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setDisentuh(true);
    setPosisi(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="grid grid-cols-1 lebar:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lebar:grid-rows-[1fr_auto]">
      <div className="tepi-kiri pt-8 pr-4 pb-7 sm:pt-12 lebar:self-center lebar:py-6 lebar:pr-10 xl:pr-16">
        <h1 className="max-w-[11ch] font-display text-[clamp(2.4rem,1.2rem+5vw,6.2rem)] leading-[1] [@media(max-height:520px)]:text-[2.6rem] text-balance">Digambar dulu, baru dibuat.</h1>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
          REF Furniture membuat kitchen set, lemari, kamar, dan interior tempat usaha sesuai ukuran ruang Anda. Desain 3D gratis, jadi hasilnya sudah terbayang sejak awal.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-2.5 rounded-lg bg-accent px-5 py-2 text-lg leading-tight font-bold text-accent-ink transition hover:brightness-110">
            <WhatsAppIcon className="size-6 shrink-0" /> Minta desain gratis<span className="sr-only"> (tab baru)</span>
          </a>
          <Link href="/proyek" className="inline-flex min-h-13 items-center rounded-lg border border-foreground/30 px-5 py-2 text-lg leading-tight font-bold transition hover:border-foreground">
            Lihat proyek
          </Link>
        </div>
      </div>

      {/* Foto geser */}
      <div
        className={`relative aspect-[4/4.6] max-h-[80svh] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-ink select-none lebar:row-span-2 lebar:aspect-auto lebar:h-full lebar:max-h-none lebar:min-h-[clamp(15rem,calc(100svh-4.5rem),60rem)] ${disentuh ? '' : 'geser-awal'}`}
        style={{ '--geser': `${posisi}%` } as React.CSSProperties}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          geser(e);
        }}
        onPointerMove={(e) => e.buttons > 0 && geser(e)}
      >
        <Image key={p.jadi} src={p.jadi} alt={`Hasil jadi ${p.nama}`} fill priority sizes="(min-width: 1024px) 55vw, 100vw" draggable={false} className="object-cover" style={{ objectPosition: p.posJadi }} />
        <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--geser))_0_0)]">
          <Image key={p.desain} src={p.desain} alt={`Gambar desain ${p.nama}`} fill priority sizes="(min-width: 1024px) 55vw, 100vw" draggable={false} className="object-cover" style={{ objectPosition: p.posDesain }} />
          <span className={`${label} left-4`}>Gambar desain</span>
        </div>
        <div className="absolute inset-0 [clip-path:inset(0_0_0_var(--geser))]">
          <span className={`${label} right-4`}>Hasil jadi</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(posisi)}
          onChange={(e) => {
            setDisentuh(true);
            setPosisi(Number(e.target.value));
          }}
          aria-label="Geser untuk membandingkan gambar desain dan hasil jadi"
          className="peer pointer-events-none absolute inset-x-0 top-1/2 w-full opacity-0"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--geser)] w-1 -translate-x-1/2 bg-white" />
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-[var(--geser)] flex size-14 -translate-1/2 items-center justify-center gap-0.5 rounded-full bg-white text-[#2a1d14] shadow-lg peer-focus-visible:outline-4 peer-focus-visible:outline-accent">
          <ArrowIcon dir="left" className="size-5" />
          <ArrowIcon className="size-5" />
        </span>
      </div>

      {/* Pilihan proyek */}
      <div className="tepi-kiri pt-5 pr-4 pb-8 lebar:pt-0 lebar:pr-10 xl:pr-16">
        <p className="font-bold">Geser fotonya, lalu coba ruang lain</p>
        <div className="mt-3 grid max-w-[34rem] grid-cols-3 gap-2 sm:gap-3">
          {pasangan.map((x, i) => (
            <button
              key={x.slug}
              type="button"
              aria-pressed={i === aktif}
              onClick={() => {
                setAktif(i);
                setPosisi(50);
              }}
              className="group min-w-0 text-left"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg ring-accent transition group-aria-pressed:ring-3">
                <Image src={x.thumb} alt="" fill sizes="160px" className="object-cover" />
              </span>
              <span className="mt-1.5 block text-[0.95rem] leading-tight text-muted [overflow-wrap:anywhere] group-aria-pressed:font-bold group-aria-pressed:text-foreground">{x.label}</span>
            </button>
          ))}
        </div>
        <a href={`/proyek#produk-${p.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-accent-text hover:underline">
          Buka {p.nama} <ArrowIcon className="size-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}
