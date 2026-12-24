'use client';

// Pembuka Beranda: studio kabinet 3D (src/lib/studio.ts). Kabinet bisa diputar, garis ukurnya ditarik, pintu dan lacinya
// dibuka dengan ditekan, dan isi tiap kolom diganti. Hasilnya menjadi pesan WhatsApp dan link yang bisa dibagikan.
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faDoorClosed,
  faDoorOpen,
  faLink,
  faMinus,
  faPlus,
  faRotateLeft,
  faRulerHorizontal,
} from '@fortawesome/free-solid-svg-icons';
import type { Studio, Titik } from '@/lib/studio';
import {
  awal,
  batasKolom,
  isiTeks,
  jenisKabinet,
  keKode,
  pilihanKaki,
  pilihanMuka,
  ukuranTeks,
  ukuranTv,
  warnaDinding,
  warnaKayu,
  type Jenis,
  type Muka,
  type Rancangan,
  type Sisi,
} from '@/lib/kabinet';
import { tahanGulir } from '@/lib/sentuh';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';
import { useRancangan } from './Rancang';

type Garis = Record<Sisi, [Titik, Titik]>;
// Titik kedua tiap garis adalah pegangannya
const hitungGaris = (s: Studio, { p, l, t }: Rancangan): Garis => {
  const [sx, sz] = s.depan();
  const z = (sz * l) / 2 + 3;
  const x = (sx * p) / 2 + sx * 3;
  return {
    p: [s.layar((-sx * p) / 2, 0, z), s.layar((sx * p) / 2, 0, z)],
    l: [s.layar(x, 0, (sz * l) / 2), s.layar(x, 0, (-sz * l) / 2)],
    t: [s.layar(-x, 0, (sz * l) / 2), s.layar(-x, t, (sz * l) / 2)],
  };
};

const sebutan: Record<Sisi, string> = { p: 'Panjang', l: 'Dalam', t: 'Tinggi' };
const tab = [
  { id: 'ukuran', label: 'Ukuran' },
  { id: 'isi', label: 'Isi' },
  { id: 'warna', label: 'Warna' },
  { id: 'kaki', label: 'Kaki' },
] as const;
type Tab = (typeof tab)[number]['id'];

export const linkRancangan = (r: Rancangan) =>
  new URL(`/#kabinet=${keKode(r)}`, siteConfig.url).href;

export function pesanRancangan(r: Rancangan, tambahan: string[] = []) {
  const urut = r.muka.map((m) => pilihanMuka.find((x) => x.id === m)!.label.toLowerCase());
  return [
    `Halo ${siteConfig.name}, saya menyusun ${jenisKabinet[r.jenis].sebut} di website:`,
    `Ukuran: ${ukuranTeks(r)}`,
    `Isi: ${isiTeks(r)}`,
    ...(urut.length > 1 ? [`Dari kiri: ${urut.join(', ')}`] : []),
    `Warna: ${warnaKayu[r.warna]!.nama}, ${pilihanKaki.find((k) => k.id === r.kaki)!.sebut}`,
    ...(r.tv ? [`Untuk TV ${r.tv} inci`] : []),
    ...tambahan,
    'Boleh info harganya?',
    '',
    linkRancangan(r),
  ].join('\n');
}

