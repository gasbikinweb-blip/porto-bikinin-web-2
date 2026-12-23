'use client';

// Beranda: satu layar penuh adalah jendela bidik. Pengunjung memutar bukaan lensa, seluruh latar ikut blur atau tajam,
// lalu paket dan harganya mengikuti. Saat halaman dibuka, cincinnya berputar sendiri sekali dari tajam ke blur.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Panah } from './Coretan';
import { Bilah } from './Iris';
import { grup, hargaMulai, rupiah } from '@/data/rental';

// Shutter mengikuti bukaan supaya terang fotonya tetap, seperti di kamera sungguhan
const stop = [
  { f: '1.8', shutter: '1/2000', kata: 'Latar larut jadi bulatan cahaya. Pas untuk potret dan wisuda.' },
  { f: '2.8', shutter: '1/800', kata: 'Latar masih lembut, bentuk pohon mulai terlihat.' },
  { f: '4', shutter: '1/400', kata: 'Danau dan bukit mulai terbaca.' },
  { f: '5.6', shutter: '1/200', kata: 'Subjek dan suasananya sama-sama terlihat.' },
  { f: '8', shutter: '1/100', kata: 'Hampir semua tajam. Pas untuk liburan dan acara.' },
  { f: '11', shutter: '1/50', kata: 'Tajam dari depan sampai bukit di belakang.' },
] as const;
const AKHIR = stop.length - 1;
const bukaan = (i: number) => 1 - i * 0.17;
const LEBAR = '(min-width: 1024px), ((min-width: 640px) and (max-height: 520px))';
const tataFoto = 'absolute top-[-20vw] left-[-10%] w-[126%] max-w-none lebar:inset-0 lebar:size-full lebar:object-cover lebar:object-right-bottom';

