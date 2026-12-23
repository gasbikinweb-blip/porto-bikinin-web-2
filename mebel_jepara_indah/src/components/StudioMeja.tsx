'use client';

// Pembuka Beranda: studio meja 3D (src/lib/studio.ts). Meja bisa diputar, garis ukurnya ditarik,
// papan, kaki, kursi, dan warnanya diganti. Hasilnya menjadi pesan WhatsApp dan link yang bisa dibagikan.
import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowsRotate,
  faCheck,
  faCube,
  faLink,
  faRotateLeft,
  faRulerCombined,
  faTableCellsLarge,
} from '@fortawesome/free-solid-svg-icons';
import type { Studio, Titik } from '@/lib/studio';
import {
  awal,
  jenisMeja,
  keKode,
  perSisi,
  pilihanDuduk,
  pilihanJok,
  pilihanKaki,
  ringkas,
  warnaKayu,
  type Jenis,
  type Rancangan,
  type Sisi,
} from '@/lib/papan';
import { tahanGulir } from '@/lib/sentuh';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';
import { useRancangan } from './Rancang';

type Garis = Record<Sisi, [Titik, Titik]>;
// Titik kedua tiap garis adalah pegangannya
const hitungGaris = (s: Studio, { p, l, t }: Rancangan): Garis => {
  const [sx, sz] = s.depan();
  const y = t + 5;
  return {
    p: [s.layar((-sx * p) / 2, y, (sz * l) / 2), s.layar((sx * p) / 2, y, (sz * l) / 2)],
    l: [s.layar((sx * p) / 2, y, (sz * l) / 2), s.layar((sx * p) / 2, y, (-sz * l) / 2)],
    t: [s.layar((-sx * p) / 2, 0, (sz * l) / 2), s.layar((-sx * p) / 2, t, (sz * l) / 2)],
  };
};

const sebutan: Record<Sisi, string> = { p: 'Panjang', l: 'Lebar', t: 'Tinggi' };
const tab = [
  { id: 'ukuran', label: 'Ukuran' },
  { id: 'bentuk', label: 'Bentuk' },
  { id: 'kursi', label: 'Kursi' },
  { id: 'warna', label: 'Warna' },
] as const;
type Tab = (typeof tab)[number]['id'];

export const linkRancangan = (r: Rancangan) => new URL(`/#meja=${keKode(r)}`, siteConfig.url).href;

