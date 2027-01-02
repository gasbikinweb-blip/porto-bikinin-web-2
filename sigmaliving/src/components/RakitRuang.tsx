'use client';

// Bagian utama Beranda: satu ruang yang dibangun dari bata sampai furnitur, lalu dipilih bahannya.
// Ketiga ruangnya meniru proyek yang sudah jadi; foto aslinya dibuka lewat #proyek-<slug>.
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '@/lib/config';
import type { Panggung } from '@/lib/panggung';
import {
  batasUkuran,
  dariKode,
  keKode,
  kunciUkuran,
  lampuRakit,
  meter,
  panelRakit,
  plafonRakit,
  ruangRakit,
  tahapRakit,
  type JenisRuang,
  type Pilihan,
} from '@/lib/rakit';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';

const AKHIR = tahapRakit.length - 1;
const jenisRuang = Object.keys(ruangRakit) as JenisRuang[];
const pil =
  'inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-[0.95rem] leading-tight font-medium transition hover:border-foreground aria-pressed:border-accent-text aria-pressed:ring-1 aria-pressed:ring-accent-text';

export function RakitRuang({
  asli,
}: {
  /** Foto proyek yang ditiru tiap ruang */
  asli: Record<JenisRuang, { nama: string; foto: string }>;
}) {
  const [jenis, setJenis] = useState<JenisRuang>('tv');
  const [semua, setSemua] = useState(
    () =>
      Object.fromEntries(jenisRuang.map((j) => [j, ruangRakit[j].awal])) as Record<
        JenisRuang,
        Pilihan
      >,
  );
  const [tahap, setTahap] = useState(0);
  const [jalan, setJalan] = useState(true);
  const [keadaan, setKeadaan] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const kotak = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const panggung = useRef<Panggung | null>(null);
  const tarik = useRef<{ x: number; y: number } | null>(null);
  const pilihan = semua[jenis];
  const terbaru = useRef({ jenis, pilihan, tahap });
  const contoh = asli[jenis];

  // Pustaka 3D diunduh terpisah setelah halaman tampil
  useEffect(() => {
    let batal = false;
    let ro: ResizeObserver | undefined;
    import('@/lib/panggung')
      .then(({ Panggung }) => {
        const el = kotak.current;
        if (batal || !el) return;
        const p = new Panggung(kanvas.current!);
        panggung.current = p;
        const t = terbaru.current;
        p.atur(t.jenis, t.pilihan, t.tahap);
        const tata = () => p.ukuran(el.clientWidth, el.clientHeight);
        tata();
        ro = new ResizeObserver(tata);
        ro.observe(el);
        setKeadaan('siap');
        // Yang memilih gerakan minimal langsung melihat ruang jadi
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setTahap(AKHIR);
          setJalan(false);
        }
      })
      .catch(() => {
        setKeadaan('gagal');
        setTahap(AKHIR);
      });
    return () => {
      batal = true;
      ro?.disconnect();
      panggung.current?.buang();
      panggung.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    terbaru.current = { jenis, pilihan, tahap };
    panggung.current?.atur(jenis, pilihan, tahap);
  }, [jenis, pilihan, tahap]);
  // Link dari pesan WhatsApp: langsung ke ruang dan bahan yang dipilih pengunjung
  useEffect(() => {
    const baca = () => {
      const h = dariKode(location.hash.match(/^#rakit=([\w.]+)$/)?.[1] ?? '');
      if (!h) return;
      setSemua((s) => ({ ...s, [h.jenis]: h.pilihan }));
      setJenis(h.jenis);
      setJalan(false);
      setTahap(AKHIR);
      window.scrollTo({ top: 0 });
    };
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);
  // Maju sendiri sampai selesai, berhenti begitu pengunjung memilih tahap
  useEffect(() => {
    if (!jalan || keadaan !== 'siap' || tahap >= AKHIR) return;
    const t = setTimeout(() => setTahap(tahap + 1), tahap ? 1700 : 1100);
    return () => clearTimeout(t);
  }, [jalan, keadaan, tahap]);

  const pilih = (isi: Partial<Pilihan>) => {
    setSemua((s) => ({ ...s, [jenis]: { ...s[jenis], ...isi } }));
    setJalan(false);
    setTahap(AKHIR);
  };
  const pesan = [
    `Halo ${siteConfig.name}, saya ingin dibuatkan ${ruangRakit[jenis].label.toLowerCase().replace('tv', 'TV')} seperti di website:`,
    `Panel: ${panelRakit[pilihan.panel]!.nama.toLowerCase()}`,
    `Plafon: ${plafonRakit[pilihan.plafon]!.replace(/^P(?!VC)/, 'p')}`,
    `Cahaya lampu: ${lampuRakit[pilihan.lampu]!.toLowerCase()}`,
    ...(kunciUkuran.some((k) => pilihan[k] !== batasUkuran[k].awal)
      ? [
          `Ukuran: ${meter(pilihan.lebar)} x ${meter(pilihan.panjang)} m, tinggi ${meter(pilihan.tinggi)} m`,
        ]
      : []),
    'Boleh atur jadwal survei dan konsultasinya?',
    '',
    new URL(`/#rakit=${keKode(jenis, pilihan)}`, siteConfig.url).href,
  ].join('\n');

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="flex flex-col pt-[4.5rem] lg:grid lg:min-h-[max(100svh,44rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:px-[max(clamp(1rem,4vw,3rem),calc((100vw-90rem)/2+3rem))]"
    >
      <div className="flex min-w-0 flex-col lg:sticky lg:top-[4.5rem] lg:h-[max(calc(100svh-4.5rem),35rem)] lg:self-start">
        <div className="px-[clamp(1rem,4vw,3rem)] pt-6 pb-4 sm:pt-9 lg:px-0 lg:pt-[clamp(1.25rem,4.5svh,3.25rem)]">
          <h1
            id="judul-utama"
            className="font-display text-[clamp(2.35rem,1.1rem+6vw,4.2rem)] leading-[0.98] text-balance lg:text-[clamp(2.8rem,1rem+3vw,5.4rem)]"
          >
            Dari 0 sampai jadi, serahkan ke kami
          </h1>
          <p className="mt-3 max-w-[38rem] text-[1.02rem] leading-relaxed text-muted sm:text-[1.1rem]">
            Kontraktor dan interior di Tuban, Jawa Timur. Bangun rumah, panel dinding, kitchen set,
            plafon, sampai kanopi lewat satu tim.
          </p>
        </div>

        <div
          ref={kotak}
          className="relative h-[clamp(13rem,68vw,38rem)] shrink-0 lg:h-auto lg:min-h-0 lg:flex-1 rebah:h-[86svh]"
        >
          <canvas
            ref={kanvas}
            role="img"
            tabIndex={0}
            aria-label={`Gambar 3D ${ruangRakit[jenis].label} pada tahap ${tahapRakit[tahap]!.nama}. ${tahapRakit[tahap]!.teks} Putar dengan panah kiri dan kanan.`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              tarik.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={(e) => {
              const t = tarik.current;
              if (!t) return;
              panggung.current?.putar(
                -(e.clientX - t.x) * 0.0022,
                e.pointerType === 'mouse' ? (e.clientY - t.y) * 0.0016 : 0,
              );
              tarik.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={() => (tarik.current = null)}
            onPointerCancel={() => (tarik.current = null)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
              panggung.current?.putar(e.key === 'ArrowLeft' ? 0.08 : -0.08);
              e.preventDefault();
            }}
            className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 focus-visible:outline-offset-[-4px] active:cursor-grabbing ${keadaan === 'siap' ? 'opacity-100' : 'opacity-0'}`}
          />
          {keadaan === 'gagal' && (
            <Image
              src={contoh.foto}
              alt={contoh.nama}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-contain"
            />
          )}
        </div>

        {/* Tahap pembangunan */}
        <div className="px-[clamp(1rem,4vw,3rem)] pt-3 pb-5 lg:px-0 lg:pb-7">
          <ol className="grid grid-cols-5 gap-1 sm:gap-1.5">
            {tahapRakit.map((t, i) => (
              <li key={t.nama} className="min-w-0">
                <button
                  type="button"
                  aria-current={i === tahap ? 'step' : undefined}
                  onClick={() => {
                    setJalan(false);
                    setTahap(i);
                  }}
                  className="group block min-h-12 w-full text-left"
                >
                  <span
                    className={`block h-1.5 transition-colors duration-500 ${i <= tahap ? 'bg-accent' : 'bg-surface-2 group-hover:bg-line'}`}
                  />
                  <span
                    className={`mt-2 block truncate text-[clamp(0.74rem,0.6rem+0.6vw,1rem)] ${i === tahap ? 'font-semibold' : 'text-muted'} max-[259px]:sr-only`}
                  >
                    {t.nama}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-5">
            <p aria-live="polite" className="min-h-11 content-center text-[0.98rem] text-muted">
              {tahapRakit[tahap]!.teks}
            </p>
            {keadaan === 'siap' && tahap === AKHIR && (
              <button
                type="button"
                onClick={() => {
                  setTahap(0);
                  setJalan(true);
                }}
                className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-accent-text hover:underline"
              >
                <FontAwesomeIcon icon={faRotateLeft} className="size-3.5" />
                Ulang dari bata
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pilihan bahan: di bawah gambar pada HP, di kanan pada layar lebar */}
      <div className="px-[clamp(1rem,4vw,3rem)] pb-12 lg:flex lg:w-[25rem] lg:items-center lg:py-4 lg:pr-0 lg:pl-9">
        <div className="grid w-full gap-5 lg:gap-4">
          <div>
            <p className="mb-2 font-semibold" id="label-ruang">
              Ruang
            </p>
            <div
              role="group"
              aria-labelledby="label-ruang"
              className="grid grid-cols-3 gap-1.5 max-[239px]:grid-cols-1"
            >
              {jenisRuang.map((j) => (
                <button
                  key={j}
                  type="button"
                  aria-pressed={j === jenis}
                  onClick={() => setJenis(j)}
                  className={pil}
                >
                  {ruangRakit[j].label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-semibold" id="label-panel">
              Warna panel
            </p>
            <div role="group" aria-labelledby="label-panel" className="grid grid-cols-4 gap-1.5">
              {panelRakit.map((w, i) => (
                <button
                  key={w.nama}
                  type="button"
                  aria-pressed={i === pilihan.panel}
                  onClick={() => pilih({ panel: i })}
                  className="group flex min-w-0 flex-col text-left text-[0.86rem] leading-tight"
                >
                  <span
                    className="grid h-14 w-full place-items-center rounded-lg ring-1 ring-line transition group-hover:ring-foreground group-aria-pressed:ring-2 group-aria-pressed:ring-accent-text group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-background"
                    style={{
                      backgroundColor: w.hex,
                      backgroundImage:
                        'repeating-linear-gradient(90deg, rgb(0 0 0 / .28) 0 2px, transparent 2px 9px)',
                    }}
                  >
                    {i === pilihan.panel && (
                      <span className="grid size-6 place-items-center rounded-full bg-white text-[#1c1416]">
                        <FontAwesomeIcon icon={faCheck} className="size-3" />
                      </span>
                    )}
                  </span>
                  <span className="mt-2 block max-[279px]:sr-only">{w.nama}</span>
                </button>
              ))}
            </div>
          </div>
          {(
            [
              ['plafon', 'Plafon', plafonRakit],
              ['lampu', 'Cahaya lampu', lampuRakit],
            ] as const
          ).map(([kunci, judul, isi]) => (
            <div key={kunci}>
              <p className="mb-2 font-semibold" id={`label-${kunci}`}>
                {judul}
              </p>
              <div
                role="group"
                aria-labelledby={`label-${kunci}`}
                className="grid grid-cols-2 gap-1.5 max-[239px]:grid-cols-1"
              >
                {isi.map((n, i) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={i === pilihan[kunci]}
                    onClick={() => pilih({ [kunci]: i })}
                    className={pil}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="grid gap-2">
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-semibold" id="label-ukuran">
                Ukuran ruang
              </span>
              <span className="text-muted tabular-nums">
                {((pilihan.lebar * pilihan.panjang) / 100).toFixed(1).replace('.', ',')} m²
              </span>
            </p>
            <div role="group" aria-labelledby="label-ukuran">
              {kunciUkuran.map((k) => (
                <label
                  key={k}
                  className="grid min-h-11 grid-cols-[4.4rem_minmax(0,1fr)_3.9rem] items-center gap-3 max-[239px]:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <span>{batasUkuran[k].label}</span>
                  <input
                    type="range"
                    min={batasUkuran[k].min}
                    max={batasUkuran[k].max}
                    value={pilihan[k]}
                    aria-valuetext={`${meter(pilihan[k])} meter`}
                    onChange={(e) => pilih({ [k]: Number(e.target.value) })}
                    className="geser w-full min-w-0 max-[239px]:order-last max-[239px]:col-span-2"
                  />
                  <span className="text-right font-semibold tabular-nums">
                    {meter(pilihan[k])} m
                  </span>
                </label>
              ))}
            </div>
            <a
              href={buildWhatsAppLink(pesan)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-lg bg-accent px-5 text-center font-semibold text-accent-ink transition hover:brightness-110"
            >
              <ContactIcon className="size-5 shrink-0" />
              Konsultasikan ruang ini
              <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
            </a>
            <p className="text-[0.92rem] text-muted">
              Survei dan konsultasi gratis. Ruang pilihan Anda ikut terkirim sebagai link.
            </p>
          </div>

          <a
            href={`#proyek-${ruangRakit[jenis].slug}`}
            className="group flex items-center gap-4 border-t border-line pt-5"
          >
            <span className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface-2 max-[239px]:hidden">
              <Image src={contoh.foto} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span className="min-w-0 leading-snug">
              <span className="block text-[0.92rem] text-muted">Ditiru dari proyek asli</span>
              <span className="block font-semibold group-hover:underline">{contoh.nama}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