export function Hero() {
  const [i, setI] = useState<number>(AKHIR);
  const [siap, setSiap] = useState(false);
  const [buka, setBuka] = useState(bukaan(AKHIR));
  const terakhir = useRef(bukaan(AKHIR));
  const disentuh = useRef(false);
  const latar = useRef<HTMLDivElement>(null);

  const pilih = (n: number) => {
    disentuh.current = true;
    setI(n);
  };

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
      const id = setTimeout(muat, 100);
      return () => clearTimeout(id);
    }
    window.addEventListener('load', muat, { once: true });
    return () => window.removeEventListener('load', muat);
  }, []);

  // Demo sekali: dari f/11 ke f/1.8, berhenti kalau pengunjung sudah menyentuh cincinnya
  useEffect(() => {
    if (!siap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let batal = false;
    let id: ReturnType<typeof setTimeout>;
    const putar = (n: number) => {
      if (batal || disentuh.current || n < 0) return;
      setI(n);
      id = setTimeout(putar, 230, n - 1);
    };
    const foto = Array.from(latar.current?.querySelectorAll('img') ?? []);
    Promise.all(foto.map((x) => x.decode().catch(() => undefined))).then(() => {
      if (!batal) id = setTimeout(putar, 700, AKHIR - 1);
    });
    return () => {
      batal = true;
      clearTimeout(id);
    };
  }, [siap]);

  const s = stop[i]!;
  // Lensa kit paling lebar f/3.5, jadi f/1.8 dan f/2.8 hanya bisa dengan lensa fix
  const g = i < 2 ? 'bokeh' : 'murah';

  return (
    <section className="relative isolate overflow-hidden bg-[#0a1f29] text-white [--background:#0a1f29]">
      <div ref={latar} className="absolute inset-0 -z-10">
        {stop.map((x, n) =>
          n === AKHIR || siap ? (
            <picture key={x.f}>
              <source media={LEBAR} srcSet={`/hero/lebar-${x.f}.webp`} />
              <img src={`/hero/latar-${x.f}.webp`} alt="" fetchPriority={n === AKHIR ? 'high' : 'auto'} className={`${tataFoto} transition-opacity duration-300`} style={{ opacity: n <= i ? 1 : 0 }} />
            </picture>
          ) : null,
        )}
        <picture>
          <source media={LEBAR} srcSet="/hero/kamera-lebar.webp" />
          <img src="/hero/kamera.webp" alt="Tangan memegang Canon 700D di tepi danau" fetchPriority="high" className={tataFoto} />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(#0a1f29c4,#0a1f2980_30vw,transparent_46vw,transparent_76vw,#0a1f29_102vw)] lebar:bg-[linear-gradient(90deg,#0a1f29eb,#0a1f29d4_38%,transparent_66%)]" />
      </div>

      <div className="wrap flex flex-col pb-10 lebar:min-h-[min(calc(100dvh-4.5rem),60rem)] lebar:justify-center lebar:py-8">
        <h1 className="font-display min-h-[95vw] pt-6 text-[clamp(1.75rem,1rem+2.9vw,3.6rem)] leading-[1.14] text-balance max-[330px]:text-[1.3rem] lebar:min-h-0 lebar:max-w-[45%] lebar:pt-0">
          Sewa kamera di Kulon Progo mulai {rupiah(hargaMulai('murah'))}
        </h1>

        <div className="lebar:mt-7 lebar:max-w-[min(45%,38rem)]">
          <div className="flex items-center gap-4 sm:gap-6">
            <svg viewBox="-51 -51 102 102" aria-hidden="true" className="size-20 shrink-0 max-[279px]:hidden sm:size-32 [@media(max-height:520px)]:hidden">
              <Bilah buka={buka} />
            </svg>
            <div role="group" aria-label="Pilih paket" className="grid min-w-0 flex-1 gap-2 min-[420px]:grid-cols-2">
              {([['bokeh', 0], ['murah', 4]] as const).map(([p, n]) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={g === p}
                  onClick={() => pilih(n)}
                  className="rounded-xl border-2 border-white/45 px-3.5 py-2.5 text-left leading-snug transition-colors hover:border-white aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
                >
                  <span className="block text-[1.15rem] font-black">{grup[p].nama}</span>
                  <span className="block">{p === 'bokeh' ? 'Latar blur' : 'Tajam semua'}, {rupiah(hargaMulai(p))}</span>
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="mt-4 min-h-[2.8em] text-lg leading-snug lebar:min-h-[1.4em]">{s.kata}</p>
          <p aria-hidden="true" className="spidol mt-1 flex items-end gap-2 pl-2 text-[#ffd23f]"><Panah className="h-9 w-10 translate-y-2" />geser, latarnya ikut berubah</p>
          <input
            type="range"
            min={0}
            max={AKHIR}
            step={1}
            value={i}
            onChange={(e) => pilih(Number(e.target.value))}
            aria-label="Bukaan lensa"
            aria-valuetext={`f/${s.f}, ${grup[g].nama}`}
            className="cincin mt-3"
          />
          <div className="mt-1 flex justify-between">
            {stop.map((x, n) => (
              <button key={x.f} type="button" tabIndex={-1} onClick={() => pilih(n)} className={`min-h-11 w-[2.75rem] text-center font-bold tabular-nums ${n === i ? 'text-[#ffd23f] underline decoration-[3px] underline-offset-4' : 'text-white/85 hover:text-white'}`}>
                <span className="sr-only">Bukaan f/</span>{x.f}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 min-[420px]:grid-cols-2">
            <Link href={`/booking?paket=${g}`} className="tombol tombol-utama">Booking {grup[g].nama}</Link>
            <Link href="/kamera" className="tombol border-2 border-white hover:bg-white hover:text-accent-ink">Lihat semua harga</Link>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="absolute right-[max(1.5rem,4vw)] bottom-5 hidden gap-6 rounded-lg bg-[#061219]/85 px-5 py-2.5 font-bold tracking-wide text-[#a9f0dc] tabular-nums lg:flex">
        <span className="w-[4.2rem]">{s.shutter}</span>
        <span className="w-[2.8rem]">F{s.f}</span>
        <span>ISO 100</span>
      </p>
    </section>
  );
}