export function pesanRancangan(r: Rancangan, tambahan: string[] = []) {
  const x = ringkas(r);
  const jok = pilihanJok.find((j) => j.id === r.jok)!.sebut;
  return [
    `Halo ${siteConfig.name}, saya merancang ${jenisMeja[r.jenis].sebut} di website:`,
    `Ukuran: ${x.ukuran}`,
    `Tepi: ${r.tepi === 'alami' ? 'alami' : 'lurus'}, ${pilihanKaki.find((k) => k.id === r.kaki)!.sebut}`,
    `Warna: ${warnaKayu[r.warna]!.nama}`,
    ...(r.jenis === 'makan' ? [`Kursi: ${x.kursi}${x.orang ? `, ${jok}` : ''}`] : []),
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
    className="min-h-11 min-w-0 rounded-lg border border-line bg-surface px-1.5 text-[0.92rem] leading-tight font-medium transition max-[359px]:text-[0.8rem] hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
  >
    {children}
  </button>
);

export function StudioMeja({ cadangan }: { cadangan: string }) {
  const { r, setR } = useRancangan();
  const [buka, setBuka] = useState<Tab>('ukuran');
  const [keadaan, setKeadaan] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [garis, setGaris] = useState<Garis | null>(null);
  const [skala, setSkala] = useState(1); // tulisan ukuran ikut membesar di layar besar
  const [atas, setAtas] = useState(false);
  const [disalin, setDisalin] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const tulisan = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const studio = useRef<Studio | null>(null);
  const terbaru = useRef(r);
  const putar = useRef<{ x: number; y: number } | null>(null);
  const tarik = useRef<{ s: Sisi; x: number; y: number; v: number; ex: number; ey: number } | null>(
    null,
  );

  const { batas, label } = jenisMeja[r.jenis];
  const x = ringkas(r);
  const ubah = useCallback((b: Partial<Rancangan>) => setR((q) => ({ ...q, ...b })), [setR]);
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
          () => setGaris(hitungGaris(s, terbaru.current)),
        );
        studio.current = s;
        const tata = () => {
          const lebar = window.matchMedia('(min-width: 1024px)').matches;
          const teks = tulisan.current!;
          const bawahTeks = teks.offsetTop + teks.offsetHeight;
          s.atur({
            w: el.clientWidth,
            h: el.clientHeight,
            atas: lebar ? Math.min(bawahTeks - 90, el.clientHeight * 0.36) : bawahTeks + 6,
            kanan: lebar ? el.clientWidth - panel.current!.offsetLeft + 20 : 0,
            bawah: lebar ? 40 : el.clientWidth > 540 ? 20 : 62,
          });
          setSkala(parseFloat(getComputedStyle(document.documentElement).fontSize) / 17);
        };
        tata();
        s.perbarui(terbaru.current);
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
    terbaru.current = r;
    studio.current?.perbarui(r);
  }, [r]);

  const pegangan = (s: 'p' | 'l') => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (!garis) return;
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      const [a, b] = garis[s];
      const bagi = r[s] * 2; // tumbuh ke dua sisi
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

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(linkRancangan(r));
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  const alat =
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14212b]/80 px-3.5 text-[0.9rem] font-medium whitespace-nowrap text-white backdrop-blur-sm transition hover:bg-[#14212b] max-[339px]:px-2.5 max-[339px]:text-[0.78rem]';

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="relative flex flex-col bg-[#5f717c] lg:min-h-[max(100svh,41rem)]"
    >
      <div
        ref={kotak}
        className="relative flex flex-1 flex-col overflow-hidden pt-[4.5rem] pb-[clamp(15rem,46svh,34rem)] sm:pb-[clamp(19rem,50svh,44rem)] rebah:pb-[62svh] lg:pb-0"
      >
        <canvas
          ref={kanvas}
          role="img"
          tabIndex={0}
          aria-label={`Gambar 3D ${label.toLowerCase()} ${x.ukuran}, ${x.kursi}. Putar dengan panah kiri dan kanan.`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            putar.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            const d = putar.current;
            if (!d) return;
            studio.current?.putar(
              (e.clientX - d.x) * 0.009,
              e.pointerType === 'mouse' ? (e.clientY - d.y) * 0.004 : 0,
            );
            setAtas(!!studio.current?.dariAtas);
            putar.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => (putar.current = null)}
          onPointerCancel={() => (putar.current = null)}
          onKeyDown={(e) => {
            const a = { ArrowLeft: -0.25, ArrowRight: 0.25 }[e.key];
            if (a) {
              e.preventDefault();
              studio.current?.putar(a);
            }
          }}
          className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 focus-visible:outline-offset-[-4px] active:cursor-grabbing ${keadaan === 'siap' ? 'opacity-100' : 'opacity-0'}`}
        />
        <div ref={tulisan} className="pointer-events-none relative z-10 text-white">
          {/* Supaya judul terbaca di atas lis dinding */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-[4.5rem] -bottom-14 bg-gradient-to-b from-[#1b2a35] from-35% via-[#1b2a35]/90 via-80% to-transparent"
          />
          <div className="wrap relative">
            <div className="pt-4 sm:pt-8 rebah:pt-1 lg:pt-[clamp(1rem,4svh,3.5rem)]">
              <h1
                id="judul-utama"
                className="max-w-[15ch] font-display text-[clamp(1.75rem,1rem+5vw,4.2rem)] leading-[1.02] text-balance rebah:max-w-none rebah:text-[1.6rem] lg:max-w-[calc(100%-26rem)] lg:text-[clamp(2.6rem,1.2rem+3.2vw,6.5rem)]"
              >
                Satu papan kayu, jadi meja Anda
              </h1>
              <p className="mt-3 max-w-[34rem] text-[1rem] rebah:hidden leading-relaxed text-white/90 sm:text-[1.08rem] lg:mt-4">
                Putar mejanya, tarik titik hijau, dan pilih papannya. Kami buatkan di Jepara dari
                kayu suar atau jati.
              </p>
            </div>
          </div>
        </div>

        {/* Garis ukur */}
        {keadaan === 'siap' && garis && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[11] size-full overflow-hidden select-none"
          >
            {(['p', 'l', 't'] as const).map((s) => {
              const [a, b] = garis[s];
              const panjang = Math.hypot(b.x - a.x, b.y - a.y);
              if (panjang < 26) return null;
              const tx = Math.max((a.x + b.x) / 2, 24 * skala);
              const ty = (a.y + b.y) / 2;
              const teks = `${r[s]}`;
              return (
                <g key={s}>
                  <path
                    d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
                    stroke="#fff"
                    strokeWidth={1.5 * skala}
                  />
                  {s !== 'l' && <circle cx={a.x} cy={a.y} r={3 * skala} fill="#fff" />}
                  <circle cx={b.x} cy={b.y} r={3 * skala} fill="#fff" />
                  <rect
                    x={tx - 21 * skala}
                    y={ty - 12 * skala}
                    width={42 * skala}
                    height={24 * skala}
                    rx={12 * skala}
                    fill="#14212b"
                  />
                  <text
                    x={tx}
                    y={ty + 5 * skala}
                    fontSize={14 * skala}
                    textAnchor="middle"
                    className="fill-white font-semibold tabular-nums"
                  >
                    {teks}
                  </text>
                  {s !== 't' && (
                    <g
                      ref={tahanGulir}
                      {...pegangan(s)}
                      className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing"
                    >
                      <circle cx={b.x} cy={b.y} r={22 * Math.max(1, skala)} fill="transparent" />
                      <circle
                        cx={b.x}
                        cy={b.y}
                        r={9 * skala}
                        fill="#9ad53b"
                        stroke="#14212b"
                        strokeWidth="2"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        )}
        {keadaan === 'gagal' && (
          <span className="absolute inset-x-4 bottom-16 h-[38svh] overflow-hidden rounded-xl lg:right-[26rem] lg:left-12 lg:h-[46svh]">
            <Image src={cadangan} alt="Meja kayu suar" fill sizes="70vw" className="object-cover" />
          </span>
        )}

        <div className="wrap absolute inset-x-0 bottom-3 z-10 flex flex-wrap gap-2 lg:bottom-6 lg:pr-[27rem]">
          {keadaan === 'siap' && (
            <>
              <button
                type="button"
                className={alat}
                onClick={() => ubah({ papan: (r.papan + 1) % 1000 })}
              >
                <FontAwesomeIcon icon={faArrowsRotate} className="size-3.5" />
                Ganti papan
              </button>
              <button
                type="button"
                className={alat}
                aria-pressed={atas}
                onClick={() => {
                  studio.current?.atas(!atas);
                  setAtas(!atas);
                }}
              >
                <FontAwesomeIcon icon={atas ? faCube : faTableCellsLarge} className="size-3.5" />
                {atas ? 'Dari samping' : 'Dari atas'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Panel pengatur: di bawah gambar pada HP, mengambang di kanan pada layar lebar */}
      <div
        ref={panel}
        className="relative z-20 bg-background text-foreground lg:absolute lg:right-[max(clamp(1rem,4vw,3rem),calc((100vw-90rem)/2+3rem))] lg:bottom-6 lg:w-[23rem] lg:rounded-2xl lg:shadow-2xl lg:shadow-black/30"
      >
        <div className="mx-auto w-full max-w-[90rem] px-[clamp(1rem,4vw,3rem)] py-4 lg:px-5 lg:py-5">
          <div
            role="group"
            aria-label="Jenis"
            className="grid grid-cols-3 gap-1.5 max-[219px]:grid-cols-1"
          >
            {(Object.keys(jenisMeja) as Jenis[]).map((j) => (
              <Pil
                key={j}
                aktif={r.jenis === j}
                onClick={() => r.jenis !== j && ubah({ jenis: j, ...jenisMeja[j].awal })}
              >
                {jenisMeja[j].label}
              </Pil>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Pengaturan"
            className="mt-3 flex max-[219px]:flex-wrap border-b border-line"
          >
            {tab
              .filter((q) => q.id !== 'kursi' || r.jenis === 'makan')
              .map((q) => (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  id={`tab-${q.id}`}
                  aria-controls="isi-tab"
                  aria-selected={buka === q.id}
                  onClick={() => setBuka(q.id)}
                  className="-mb-px min-h-11 flex-1 border-b-2 max-[219px]:basis-1/2 border-transparent text-[0.95rem] text-muted transition hover:text-foreground aria-selected:border-accent-text aria-selected:font-semibold aria-selected:text-foreground max-[279px]:text-[0.78rem]"
                >
                  {q.label}
                </button>
              ))}
          </div>

          <div
            id="isi-tab"
            role="tabpanel"
            aria-labelledby={`tab-${buka}`}
            className="flex min-h-[10.5rem] flex-col justify-center gap-3 py-3"
          >
            {(buka === 'ukuran' || (buka === 'kursi' && r.jenis !== 'makan')) &&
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
            {buka === 'bentuk' && (
              <>
                <div role="group" aria-label="Tepi papan" className="grid grid-cols-2 gap-1.5">
                  <Pil aktif={r.tepi === 'alami'} onClick={() => ubah({ tepi: 'alami' })}>
                    Tepi alami
                  </Pil>
                  <Pil aktif={r.tepi === 'lurus'} onClick={() => ubah({ tepi: 'lurus' })}>
                    {r.jenis === 'kopi' ? 'Bulat rapi' : 'Tepi lurus'}
                  </Pil>
                </div>
                <div role="group" aria-label="Kaki" className="grid grid-cols-2 gap-1.5">
                  {pilihanKaki.map((k) => (
                    <Pil key={k.id} aktif={r.kaki === k.id} onClick={() => ubah({ kaki: k.id })}>
                      {k.label}
                    </Pil>
                  ))}
                </div>
              </>
            )}
            {buka === 'kursi' && r.jenis === 'makan' && (
              <>
                <div role="group" aria-label="Tempat duduk" className="grid grid-cols-3 gap-1.5">
                  {pilihanDuduk.map((d) => (
                    <Pil key={d.id} aktif={r.duduk === d.id} onClick={() => ubah({ duduk: d.id })}>
                      {d.label}
                    </Pil>
                  ))}
                </div>
                <div role="group" aria-label="Model kursi" className="grid grid-cols-3 gap-1.5">
                  {pilihanJok.map((j) => (
                    <Pil
                      key={j.id}
                      aktif={r.jok === j.id && r.duduk !== 'kosong'}
                      onClick={() =>
                        ubah({ jok: j.id, ...(r.duduk === 'kosong' ? { duduk: 'kursi' } : {}) })
                      }
                    >
                      {j.label}
                    </Pil>
                  ))}
                </div>
                <p className="text-[0.92rem] text-muted">
                  {x.orang
                    ? `Muat sekitar ${x.orang} orang, jaraknya kira-kira 60 cm per orang.`
                    : 'Hanya mejanya, tanpa kursi.'}
                </p>
              </>
            )}
            {buka === 'warna' && (
              <div role="group" aria-label="Warna kayu" className="grid grid-cols-2 gap-1.5">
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
                      style={{ backgroundColor: w.contoh }}
                    />
                    <span className="min-w-0 first-letter:uppercase [overflow-wrap:anywhere]">
                      {w.nama}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="border-t border-line pt-3 text-[0.95rem] leading-snug" aria-live="polite">
            <span className="font-semibold tabular-nums">{x.ukuran}</span>
            <span className="text-muted">
              {' '}
              · {warnaKayu[r.warna]!.nama}
              {perSisi(r) > 0 && ` · ${x.kursi}`}
            </span>
          </p>
          <a
            href={buildWhatsAppLink(pesanRancangan(r))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-4 text-center leading-tight font-semibold text-accent-ink transition hover:brightness-105"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya harga meja ini
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
          <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-[0.92rem] font-medium">
            <a href="#ruang" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <FontAwesomeIcon icon={faRulerCombined} className="size-3.5 text-accent-text" />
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
              onClick={() => setR(() => awal)}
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
