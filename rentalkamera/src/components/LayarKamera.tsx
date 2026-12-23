'use client';

// Contoh hasil foto dilihat lewat layar belakang kameranya. Pilih kamera, lalu tombol di badan kamera mengganti fotonya.
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Lingkar } from './Coretan';
import { hargaKamera, hasil, rupiah } from '@/data/rental';

export function LayarKamera() {
  const [k, setK] = useState(0);
  const [n, setN] = useState(0);
  const sentuh = useRef<number | null>(null);
  const strip = hasil[k]!;
  const jumlah = strip.foto.length;
  const foto = strip.foto[n]!;
  const geser = (x: number) => setN((n + x + jumlah) % jumlah);

  return (
    <div className="wrap adegan grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      <div>
        <h2 className="a-naik h-section">Dipotret dengan kamera yang sama</h2>
        <p className="a-naik mt-4 max-w-xl text-lg leading-relaxed text-[#e9f3f4]/80">Pilih kameranya, lalu tekan tombol panah di badan kamera untuk melihat hasil fotonya.</p>
        <div role="group" aria-label="Pilih kamera" className="mt-7 grid max-w-xl grid-cols-2 gap-3">
          {hasil.map((h, i) => (
            <button
              key={h.unit}
              type="button"
              aria-pressed={k === i}
              onClick={() => { setK(i); setN(0); }}
              className="group relative rounded-2xl px-2 pt-3 pb-4 text-center leading-snug opacity-75 transition-opacity hover:opacity-100 aria-pressed:opacity-100"
            >
              <span className="relative mx-auto grid h-32 max-w-44 place-items-center">
                <span aria-hidden="true" className="absolute inset-x-3 inset-y-4 rounded-[50%] bg-[#d5e6ea]/25 blur-xl" />
                <Image src={`/unit/${h.unit}.webp`} alt="" width={320} height={280} className="relative max-h-26 w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1" />
                {k === i && <Lingkar className="lingkar-pilih inset-0 size-full text-[#ffd23f]" />}
              </span>
              <span className="mt-2 block text-[1.1rem] font-black">{h.kamera}</span>
              <span className="block text-[#e9f3f4]/85">mulai {rupiah(hargaKamera(h.unit))}</span>
            </button>
          ))}
        </div>
        <Link href={`/booking?unit=murah-${strip.unit}&durasi=6`} className="tombol tombol-utama mt-6">Sewa {strip.kamera}</Link>
      </div>

      <div className="a-lempar min-w-0">
        <div role="group" aria-label={`Layar ${strip.kamera}`} className={`badan-kamera ${strip.unit === 'xa10' ? 'badan-perak' : ''}`}>
          <span aria-hidden="true" className="badan-atas"><i /><i /><i /></span>
          <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_8.5rem] sm:gap-6">
            <div
              className="layar-kamera relative grid touch-pan-y overflow-hidden rounded-md bg-black sm:grid-cols-[minmax(0,1.9fr)_minmax(8.5rem,1fr)]"
              onTouchStart={(e) => { sentuh.current = e.touches[0]?.clientX ?? null; }}
              onTouchEnd={(e) => {
                const jarak = (e.changedTouches[0]?.clientX ?? 0) - (sentuh.current ?? 0);
                if (sentuh.current !== null && Math.abs(jarak) > 40) geser(jarak < 0 ? 1 : -1);
                sentuh.current = null;
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image key={foto[0]} src={foto[0]} alt={foto[1]} width={800} height={1067} className="jepret size-full object-cover" />
              </div>
              <div aria-live="polite" className="flex min-w-0 flex-col justify-between gap-3 p-4 leading-snug text-[#e9f3f4] [overflow-wrap:anywhere]">
                <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-bold text-[#a9f0dc] tabular-nums"><span>{strip.kamera}</span><span>{n + 1}/{jumlah}</span></p>
                <p className="text-lg">{foto[1]}</p>
                <p className="spidol text-[#ffd23f] sm:max-xl:!text-[1.2rem]">foto: {strip.oleh}</p>
              </div>
            </div>
            <div className="tombol-arah mx-auto">
              <button type="button" onClick={() => geser(-1)} aria-label="Foto sebelumnya"><Segitiga /></button>
              <span aria-hidden="true" />
              <button type="button" onClick={() => geser(1)} aria-label="Foto berikutnya"><Segitiga balik /></button>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-black [--lubang:#e9f3f4]">
          <div aria-hidden="true" className="perforasi" />
          <ul className="grid grid-cols-5 gap-1.5 px-1.5 sm:gap-2.5 sm:px-2.5">
            {strip.foto.map(([src, alt], i) => (
              <li key={src} className="relative">
                <button type="button" onClick={() => setN(i)} aria-label={`Foto ${i + 1}: ${alt}`} aria-current={n === i} className="block w-full opacity-60 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100">
                  <Image src={src} alt="" width={800} height={1067} className="aspect-square w-full object-cover" />
                </button>
                {n === i && <Lingkar className="lingkar-pilih -inset-x-[4%] -inset-y-[6%] z-10 h-[112%] w-[108%] text-[#ffd23f]" />}
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="perforasi" />
        </div>
      </div>
    </div>
  );
}

const Segitiga = ({ balik }: { balik?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${balik ? 'rotate-180' : ''}`}><path fill="currentColor" d="M14 3v14L4 10Z" /></svg>
);
