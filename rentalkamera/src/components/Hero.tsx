'use client';

// Beranda: pengunjung memutar bukaan lensa. Latar foto ikut blur atau tajam, lalu paket dan harganya mengikuti.
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Bilah } from './Iris';
import { grup, hargaMulai, rupiah } from '@/data/rental';

// Shutter mengikuti bukaan supaya terang fotonya tetap, seperti di kamera sungguhan
const stop = [
  { f: '1.8', shutter: '1/2000', kata: 'Latar blur halus, kameranya menonjol.' },
  { f: '2.8', shutter: '1/800', kata: 'Latar masih lembut, bentuk pohon mulai terlihat.' },
  { f: '4', shutter: '1/400', kata: 'Danau dan bukit mulai terbaca.' },
  { f: '5.6', shutter: '1/200', kata: 'Subjek dan suasananya sama-sama terlihat.' },
  { f: '8', shutter: '1/100', kata: 'Hampir semua bagian tajam, pas untuk pemandangan.' },
  { f: '11', shutter: '1/50', kata: 'Tajam dari depan sampai ke bukit di belakang.' },
] as const;

const bukaan = (i: number) => 1 - i * 0.17;

export function Hero() {
  const [i, setI] = useState(0);
  const [siap, setSiap] = useState(false);
  const [buka, setBuka] = useState(bukaan(0));
  const terakhir = useRef(bukaan(0));

  // Bilah lensa bergerak halus ke bukaan yang dipilih
  useEffect(() => {
    const dari = terakhir.current;
    const ke = bukaan(i);
    if (dari === ke) return;
    const lama = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 260;
    const mulai = performance.now();
    let id = requestAnimationFrame(function gerak(t) {
      const p = Math.min(1, Math.max(0, (t - mulai) / lama));
      terakhir.current = dari + (ke - dari) * (1 - (1 - p) ** 3);
      setBuka(terakhir.current);
      if (p < 1) id = requestAnimationFrame(gerak);
    });
    return () => cancelAnimationFrame(id);
  }, [i]);

  // Latar bukaan lain baru diunduh setelah halaman selesai dimuat
  useEffect(() => {
    const muat = () => setSiap(true);
    if (document.readyState === 'complete') {
      const id = setTimeout(muat, 200);
      return () => clearTimeout(id);
    }
    window.addEventListener('load', muat, { once: true });
    return () => window.removeEventListener('load', muat);
  }, []);

  const s = stop[i]!;
  // Lensa kit paling lebar f/3.5, jadi f/1.8 dan f/2.8 hanya bisa dengan lensa fix
  const g = i < 2 ? 'bokeh' : 'murah';

  return (
    <section className="wrap grid items-start lg:items-center gap-x-12 gap-y-8 pt-6 pb-16 lebar:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lebar:py-10 xl:gap-x-20">
      <div className="min-w-0">
        <h1 className="font-display text-[clamp(1.9rem,1.1rem+3.4vw,4.1rem)] leading-[1.04] font-bold text-balance">
          Sewa kamera di Kulon Progo mulai {rupiah(hargaMulai('murah'))}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Canon dan Fujifilm, sudah dengan lensa, dua baterai, charger, memori, dan tas. Bingung pilih lensa? Putar cincinnya dan lihat bedanya di foto.
        </p>
        <div className="mt-7 flex flex-wrap gap-3 max-lg:hidden">
          <Link href={`/booking?paket=${g}`} className="tombol tombol-utama">Booking {grup[g].nama}</Link>
          <Link href="/kamera" className="tombol tombol-garis">Lihat semua harga</Link>
        </div>
      </div>

      <div className="min-w-0 lebar:row-span-2">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl bg-[#5d7480] lebar:aspect-auto lebar:h-[min(calc(100dvh-8rem),52rem)] lebar:min-h-72">
          {stop.map((x, n) =>
            n === 0 || siap ? (
              <Image
                key={x.f}
                src={`/hero/latar-${x.f}.webp`}
                alt=""
                fill
                priority={n === 0}
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[50%_62%] transition-opacity duration-300"
                style={{ opacity: n <= i ? 1 : 0 }}
              />
            ) : null,
          )}
          <Image src="/hero/kamera.webp" alt="Tangan memegang Canon 700D di tepi danau" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-[50%_62%]" />
          <span aria-hidden="true" className="bidik absolute inset-4 bottom-16 text-white/90 sm:inset-6 sm:bottom-18" />
          <p aria-hidden="true" className="font-display absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-ink px-5 py-3 text-[0.95rem] font-medium tracking-wide text-[#a9f0dc] tabular-nums sm:px-7">
            <span>{s.shutter}</span>
            <span>F{s.f}</span>
            <span>ISO 100</span>
            <span className="max-[420px]:hidden">EOS 700D</span>
          </p>
        </div>
      </div>

      <div className="min-w-0 self-start">
        <div className="flex flex-wrap items-center gap-5 min-[280px]:flex-nowrap">
          <svg viewBox="-51 -51 102 102" aria-hidden="true" className="size-24 shrink-0 sm:size-28">
            <Bilah buka={buka} />
          </svg>
          <div aria-live="polite" className="min-w-0">
            <p className="font-display text-2xl leading-tight font-bold">
              {grup[g].nama}
              <span className="block text-[1.05rem] font-medium text-muted">mulai {rupiah(hargaMulai(g))} per 6 jam</span>
            </p>
            <p className="mt-2 min-h-[2.8em] leading-snug">{s.kata}</p>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={5}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label="Bukaan lensa"
          aria-valuetext={`f/${s.f}, ${grup[g].nama}`}
          className="cincin mt-5"
        />
        <div className="mt-1 flex justify-between">
          {stop.map((x, n) => (
            <button key={x.f} type="button" tabIndex={-1} onClick={() => setI(n)} className={`font-display min-h-11 w-[2.75rem] text-center tabular-nums ${n === i ? 'font-bold text-accent-text' : 'text-muted hover:text-foreground'}`}>
              <span className="sr-only">Bukaan f/</span>{x.f}
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-3 min-[420px]:grid-cols-2 lg:hidden">
          <Link href={`/booking?paket=${g}`} className="tombol tombol-utama">Booking {grup[g].nama}</Link>
          <Link href="/kamera" className="tombol tombol-garis">Lihat semua harga</Link>
        </div>
      </div>
    </section>
  );
}
