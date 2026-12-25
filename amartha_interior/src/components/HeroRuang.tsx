'use client';

// Pembuka Beranda: ruangan 3D yang digambar dua kali. Kiri garis = gambar kerja, kanan garis = hasil jadi.
// Garisnya digeser, pintu dan laci bisa dibuka, warna HPL diganti, lalu pilihannya dikirim lewat WhatsApp.
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCubesStacked,
  faDoorOpen,
  faHandPointer,
  faLeftRight,
  faLightbulb,
} from '@fortawesome/free-solid-svg-icons';
import { ContactIcon } from './icons';
import { siteConfig } from '@/lib/config';
import type { Panggung } from '@/lib/panggung';
import { cariHpl, cariRuang, hpl, namaHpl, ruang, type RuangId, type Slot } from '@/lib/ruang';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

const AWAL = 0.42;
const jepit = (n: number) => Math.min(1, Math.max(0, n));

export function HeroRuang() {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const layar = useRef<HTMLDivElement>(null);
  const kosong = useRef<HTMLDivElement>(null);
  const batas = useRef<HTMLDivElement>(null);
  const alat = useRef<Panggung | null>(null);
  // Kotak ruangan di dalam kanvas, dalam pecahan lebar kanvas
  const kotak = useRef({ x: 0, w: 1 });
  const geserTerakhir = useRef(AWAL);
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [id, setId] = useState<RuangId>('dapur');
  const [warna, setWarna] = useState<Record<RuangId, Record<Slot, string>>>(
    () =>
      Object.fromEntries(ruang.map((r) => [r.id, { ...r.awal }])) as Record<
        RuangId,
        Record<Slot, string>
      >,
  );
  const [lampu, setLampu] = useState(true);
  const [bongkar, setBongkar] = useState(false);
  const [buka, setBuka] = useState(false);
  const [garis, setGaris] = useState(AWAL);
  const [petunjuk, setPetunjuk] = useState(true);
  const r = cariRuang(id);
  const w = warna[id];

  const letak = (g: number) => kotak.current.x + g * kotak.current.w;
  const gambarGaris = useCallback((x: number) => {
    batas.current?.style.setProperty('left', `${x * 100}%`);
    layar.current?.style.setProperty('--garis', `${x * 100}%`);
  }, []);

  const setelan = useRef({ ruang: id, warna: w, lampu, bongkar });
  useEffect(() => {
    setelan.current = { ruang: id, warna: w, lampu, bongkar };
    alat.current?.atur(setelan.current);
  }, [id, w, lampu, bongkar]);

  /** Ruangan dirakit dulu sebagai gambar garis, lalu garisnya menyapu jadi hasil jadi */
  const sapu = useCallback(() => {
    clearTimeout(jeda.current);
    alat.current?.garis(1, false);
    const diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    jeda.current = setTimeout(
      () => alat.current?.garis(letak(geserTerakhir.current), !diam),
      diam ? 0 : 1100,
    );
  }, []);

  useEffect(() => {
    let batal = false;
    const el = kanvas.current!;
    const wadah = layar.current!;
    const ukur = () => {
      // Pengamat ukuran sempat terpanggil sekali saat pindah halaman
      if (!kosong.current) return;
      const a = wadah.getBoundingClientRect();
      const b = kosong.current.getBoundingClientRect();
      kotak.current = { x: (b.left - a.left) / a.width, w: b.width / a.width };
      const p = alat.current;
      if (p) {
        p.ukuran(a.width, a.height, {
          x: b.left - a.left,
          y: b.top - a.top,
          w: b.width,
          h: b.height,
        });
        p.garis(letak(geserTerakhir.current), false);
      } else gambarGaris(letak(geserTerakhir.current));
    };
    const amati = new ResizeObserver(ukur);
    amati.observe(wadah);
    ukur();
    import('@/lib/panggung')
      .then(({ buatPanggung }) => {
        if (batal) return;
        alat.current = buatPanggung(el, {
          siap: () => setStatus('siap'),
          arahkan: (bisa) => (el.style.cursor = bisa ? 'pointer' : 'grab'),
        });
        alat.current.saatGaris(gambarGaris);
        ukur();
        alat.current.atur(setelan.current);
        sapu();
      })
      .catch(() => {
        if (batal) return;
        setStatus('gagal');
        gambarGaris(letak(geserTerakhir.current));
      });
    return () => {
      batal = true;
      clearTimeout(jeda.current);
      amati.disconnect();
      alat.current?.hapus();
      alat.current = null;
    };
  }, [gambarGaris, sapu]);

  // Link pilihan yang dibagikan: /#ruang=dapur.putih.oak
  useEffect(() => {
    const baca = () => {
      const [, a, b, c] = location.hash.match(/^#ruang=(\w+)\.(\w+)\.(\w+)$/) ?? [];
      if (!a || !ruang.some((x) => x.id === a)) return;
      const ada = (k: string | undefined) => hpl.some((h) => h.id === k);
      const rid = a as RuangId;
      if (ada(b) && ada(c)) setWarna((q) => ({ ...q, [rid]: { satu: b!, dua: c! } }));
      setId(rid);
      window.scrollTo({ top: 0 });
    };
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);

  const geserKe = (g: number) => {
    clearTimeout(jeda.current);
    const n = jepit(g);
    geserTerakhir.current = n;
    setGaris(n);
    setPetunjuk(false);
    if (alat.current) alat.current.garis(letak(n), false);
    else gambarGaris(letak(n));
  };
  const dariJari = (x: number) => {
    const a = layar.current!.getBoundingClientRect();
    geserKe(((x - a.left) / a.width - kotak.current.x) / kotak.current.w);
  };
  const pilihRuang = (n: RuangId) => {
    if (n === id) return;
    setId(n);
    setBuka(false);
    setBongkar(false);
    sapu();
  };

  const pesan = [
    `Halo ${siteConfig.name}, saya mencoba ruang 3D di website.`,
    `Ruang: ${r.nama}`,
    `${r.slot.satu}: ${namaHpl(w.satu)}`,
    `${r.slot.dua}: ${namaHpl(w.dua)}`,
    'Boleh dibantu untuk ruang saya?',
    '',
    `${siteConfig.url}/#ruang=${id}.${w.satu}.${w.dua}`,
  ].join('\n');

  const saklar =
    'inline-flex min-h-11 items-center gap-2 rounded-md border border-[#f0dfc3]/25 px-3.5 text-[0.92rem] font-medium transition hover:border-[#f0dfc3]/70 aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-[#17201b] disabled:opacity-40';

  return (
    <section id="beranda" className="hero-ruang relative pt-[4.5rem] text-[#eef1ec]">
      <div className="relative lg:h-[clamp(33rem,calc(100svh-14.5rem),70rem)]">
        <div className="wrap relative z-10 py-8 sm:py-10 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:py-0">
          <div className="min-w-0 lg:w-[37%]">
            <h1 className="font-display text-[clamp(1.55rem,0.6rem+7vw,3.6rem)] leading-[1.02] text-balance [overflow-wrap:anywhere] lg:text-[clamp(2.4rem,0.6rem+2.9vw,4.9rem)]">
              Digambar dulu, baru dibuat
            </h1>
            <p className="mt-4 max-w-xl text-[clamp(1rem,0.94rem+0.3vw,1.2rem)] leading-relaxed text-[#eef1ec]/80 sm:mt-5">
              Kitchen set, wardrobe, dan interior usaha dari workshop kami di Jombang. Anda melihat
              gambar 3D-nya sebelum produksi dimulai.
            </p>
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-md bg-gold px-5 max-[219px]:gap-1.5 max-[219px]:px-3 font-semibold text-[#17201b] transition hover:brightness-110 sm:mt-7 sm:px-6"
            >
              <ContactIcon className="size-5 shrink-0" />
              Konsultasi gratis
              <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
            </a>
          </div>
        </div>

        <div
          ref={layar}
          className="relative h-[clamp(17rem,92vw,34rem)] overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
        >
          <canvas
            ref={kanvas}
            role="img"
            aria-label={`Model 3D ${r.nama.toLowerCase()}: ${r.slot.satu.toLowerCase()} ${namaHpl(w.satu)}, ${r.slot.dua.toLowerCase()} ${namaHpl(w.dua)}. Sisi kiri berupa gambar garis, sisi kanan hasil jadi.`}
            className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${status === 'siap' ? 'opacity-100' : 'opacity-0'}`}
          />
          <div
            ref={kosong}
            className="pointer-events-none absolute inset-x-3 inset-y-3 lg:inset-x-auto lg:inset-y-5 lg:right-6 lg:left-[41%]"
          />
          {status === 'gagal' && (
            <div className="absolute inset-0 lg:left-[41%]">
              <Image
                src="/banding/l-house-b.webp"
                alt="Dapur L-House setelah jadi"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
              <div className="gambar-cadangan absolute inset-0">
                <Image
                  src="/banding/l-house-a.webp"
                  alt="Gambar 3D dapur L-House"
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
          {status === 'muat' && (
            <p
              role="status"
              className="absolute inset-0 grid place-items-center text-[#eef1ec]/70 lg:left-[41%]"
            >
              Menggambar ruangan
            </p>
          )}

          {/* Garis pembatas */}
          <div
            ref={batas}
            role="slider"
            tabIndex={0}
            aria-label="Geser batas antara gambar dan hasil jadi"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(garis * 100)}
            aria-valuetext={`${Math.round(garis * 100)}% gambar, ${100 - Math.round(garis * 100)}% hasil jadi`}
            onPointerDown={(e) => {
              if (e.button) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dariJari(e.clientX);
            }}
            onPointerMove={(e) =>
              e.currentTarget.hasPointerCapture(e.pointerId) && dariJari(e.clientX)
            }
            onKeyDown={(e) => {
              const n = { ArrowLeft: -0.04, ArrowDown: -0.04, ArrowRight: 0.04, ArrowUp: 0.04 }[
                e.key
              ];
              const ke = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : n && garis + n;
              if (ke === undefined) return;
              e.preventDefault();
              geserKe(ke);
            }}
            className={`group absolute inset-y-0 z-10 w-11 -translate-x-1/2 cursor-ew-resize touch-none select-none focus-visible:outline-none ${status === 'muat' ? 'invisible' : ''}`}
          >
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-gold" />
            <span className="absolute bottom-[12%] left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-gold text-[#17201b] shadow-lg shadow-black/30 transition group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-white">
              <FontAwesomeIcon icon={faLeftRight} className="size-4.5" />
            </span>
          </div>
          {status === 'siap' && petunjuk && (
            <p className="pointer-events-none absolute top-3 right-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-md bg-[#17201b]/85 px-3 py-2 text-sm text-[#eef1ec] max-[359px]:hidden lg:top-5 lg:right-6">
              <FontAwesomeIcon icon={faHandPointer} className="size-3.5 shrink-0 text-gold" />
              Tekan pintu atau laci untuk membukanya
            </p>
          )}
        </div>
      </div>

      {/* Meja pilihan */}
      <div className="border-t border-[#f0dfc3]/20 bg-[#142a21]">
        <div className="wrap grid gap-x-7 gap-y-4 py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center xl:min-h-[10rem] xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <div>
            <div className="flex flex-wrap gap-x-5" role="group" aria-label="Pilih ruang">
              {ruang.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={x.id === id}
                  onClick={() => pilihRuang(x.id)}
                  className="min-h-11 border-b-2 border-transparent text-left text-[1.08rem] font-semibold text-[#eef1ec]/65 transition hover:text-[#eef1ec] aria-pressed:border-gold aria-pressed:text-[#eef1ec]"
                >
                  {x.nama}
                </button>
              ))}
            </div>
            <a
              href={`#proyek-${r.proyek}`}
              className="mt-1 inline-flex min-h-11 items-center text-[0.92rem] text-[#eef1ec]/75 underline decoration-gold/60 underline-offset-4 hover:text-gold"
            >
              Tata letak dari {r.sumber}
            </a>
          </div>

          <div className="grid min-w-0 gap-x-8 gap-y-4 sm:grid-cols-2 lg:order-last lg:col-span-2 xl:order-none xl:col-span-1">
            {(['satu', 'dua'] as const).map((s) => (
              <fieldset key={s} className="min-w-0">
                <legend className="mb-1.5 text-[0.92rem] leading-snug">
                  <span className="text-[#eef1ec]/70">{r.slot[s]}: </span>
                  <span className="font-semibold">{namaHpl(w[s])}</span>
                </legend>
                <div className="flex flex-wrap gap-1 xl:grid xl:max-w-88 xl:grid-cols-8 xl:gap-0">
                  {hpl.map((h) => (
                    <label
                      key={h.id}
                      title={namaHpl(h.id)}
                      className="relative size-10 xl:aspect-square xl:size-auto"
                    >
                      <input
                        type="radio"
                        name={`warna-${s}`}
                        value={h.id}
                        checked={w[s] === h.id}
                        onChange={() => setWarna((q) => ({ ...q, [id]: { ...q[id], [s]: h.id } }))}
                        className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
                      />
                      <span className="sr-only">{namaHpl(h.id)}</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-1 rounded-sm ring-1 ring-white/25 transition peer-checked:ring-3 peer-checked:ring-gold peer-focus-visible:ring-4 peer-focus-visible:ring-white"
                        style={{
                          background: h.serat
                            ? `repeating-linear-gradient(91deg, ${h.warna} 0 3px, color-mix(in srgb, ${h.warna} 82%, ${h.serat}) 3px 4px, ${h.warna} 4px 9px, color-mix(in srgb, ${h.warna} 70%, ${h.serat}) 9px 10px)`
                            : cariHpl(h.id).warna,
                        }}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-[21rem] lg:justify-end">
            <button
              type="button"
              aria-pressed={lampu}
              disabled={status !== 'siap'}
              onClick={() => setLampu((v) => !v)}
              className={saklar}
            >
              <FontAwesomeIcon icon={faLightbulb} className="size-3.5" />
              Lampu
            </button>
            <button
              type="button"
              aria-pressed={buka}
              disabled={status !== 'siap'}
              onClick={() => {
                alat.current?.bukaSemua(!buka);
                setBuka(!buka);
              }}
              className={saklar}
            >
              <FontAwesomeIcon icon={faDoorOpen} className="size-3.5" />
              Pintu
            </button>
            <button
              type="button"
              aria-pressed={bongkar}
              disabled={status !== 'siap'}
              onClick={() => setBongkar((v) => !v)}
              className={saklar}
            >
              <FontAwesomeIcon icon={faCubesStacked} className="size-3.5" />
              Urai
            </button>
            <a
              href={buildWhatsAppLink(pesan)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#eef1ec] px-4 text-[0.95rem] font-semibold text-[#17201b] transition hover:bg-white"
            >
              <ContactIcon className="size-4.5 shrink-0" />
              Kirim pilihan ini
              <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
            </a>
          </div>
        </div>
        <p className="wrap pb-4 text-sm text-[#eef1ec]/65">
          Ukuran di gambar hanya contoh, dan warna di layar bisa berbeda dari lembaran HPL aslinya.
        </p>
      </div>
    </section>
  );
}