const Pil = ({
  aktif,
  onClick,
  children,
}: {
  aktif: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={aktif}
    onClick={onClick}
    className="min-h-11 min-w-0 rounded-lg border border-line bg-surface px-1.5 text-[0.92rem] leading-tight font-medium transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[359px]:text-[0.8rem]"
  >
    {children}
  </button>
);

/** Gambar kecil tiap jenis isi kolom */
export const IkonMuka = ({ m, className }: { m: Muka; className?: string }) => (
  <svg
    viewBox="0 0 24 28"
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <rect x="2" y="2" width="20" height="24" rx="2" />
    {m === 'rotan' && (
      <path
        d="M6 6h12v16H6zM6 12l6-6M6 18 18 6M8 22l10-10M14 22l4-4M18 12l-6-6M18 18 6 6M16 22 6 12M10 22l-4-4"
        strokeWidth="1"
      />
    )}
    {m === 'kisi' && <path d="M6 7h12M6 11h12M6 15h12M6 19h12M6 23h12" />}
    {m === 'salur' && <path d="M6 2v24M10 2v24M14 2v24M18 2v24" />}
    {m === 'polos' && <circle cx="18" cy="14" r="1.2" fill="currentColor" />}
    {m === 'laci' && <path d="M2 10h20M2 18h20M11 6h2M11 14h2M11 22h2" />}
    {m === 'rak' && <path d="M2 14h20M6 14V7M9 14V8M12 14V6" />}
  </svg>
);

export function StudioKabinet({ cadangan }: { cadangan: string }) {
  const { r, ubah } = useRancangan();
  const [buka, setBuka] = useState<Tab>('ukuran');
  const [pilih, setPilih] = useState(0);
  const [keadaan, setKeadaan] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [garis, setGaris] = useState<Garis | null>(null);
  const [skala, setSkala] = useState(1); // tulisan ukuran ikut membesar di layar besar
  const [terbuka, setTerbuka] = useState(false);
  const [disalin, setDisalin] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const tulisan = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const studio = useRef<Studio | null>(null);
  const kolom = Math.min(pilih, r.muka.length - 1);
  const sorot = buka === 'isi' ? kolom : -1;
  const terbaru = useRef({ r, sorot });
  const putar = useRef<{ x: number; y: number; jauh: number } | null>(null);
  const tarik = useRef<{ s: Sisi; x: number; y: number; v: number; ex: number; ey: number } | null>(
    null,
  );

  const { batas, label } = jenisKabinet[r.jenis];
  const [minKolom, maksKolom] = batasKolom(r.p);
  const isi = isiTeks(r);
  const adaPintu = r.muka.some((m) => m !== 'rak');
  const atur = (s: Sisi, v: number) => {
    const [a, z] = batas[s];
    ubah({ [s]: Math.min(z, Math.max(a, Math.round(v / 5) * 5)) });
  };

  // Pustaka 3D diunduh terpisah setelah halaman tampil
  useEffect(() => {
    let batal = false;
    let ro: ResizeObserver | undefined;
    import('@/lib/studio')
      .then(({ Studio }) => {
        const el = kotak.current;
        if (batal || !el || !kanvas.current) return;
        const s: Studio = new Studio(
          kanvas.current,
          () => setKeadaan('siap'),
          () => {
            setGaris(hitungGaris(s, terbaru.current.r));
            setTerbuka(s.adaTerbuka);
          },
        );
        studio.current = s;
        const tata = () => {
          const lebar = window.matchMedia('(min-width: 1024px)').matches;
          const teks = tulisan.current!;
          const w = el.clientWidth;
          const h = el.clientHeight;
          const kanan = lebar ? w - panel.current!.offsetLeft + 20 : 0;
          const judul = teks.querySelector('h1')!.parentElement!;
          const bawahTeks = teks.offsetTop + teks.offsetHeight;
          s.atur({
            w,
            h,
            atas: lebar ? Math.min(bawahTeks, h * 0.42) : 14,
            kanan,
            bawah: lebar ? 84 : 74,
            // Judul harus tetap di atas dinding yang terang
            sudut: lebar ? Math.max(0.52, (judul.offsetLeft + judul.offsetWidth + 24) / w) : 0.6,
          });
          setSkala(parseFloat(getComputedStyle(document.documentElement).fontSize) / 17);
        };
        tata();
        s.perbarui(terbaru.current.r, terbaru.current.sorot);
        // Satu pintu dibiarkan terbuka, supaya langsung terlihat bahwa kabinetnya bisa dibuka
        s.bukaKolom(0, true);
        ro = new ResizeObserver(tata);
        ro.observe(el);
        ro.observe(tulisan.current!);
      })
      .catch(() => setKeadaan('gagal'));
    return () => {
      batal = true;
      ro?.disconnect();
      studio.current?.buang();
      studio.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    terbaru.current = { r, sorot };
    studio.current?.perbarui(r, sorot);
  }, [r, sorot]);

  const pegangan = (s: Sisi) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (!garis) return;
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      const [a, b] = garis[s];
      const bagi = r[s] * (s === 't' ? 1 : 2); // panjang dan dalam tumbuh ke dua sisi
      tarik.current = {
        s,
        x: e.clientX,
        y: e.clientY,
        v: r[s],
        ex: (b.x - a.x) / bagi,
        ey: (b.y - a.y) / bagi,
      };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = tarik.current;
      if (!d || d.s !== s) return;
      const n = d.ex * d.ex + d.ey * d.ey;
      if (n < 0.004) return; // garisnya sedang hampir tegak lurus layar
      atur(s, d.v + ((e.clientX - d.x) * d.ex + (e.clientY - d.y) * d.ey) / n);
    },
    onPointerUp: () => (tarik.current = null),
    onPointerCancel: () => (tarik.current = null),
  });

  const aturKolom = (n: number) =>
    ubah({ muka: Array.from({ length: n }, (_, i) => r.muka[i] ?? r.muka.at(-1)!) });
  const gantiMuka = (m: Muka) => ubah({ muka: r.muka.map((x, i) => (i === kolom ? m : x)) });

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(linkRancangan(r));
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      /* clipboard tidak tersedia */
    }
  };
  const bulat =
    'grid size-11 shrink-0 place-items-center rounded-lg border border-line bg-surface transition hover:border-foreground disabled:opacity-40';

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="relative flex flex-col pt-[4.5rem] lg:min-h-[max(100svh,42rem)]"
    >
      <div
        ref={tulisan}
        className="relative z-10 pb-5 lg:pointer-events-none lg:pb-0 lg:text-[#15211c]"
      >
        <div className="wrap">
          <div className="pt-5 sm:pt-8 lg:w-fit lg:max-w-[min(39rem,calc(100%-27rem))] lg:pt-[clamp(1.25rem,5svh,3.5rem)] 2xl:max-w-[calc(100%-32rem)] rebah:pt-3">
            <h1
              id="judul-utama"
              className="max-w-[13ch] font-display text-[clamp(2rem,1rem+6vw,4rem)] leading-[0.98] text-balance rebah:max-w-none rebah:text-[1.8rem] lg:text-[clamp(2.6rem,0.9rem+3vw,5.6rem)]"
            >
              Buka pintunya. Atur isinya.
            </h1>
            <p className="mt-3 max-w-[32rem] text-[1rem] leading-relaxed text-muted sm:text-[1.08rem] lg:mt-4 lg:text-[#3b4a43] rebah:hidden">
              Susun meja TV, bufet, nakas, atau lemari sendiri. Tekan pintu dan lacinya, tarik titik
              emasnya, lalu kami buatkan di Jepara.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={kotak}
        className="relative h-[clamp(15rem,48svh,40rem)] overflow-hidden bg-[#d9ddd8] lg:absolute lg:inset-0 lg:h-auto rebah:h-[80svh]"
      >
        <canvas
          ref={kanvas}
          role="img"
          tabIndex={0}
          aria-label={`Gambar 3D ${label} ${ukuranTeks(r)}, ${isi}. Putar dengan panah kiri dan kanan, Enter untuk membuka atau menutup.`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            putar.current = { x: e.clientX, y: e.clientY, jauh: 0 };
          }}
          onPointerMove={(e) => {
            const d = putar.current;
            if (!d) return;
            const [dx, dy] = [e.clientX - d.x, e.clientY - d.y];
            studio.current?.putar(-dx * 0.008, e.pointerType === 'mouse' ? dy * 0.004 : 0);
            putar.current = { x: e.clientX, y: e.clientY, jauh: d.jauh + Math.hypot(dx, dy) };
          }}
          onPointerUp={(e) => {
            const d = putar.current;
            putar.current = null;
            if (!d || d.jauh > 7) return;
            const b = e.currentTarget.getBoundingClientRect();
            const k = studio.current?.kena(e.clientX - b.left, e.clientY - b.top) ?? -1;
            if (k < 0) return;
            setPilih(k);
            studio.current?.bukaKolom(k);
          }}
          onPointerCancel={() => (putar.current = null)}
          onKeyDown={(e) => {
            const a = { ArrowLeft: 0.25, ArrowRight: -0.25 }[e.key];
            if (a) studio.current?.putar(a);
            else if (e.key === 'Enter' || e.key === ' ') studio.current?.bukaKolom(-1, !terbuka);
            else return;
            e.preventDefault();
          }}
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 focus-visible:outline-offset-[-4px] active:cursor-grabbing ${keadaan === 'siap' ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Garis ukur */}
        {keadaan === 'siap' && garis && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full overflow-hidden select-none"
          >
            {(['l', 'p', 't'] as const).map((s) => {
              const [a, b] = garis[s];
              if (Math.hypot(b.x - a.x, b.y - a.y) < 40) return null;
              const tx = Math.max((a.x + b.x) / 2, 24 * skala);
              const ty = (a.y + b.y) / 2;
              return (
                <g key={s}>
                  <path
                    d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
                    stroke="#15211c"
                    strokeWidth={1.5 * skala}
                  />
                  <circle cx={a.x} cy={a.y} r={3 * skala} fill="#15211c" />
                  <rect
                    x={tx - 21 * skala}
                    y={ty - 12 * skala}
                    width={42 * skala}
                    height={24 * skala}
                    rx={5 * skala}
                    fill="#15211c"
                  />
                  <text
                    x={tx}
                    y={ty + 5 * skala}
                    fontSize={14 * skala}
                    textAnchor="middle"
                    className="fill-white font-semibold tabular-nums"
                  >
                    {r[s]}
                  </text>
                  <g
                    ref={tahanGulir}
                    {...pegangan(s)}
                    className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing"
                  >
                    <circle cx={b.x} cy={b.y} r={20 * Math.max(1, skala)} fill="transparent" />
                    <circle
                      cx={b.x}
                      cy={b.y}
                      r={8.5 * skala}
                      fill="#e0b455"
                      stroke="#15211c"
                      strokeWidth="2"
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        )}
        {keadaan === 'gagal' && (
          <Image
            src={cadangan}
            alt="Bufet jati dengan pintu rotan"
            fill
            sizes="100vw"
            className="object-cover object-[50%_70%] lg:left-[42%]! lg:w-[58%]!"
          />
        )}

        {keadaan === 'siap' && (
          <div className="wrap pointer-events-none absolute inset-x-0 bottom-3 flex flex-wrap items-center justify-between gap-2 lg:bottom-6 lg:pr-[27rem]!">
            <button
              type="button"
              disabled={!adaPintu}
              onClick={() => studio.current?.bukaKolom(-1, !terbuka)}
              className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#15211c] px-4 text-[0.95rem] font-medium whitespace-nowrap text-white transition hover:bg-black disabled:opacity-0 max-[279px]:px-2.5"
            >
              <FontAwesomeIcon icon={terbuka ? faDoorClosed : faDoorOpen} className="size-4" />
              {terbuka ? 'Tutup semua' : 'Buka semua'}
            </button>
            <div
              role="group"
              aria-label="Warna dinding"
              className="pointer-events-auto flex rounded-lg bg-white/90 p-0.5"
            >
              {warnaDinding.map((d, i) => (
                <button
                  key={d.nama}
                  type="button"
                  aria-pressed={r.dinding === i}
                  onClick={() => ubah({ dinding: i })}
                  className="group grid h-10 w-10 place-items-center max-[339px]:w-8"
                >
                  <span
                    className="size-6 rounded-[5px] ring-1 ring-black/25 group-aria-pressed:ring-2 group-aria-pressed:ring-[#15211c] group-aria-pressed:ring-offset-2"
                    style={{
                      background: `linear-gradient(90deg, ${d.kiri} 50%, ${d.kanan} 50%)`,
                    }}
                  />
                  <span className="sr-only">Dinding {d.nama}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Panel pengatur: di bawah gambar pada HP, mengambang di kanan pada layar lebar */}
      <div
        ref={panel}
        className="relative z-20 bg-background text-foreground lg:absolute lg:right-[max(clamp(1rem,4vw,3rem),calc((100vw-90rem)/2+3rem))] lg:bottom-6 lg:w-[23rem] lg:rounded-xl lg:shadow-2xl lg:shadow-black/30"
      >
        <div className="mx-auto w-full max-w-[90rem] px-[clamp(1rem,4vw,3rem)] py-4 lg:px-5 lg:py-5">
          <div
            role="group"
            aria-label="Jenis"
            className="grid grid-cols-4 gap-1.5 max-[299px]:grid-cols-2"
          >
            {(Object.keys(jenisKabinet) as Jenis[]).map((j) => (
              <Pil
                key={j}
                aktif={r.jenis === j}
                onClick={() => r.jenis !== j && ubah({ jenis: j, ...jenisKabinet[j].awal })}
              >
                {jenisKabinet[j].label}
              </Pil>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Pengaturan"
            className="mt-3 flex border-b border-line max-[219px]:flex-wrap"
          >
            {tab.map((q) => (
              <button
                key={q.id}
                type="button"
                role="tab"
                id={`tab-${q.id}`}
                aria-controls="isi-tab"
                aria-selected={buka === q.id}
                onClick={() => setBuka(q.id)}
                className="-mb-px min-h-11 flex-1 border-b-2 border-transparent text-[0.95rem] text-muted transition hover:text-foreground aria-selected:border-accent-text aria-selected:font-semibold aria-selected:text-foreground max-[279px]:text-[0.78rem] max-[219px]:basis-1/2"
              >
                {q.id === 'kaki' && r.jenis === 'tv' ? 'Kaki & TV' : q.label}
              </button>
            ))}
          </div>

          <div
            id="isi-tab"
            role="tabpanel"
            aria-labelledby={`tab-${buka}`}
            className="flex min-h-[11.5rem] flex-col justify-center gap-3 py-3"
          >
            {buka === 'ukuran' &&
              (['p', 'l', 't'] as const).map((s) => (
                <label
                  key={s}
                  className="grid grid-cols-[4.6rem_minmax(0,1fr)_3.9rem] items-center gap-2 text-[0.95rem] max-[279px]:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <span className="text-muted">{sebutan[s]}</span>
                  <input
                    type="range"
                    min={batas[s][0]}
                    max={batas[s][1]}
                    step={5}
                    value={r[s]}
                    aria-valuetext={`${r[s]} sentimeter`}
                    onChange={(e) => atur(s, Number(e.target.value))}
                    className="h-10 w-full min-w-0 accent-[var(--accent-text)] max-[279px]:order-3 max-[279px]:col-span-2"
                  />
                  <span className="text-right font-semibold tabular-nums">{r[s]} cm</span>
                </label>
              ))}
            {buka === 'isi' && (
              <>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    className={bulat}
                    disabled={r.muka.length <= minKolom}
                    onClick={() => aturKolom(r.muka.length - 1)}
                  >
                    <FontAwesomeIcon icon={faMinus} className="size-3.5" />
                    <span className="sr-only">Kurangi kolom</span>
                  </button>
                  <div role="group" aria-label="Pilih kolom" className="flex min-w-0 flex-1 gap-1">
                    {r.muka.map((m, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-pressed={i === kolom}
                        onClick={() => setPilih(i)}
                        className="grid h-13 min-w-0 flex-1 place-items-center rounded-lg border border-line bg-surface transition hover:border-foreground aria-pressed:border-accent-text aria-pressed:bg-accent-soft aria-pressed:text-accent-text"
                      >
                        <IkonMuka m={m} className="h-8 w-full max-w-7" />
                        <span className="sr-only">
                          Kolom {i + 1}, {pilihanMuka.find((x) => x.id === m)!.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={bulat}
                    disabled={r.muka.length >= maksKolom}
                    onClick={() => aturKolom(r.muka.length + 1)}
                  >
                    <FontAwesomeIcon icon={faPlus} className="size-3.5" />
                    <span className="sr-only">Tambah kolom</span>
                  </button>
                </div>
                <div
                  role="group"
                  aria-label={`Isi kolom ${kolom + 1}`}
                  className="grid grid-cols-3 gap-1.5 max-[219px]:grid-cols-2"
                >
                  {pilihanMuka.map((m) => (
                    <Pil key={m.id} aktif={r.muka[kolom] === m.id} onClick={() => gantiMuka(m.id)}>
                      {m.label}
                    </Pil>
                  ))}
                </div>
              </>
            )}
            {buka === 'warna' && (
              <div
                role="group"
                aria-label="Warna kayu"
                className="grid grid-cols-2 gap-1.5 max-[219px]:grid-cols-1"
              >
                {warnaKayu.map((w, k) => (
                  <button
                    key={w.nama}
                    type="button"
                    aria-pressed={k === r.warna}
                    onClick={() => ubah({ warna: k })}
                    className="flex min-h-13 min-w-0 items-center gap-2.5 rounded-lg border border-line bg-surface px-2.5 text-left text-[0.92rem] leading-tight font-medium transition hover:border-foreground aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground"
                  >
                    <span
                      className="size-8 shrink-0 rounded-md bg-[url(/tekstur/serat.webp)] bg-cover bg-blend-multiply max-[279px]:size-5"
                      style={{ backgroundColor: w.hex }}
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere] first-letter:uppercase">
                      {w.nama}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {buka === 'kaki' && (
              <>
                <div role="group" aria-label="Kaki" className="grid grid-cols-3 gap-1.5">
                  {pilihanKaki.map((k) => (
                    <Pil key={k.id} aktif={r.kaki === k.id} onClick={() => ubah({ kaki: k.id })}>
                      {k.label}
                    </Pil>
                  ))}
                </div>
                {r.jenis === 'tv' && <PilihTv />}
              </>
            )}
          </div>

          <p className="border-t border-line pt-3 text-[0.95rem] leading-snug" aria-live="polite">
            <span className="font-semibold tabular-nums">{ukuranTeks(r)}</span>
            <span className="block text-muted lg:min-h-[2.6em]">
              {isi}, {warnaKayu[r.warna]!.nama}
            </span>
          </p>
          <a
            href={buildWhatsAppLink(pesanRancangan(r))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-13 items-center justify-center gap-2.5 rounded-lg bg-accent px-4 text-center leading-tight font-semibold text-accent-ink transition hover:brightness-110"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya harga {jenisKabinet[r.jenis].sebut} ini
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
          <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-[0.92rem] font-medium">
            <a href="#dinding" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <FontAwesomeIcon icon={faRulerHorizontal} className="size-3.5 text-accent-text" />
              Cek muat
            </a>
            <button
              type="button"
              onClick={salin}
              className="inline-flex min-h-11 items-center gap-2 hover:underline"
            >
              <FontAwesomeIcon
                icon={disalin ? faCheck : faLink}
                className="size-3.5 text-accent-text"
              />
              <span aria-live="polite">{disalin ? 'Tersalin' : 'Salin link'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                ubah(awal);
                studio.current?.bukaKolom(-1, false);
              }}
              className="inline-flex min-h-11 items-center gap-2 hover:underline"
            >
              <FontAwesomeIcon icon={faRotateLeft} className="size-3.5 text-accent-text" />
              Ulang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pilihan ukuran TV, dipakai di studio dan di gambar dinding */
export function PilihTv() {
  const { r, ubah } = useRancangan();
  return (
    <div
      role="group"
      aria-label="Ukuran TV"
      className="grid grid-cols-5 gap-1.5 max-[339px]:grid-cols-3"
    >
      {[0, ...ukuranTv].map((v) => (
        <Pil key={v} aktif={r.tv === v} onClick={() => ubah({ tv: v })}>
          {v ? (
            <>
              {v}&Prime;<span className="sr-only"> inci</span>
            </>
          ) : (
            'Tanpa'
          )}
        </Pil>
      ))}
    </div>
  );
}
