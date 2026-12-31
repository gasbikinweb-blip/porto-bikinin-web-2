'use client';

// Bagian utama Beranda: isi ukuran ruang, taruh barang bentuk maket, geser, lalu lihat muat atau tidak.
// Rancangannya bisa dibagikan lewat link /#ruang=..., dan model dari Koleksi dibuka lewat /#coba=<slug>.
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCheck,
  faCube,
  faDoorOpen,
  faLink,
  faMinus,
  faPlus,
  faRotateLeft,
  faRotateRight,
  faTableCells,
  faTrashCan,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { categories, products } from '@/data/katalog';
import type { Denah, Titik } from '@/lib/denah';
import {
  barangBaru,
  barangTeks,
  batasRuang,
  batasSisi,
  celah,
  dariKode,
  infoBarang,
  infoRuang,
  keKode,
  MAKS_BARANG,
  maksKursi,
  meter,
  periksa,
  ruangAwal,
  ruangUntuk,
  tambah,
  ubahBarang,
  ubahUkuran,
  warnaKayu,
  type Arah,
  type Barang,
  type Jenis,
  type JenisRuang,
  type Ruang,
} from '@/lib/ruang';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';

type Garis = { a: Titik; b: Titik; teks: string; ruang?: boolean };
const linkRuang = (r: Ruang) => new URL(`/#ruang=${keKode(r)}`, siteConfig.url).href;
/** Model Koleksi yang sedang dicoba, disebut di pesan WhatsApp */
type Asal = { jenis: JenisRuang; id: number; nama: string };
const pesan = (r: Ruang, asal: Asal | null) =>
  [
    `Halo ${siteConfig.name}, saya menyusun ${infoRuang[r.jenis].label.toLowerCase()} di website:`,
    `Ukuran ruang: ${meter(r.p)} x ${meter(r.l)} m`,
    ...r.barang.map(
      (b, i) =>
        `${i + 1}. ${barangTeks(b)}${asal?.jenis === r.jenis && asal.id === b.id ? ` (model ${asal.nama})` : ''}`,
    ),
    `Warna kayu: ${warnaKayu[r.warna]!.nama}`,
    'Boleh info model yang cocok dan harganya?',
    '',
    linkRuang(r),
  ].join('\n');

/** Garis ukur di atas gambar: ukuran ruang, dan jarak kosong di sekitar barang yang dipilih */
function hitungGaris(d: Denah, r: Ruang, pilih: number): Garis[] {
  const [dx, dz] = d.dekat();
  const x = dx > 0 ? r.p + 16 : -16;
  const z = dz > 0 ? r.l + 16 : -16;
  const hasil: Garis[] = [
    { a: d.layar(0, 0, z), b: d.layar(r.p, 0, z), teks: `${meter(r.p)} m`, ruang: true },
    { a: d.layar(x, 0, 0), b: d.layar(x, 0, r.l), teks: `${meter(r.l)} m`, ruang: true },
  ];
  const b = r.barang.find((q) => q.id === pilih);
  if (b)
    for (const c of celah(r, b))
      if (c.cm >= 8)
        hasil.push({
          a: d.layar(c.dari[0], 1, c.dari[1]),
          b: d.layar(c.ke[0], 1, c.ke[1]),
          teks: `${c.cm}`,
        });
  return hasil;
}

/** Semua barang boleh di ruang mana pun; yang lazim di ruang itu ditaruh di depan */
const urutBarang = (j: JenisRuang) => [
  ...new Set([...infoRuang[j].pilihan, ...(Object.keys(infoBarang) as Jenis[])]),
];

const pil =
  'inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3 text-[0.92rem] leading-tight font-medium transition hover:border-foreground disabled:opacity-40 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[279px]:px-2 max-[279px]:text-[0.8rem]';
const kecil = 'inline-flex min-h-11 items-center gap-2 hover:underline';

/** Penggeser dengan angka yang juga bisa diketik. Nilai selalu dalam cm; ruang ditampilkan dalam meter */
function Geser({
  label,
  nilai,
  batas,
  satuan = 'cm',
  ubah,
}: {
  label: string;
  nilai: number;
  batas: readonly [number, number];
  satuan?: 'cm' | 'm';
  ubah: (v: number) => void;
}) {
  const [ketik, setKetik] = useState<string | null>(null);
  const tampil = satuan === 'm' ? meter(nilai) : String(nilai);
  const pakai = () => {
    const v = parseFloat((ketik ?? '').replace(',', '.'));
    setKetik(null);
    if (!Number.isFinite(v)) return;
    // "325" di kolom meter jelas maksudnya sentimeter
    const cm = Math.round(satuan === 'm' && v < 20 ? v * 100 : v);
    ubah(Math.min(batas[1], Math.max(batas[0], cm)));
  };
  return (
    <div className="grid grid-cols-[4.6rem_minmax(0,1fr)_5rem] items-center gap-2 text-[0.95rem] max-[279px]:grid-cols-[minmax(0,1fr)_auto]">
      <span className="text-muted">{label}</span>
      <input
        type="range"
        aria-label={label}
        min={batas[0]}
        max={batas[1]}
        step={5}
        value={nilai}
        aria-valuetext={`${tampil} ${satuan}`}
        onChange={(e) => ubah(Number(e.target.value))}
        className="h-10 w-full min-w-0 accent-[var(--accent-text)] max-[279px]:order-3 max-[279px]:col-span-2"
      />
      <span className="flex items-center gap-1 font-semibold">
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${label}, ketik angka dalam ${satuan === 'm' ? 'meter' : 'sentimeter'}`}
          value={ketik ?? tampil}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setKetik(e.target.value)}
          onBlur={pakai}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          className="h-9 w-[3.3rem] min-w-0 rounded-md border border-line bg-surface px-1.5 text-right text-[1rem] tabular-nums transition hover:border-foreground"
        />
        {satuan}
      </span>
    </div>
  );
}

export function RancangRuang({ cadangan }: { cadangan: string }) {
  const [semua, setSemua] = useState(ruangAwal);
  const [jenis, setJenis] = useState<JenisRuang>('makan');
  const [pilih, setPilih] = useState(0);
  const [tab, setTab] = useState<'ruang' | 'barang'>('ruang');
  const [keadaan, setKeadaan] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [garis, setGaris] = useState<Garis[]>([]);
  const [skala, setSkala] = useState(1); // tulisan ukuran ikut membesar di layar besar
  const [zoom, setZoom] = useState(1);
  const [atas, setAtas] = useState(false);
  const [asal, setAsal] = useState<Asal | null>(null);
  const [penuh, setPenuh] = useState(false);
  const [disalin, setDisalin] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const denah = useRef<Denah | null>(null);
  const tarik = useRef<{ id: number; dx: number; dz: number; x: number; y: number; jauh: number }>(
    null,
  );

  const jari = useRef(new Map<number, { x: number; y: number }>());
  const ubahZoom = (kali: number) => setZoom(denah.current?.zoom(kali) ?? 1);
  const jarakJari = () => {
    const [a, b] = [...jari.current.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  const angkatJari = (id: number) => {
    jari.current.delete(id);
    if (!jari.current.size) denah.current?.tahanFokus(false);
  };

  const r = semua[jenis];
  const masalah = useMemo(() => periksa(r), [r]);
  const dipilih = r.barang.find((b) => b.id === pilih);
  // Yang ditampilkan lebih dulu: masalah barang yang sedang diatur
  const m = masalah.find((x) => x.ids.includes(pilih)) ?? masalah[0];
  const merah = masalah.some((x) => x.berat && x.ids.includes(pilih));
  const terbaru = useRef({ r, pilih, merah });

  const ubah = (f: (q: Ruang) => Ruang) => {
    setPenuh(false);
    setSemua((s) => ({ ...s, [jenis]: f(s[jenis]) }));
  };
  const ubahDipilih = (isi: Partial<Barang>) => ubah((q) => ubahBarang(q, pilih, isi));
  const pilihBarang = (id: number) => {
    setPilih(id);
    if (id) setTab('barang');
  };
  const pasang = (b: Barang) => {
    const h = r.barang.length < MAKS_BARANG ? tambah(r, b) : null;
    setPenuh(!h);
    if (!h) return;
    setSemua((s) => ({ ...s, [jenis]: h.ruang }));
    pilihBarang(h.id);
  };

  // Link rancangan yang dibagikan, atau satu model dari Koleksi
  useEffect(() => {
    const baca = () => {
      const kode = location.hash.match(/^#ruang=([\w.,]+)$/)?.[1];
      const slug = location.hash.match(/^#coba=([\w-]+)$/)?.[1];
      const model = products.find((p) => p.slug === slug);
      const ruang = kode ? dariKode(kode) : null;
      const h = ruang ? { ruang, id: 0 } : model ? ruangUntuk(model) : null;
      if (!h) return;
      setSemua((s) => ({ ...s, [h.ruang.jenis]: h.ruang }));
      setJenis(h.ruang.jenis);
      setAsal(!ruang && model ? { jenis: h.ruang.jenis, id: h.id, nama: model.name } : null);
      setPilih(h.id);
      setTab(h.id ? 'barang' : 'ruang');
      window.scrollTo({ top: 0 });
    };
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);

  // Pustaka 3D diunduh terpisah setelah halaman tampil
  useEffect(() => {
    let batal = false;
    let ro: ResizeObserver | undefined;
    const c = kanvas.current!;
    // Satu jari di atas barang = menggeser barang, dua jari = zoom; selain itu halaman tetap bisa digulir
    const tahan = (e: TouchEvent) => {
      const b = c.getBoundingClientRect();
      const t = e.touches[0]!;
      if (e.touches.length > 1 || denah.current?.kena(t.clientX - b.left, t.clientY - b.top))
        e.preventDefault();
    };
    c.addEventListener('touchstart', tahan, { passive: false });
    // Ctrl + scroll, atau cubit di touchpad. Scroll biasa tetap menggulir halaman
    const roda = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const d = Math.min(60, Math.max(-60, e.deltaY));
      setZoom(denah.current?.zoom(Math.exp(-d * 0.006)) ?? 1);
    };
    c.addEventListener('wheel', roda, { passive: false });
    import('@/lib/denah')
      .then(({ Denah }) => {
        const el = kotak.current;
        if (batal || !el) return;
        const d: Denah = new Denah(c, () =>
          setGaris(hitungGaris(d, terbaru.current.r, terbaru.current.pilih)),
        );
        denah.current = d;
        const tata = () => {
          d.ukuran(el.clientWidth, el.clientHeight);
          setSkala(parseFloat(getComputedStyle(document.documentElement).fontSize) / 17);
        };
        tata();
        const t = terbaru.current;
        d.perbarui(t.r, t.pilih, t.merah);
        // Satu kabinet dibiarkan terbuka, supaya langsung terlihat bahwa isinya bisa dibuka
        const k = t.r.barang.find((b) => b.jenis === 'bufet');
        if (k) d.buka(k.id, true);
        setKeadaan('siap');
        ro = new ResizeObserver(tata);
        ro.observe(el);
      })
      .catch(() => setKeadaan('gagal'));
    return () => {
      batal = true;
      ro?.disconnect();
      c.removeEventListener('touchstart', tahan);
      c.removeEventListener('wheel', roda);
      denah.current?.buang();
      denah.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    terbaru.current = { r, pilih, merah };
    denah.current?.perbarui(r, pilih, merah);
  }, [r, pilih, merah]);

  const diKanvas = (e: React.PointerEvent) => {
    const b = kanvas.current!.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top] as const;
  };
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(linkRuang(r));
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  const info = dipilih && infoBarang[dipilih.jenis];
  const status = penuh
    ? { judul: 'Tidak ada tempat lagi', teks: 'Perbesar ruangnya, atau hapus salah satu barang.' }
    : (m ??
      (r.barang.length
        ? { judul: 'Muat', teks: 'Tidak ada yang bertumpuk, dan ruang geraknya cukup.' }
        : {
            judul: 'Ruangnya masih kosong',
            teks: 'Tambahkan barang yang Anda mau dari tab Barang.',
          }));
  const aman = !penuh && !m && r.barang.length > 0;

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="flex flex-col pt-[4.5rem] lg:grid lg:min-h-[max(100svh,44rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:px-[max(clamp(1rem,4vw,3rem),calc((100vw-90rem)/2+3rem))]"
    >
      <div className="contents min-w-0 lg:flex lg:flex-col">
        <div className="px-[clamp(1rem,4vw,3rem)] pt-5 pb-3 sm:pt-8 lg:px-0 lg:pt-[clamp(1rem,4svh,3rem)] rebah:pt-3">
          <h1
            id="judul-utama"
            className="font-display text-[clamp(2rem,1rem+5.4vw,3.6rem)] leading-[1] text-balance rebah:text-[1.8rem] lg:text-[clamp(2.4rem,0.9rem+2.5vw,4.6rem)]"
          >
            Coba dulu di ruangan Anda
          </h1>
          <p className="mt-3 max-w-[36rem] text-[1rem] leading-relaxed text-muted sm:text-[1.08rem] rebah:hidden">
            Isi ukuran ruangnya, pilih sendiri barangnya, lalu geser. Langsung kelihatan muat atau
            tidak.
          </p>
        </div>

        <div
          ref={kotak}
          className="relative z-10 h-[clamp(15rem,40svh,44rem)] shrink-0 overflow-hidden bg-background max-lg:[@media(min-height:560px)]:sticky max-lg:[@media(min-height:560px)]:top-[4.5rem] lg:h-auto lg:min-h-[24rem] lg:flex-1 rebah:h-[82svh]"
        >
          <canvas
            ref={kanvas}
            role="img"
            tabIndex={0}
            aria-label={`Gambar 3D ${infoRuang[jenis].label.toLowerCase()} ${meter(r.p)} x ${meter(r.l)} meter berisi ${r.barang.map(barangTeks).join('; ') || 'ruang kosong'}. ${dipilih ? 'Geser barang yang dipilih dengan tombol panah.' : 'Putar dengan panah kiri dan kanan.'}`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              jari.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              denah.current?.tahanFokus(jari.current.size === 1);
              if (jari.current.size > 1) {
                tarik.current = null;
                return;
              }
              const [x, y] = diKanvas(e);
              const id = denah.current?.kena(x, y) ?? 0;
              const b = r.barang.find((q) => q.id === id);
              const t = denah.current?.diLantai(x, y);
              if (b) pilihBarang(id);
              tarik.current = {
                id: b && t ? id : 0,
                dx: b && t ? b.x - t[0] : 0,
                dz: b && t ? b.z - t[1] : 0,
                x: e.clientX,
                y: e.clientY,
                jauh: 0,
              };
            }}
            onPointerMove={(e) => {
              if (jari.current.size > 1 && jari.current.has(e.pointerId)) {
                const lama = jarakJari();
                jari.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                if (lama > 10) ubahZoom(jarakJari() / lama);
                return;
              }
              const d = tarik.current;
              if (!d) return;
              const [gx, gy] = [e.clientX - d.x, e.clientY - d.y];
              d.jauh += Math.hypot(gx, gy);
              d.x = e.clientX;
              d.y = e.clientY;
              if (!d.id) {
                denah.current?.putar(-gx * 0.008, e.pointerType === 'mouse' ? gy * 0.005 : 0);
                return;
              }
              if (d.jauh < 6) return;
              const t = denah.current?.diLantai(...diKanvas(e));
              if (!t) return;
              const [x, z] = [t[0] + d.dx, t[1] + d.dz].map((v) => Math.round(v / 5) * 5);
              ubah((q) => ubahBarang(q, d.id, { x, z }, 12));
            }}
            onPointerUp={(e) => {
              angkatJari(e.pointerId);
              const d = tarik.current;
              tarik.current = null;
              if (!d || d.jauh >= 6) return;
              if (d.id) denah.current?.buka(d.id);
              else setPilih(0);
            }}
            onPointerCancel={(e) => {
              angkatJari(e.pointerId);
              tarik.current = null;
            }}
            onKeyDown={(e) => {
              const a = {
                ArrowLeft: [-5, 0],
                ArrowRight: [5, 0],
                ArrowUp: [0, -5],
                ArrowDown: [0, 5],
              }[e.key];
              if (a && dipilih) ubahDipilih({ x: dipilih.x + a[0]!, z: dipilih.z + a[1]! });
              else if (a?.[0]) denah.current?.putar(-a[0] * 0.05);
              else if (e.key === 'Enter' && dipilih) denah.current?.buka(pilih);
              else if (e.key === '+' || e.key === '=') ubahZoom(1.35);
              else if (e.key === '-') ubahZoom(1 / 1.35);
              else if (e.key === 'Escape') setPilih(0);
              else return;
              e.preventDefault();
            }}
            className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 focus-visible:outline-offset-[-4px] active:cursor-grabbing ${keadaan === 'siap' ? 'opacity-100' : 'opacity-0'}`}
          />

          {keadaan === 'siap' && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full overflow-hidden select-none"
            >
              {garis.map((g, i) => {
                const panjang = Math.hypot(g.b.x - g.a.x, g.b.y - g.a.y);
                const w = (g.teks.length * 8.2 + 14) * skala;
                if (panjang < (g.ruang ? 40 : 20)) return null;
                const [x, y] = [(g.a.x + g.b.x) / 2, (g.a.y + g.b.y) / 2];
                return (
                  <g key={i}>
                    <path
                      d={`M${g.a.x} ${g.a.y}L${g.b.x} ${g.b.y}`}
                      stroke={g.ruang ? 'var(--foreground)' : merah ? '#d8261c' : '#1b84c9'}
                      strokeWidth={(g.ruang ? 1.5 : 2) * skala}
                      strokeDasharray={g.ruang ? undefined : `${5 * skala} ${4 * skala}`}
                    />
                    <rect
                      x={x - w / 2}
                      y={y - 12 * skala}
                      width={w}
                      height={24 * skala}
                      rx={5 * skala}
                      fill={g.ruang ? 'var(--foreground)' : merah ? '#b71d15' : '#14639a'}
                    />
                    <text
                      x={x}
                      y={y + 5 * skala}
                      fontSize={14 * skala}
                      textAnchor="middle"
                      fill={g.ruang ? 'var(--background)' : '#fff'}
                      className="font-semibold tabular-nums"
                    >
                      {g.teks}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
          {keadaan === 'siap' && (
            <div
              role="group"
              aria-label="Zoom"
              className="absolute top-2 right-[clamp(1rem,4vw,3rem)] grid overflow-hidden rounded-lg border border-line bg-surface lg:right-0"
            >
              {(
                [
                  [1.35, 'Perbesar', faPlus, zoom >= 3],
                  [1 / 1.35, 'Perkecil', faMinus, zoom <= 1],
                ] as const
              ).map(([kali, nama, ikon, mentok]) => (
                <button
                  key={nama}
                  type="button"
                  title={nama}
                  disabled={mentok}
                  onClick={() => ubahZoom(kali)}
                  className="grid size-11 place-items-center transition first:border-b first:border-line hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35"
                >
                  <FontAwesomeIcon icon={ikon} className="size-4" />
                  <span className="sr-only">{nama}</span>
                </button>
              ))}
            </div>
          )}
          {keadaan === 'gagal' && (
            <Image
              src={cadangan}
              alt="Set meja makan jati dengan daun marmer"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[50%_75%] lg:rounded-xl"
            />
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-[clamp(1rem,4vw,3rem)] py-2 text-[0.92rem] lg:px-0 lg:pb-5">
          <p className="max-w-[30rem] leading-snug text-muted">
            Gambaran ukuran, bukan bentuk akhir.{' '}
            <Link href="/koleksi/" className="font-semibold text-accent-text underline">
              Lihat foto modelnya
            </Link>
          </p>
          {keadaan === 'siap' && (
            <button
              type="button"
              onClick={() => {
                denah.current?.dariAtas(!atas);
                setAtas(!atas);
              }}
              className={`${kecil} font-medium`}
            >
              <FontAwesomeIcon
                icon={atas ? faCube : faTableCells}
                className="size-3.5 text-accent-text"
              />
              {atas ? 'Lihat miring' : 'Lihat dari atas'}
            </button>
          )}
        </div>
      </div>

      {/* Panel pengatur: di bawah gambar pada HP, di kanan pada layar lebar */}
      <div className="px-[clamp(1rem,4vw,3rem)] pb-4 lg:flex lg:w-[25rem] lg:items-center lg:py-5 lg:pr-0 lg:pl-8">
        <div className="w-full lg:rounded-xl lg:bg-surface-2/60 lg:p-5">
          <div role="group" aria-label="Jenis ruang" className="grid grid-cols-3 gap-1.5">
            {(Object.keys(infoRuang) as JenisRuang[]).map((j) => (
              <button
                key={j}
                type="button"
                aria-pressed={j === jenis}
                onClick={() => {
                  if (j === jenis) return;
                  setPenuh(false);
                  setPilih(0);
                  setJenis(j);
                }}
                className={`${pil} px-1.5!`}
              >
                {infoRuang[j].label}
              </button>
            ))}
          </div>

          <div role="tablist" aria-label="Pengaturan" className="mt-3 flex border-b border-line">
            {(['ruang', 'barang'] as const).map((q) => (
              <button
                key={q}
                type="button"
                role="tab"
                id={`tab-${q}`}
                aria-controls="isi-tab"
                aria-selected={tab === q}
                onClick={() => setTab(q)}
                className="-mb-px min-h-11 flex-1 border-b-2 border-transparent text-[0.95rem] text-muted transition hover:text-foreground aria-selected:border-accent-text aria-selected:font-semibold aria-selected:text-foreground"
              >
                {q === 'ruang' ? 'Ruang & warna' : `Barang (${r.barang.length})`}
              </button>
            ))}
          </div>

          <div
            id="isi-tab"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            className="grid content-start gap-3 py-3 lg:min-h-[23rem]"
          >
            {tab === 'ruang' ? (
              <>
                <div>
                  {(['p', 'l'] as const).map((s) => (
                    <Geser
                      key={s}
                      label={s === 'p' ? 'Lebar' : 'Panjang'}
                      nilai={r[s]}
                      batas={batasRuang}
                      satuan="m"
                      ubah={(v) => ubah((q) => ubahUkuran(q, { [s]: v }))}
                    />
                  ))}
                </div>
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
                      onClick={() => ubah((q) => ({ ...q, warna: k }))}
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
              </>
            ) : (
              <>
                {r.barang.length > 0 && (
                  <div
                    role="group"
                    aria-label="Barang di ruang ini"
                    className="flex flex-wrap gap-1.5"
                  >
                    {r.barang.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        aria-pressed={b.id === pilih}
                        onClick={() => setPilih(b.id === pilih ? 0 : b.id)}
                        className={pil}
                      >
                        {infoBarang[b.jenis].label}
                        {masalah.some((x) => x.ids.includes(b.id)) && (
                          <FontAwesomeIcon
                            icon={faTriangleExclamation}
                            className="size-3.5 text-[#d8691c]"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                )}
                {dipilih && info && (
                  <div className="border-y border-line py-2">
                    {(['p', 'l', 't'] as const).map((s, i) =>
                      dipilih.bulat && s === 'l' ? null : (
                        <Geser
                          key={s}
                          label={dipilih.bulat && s === 'p' ? 'Diameter' : info.sisi[i]!}
                          nilai={dipilih[s]}
                          batas={batasSisi(dipilih, s)}
                          ubah={(v) => ubahDipilih({ [s]: v })}
                        />
                      ),
                    )}
                    {dipilih.jenis === 'makan' && (
                      <div className="flex min-h-11 items-center justify-between text-[0.95rem]">
                        <span className="text-muted">Kursi</span>
                        <span className="flex items-center gap-1">
                          {([-1, 1] as const).map((d) => (
                            <button
                              key={d}
                              type="button"
                              disabled={
                                d < 0 ? !dipilih.kursi : dipilih.kursi >= maksKursi(dipilih)
                              }
                              onClick={() => ubahDipilih({ kursi: dipilih.kursi + d })}
                              className={`${pil} w-11 px-0! ${d > 0 ? 'order-3' : ''}`}
                            >
                              <FontAwesomeIcon
                                icon={d < 0 ? faMinus : faPlus}
                                className="size-3.5"
                              />
                              <span className="sr-only">{d < 0 ? 'Kurangi' : 'Tambah'} kursi</span>
                            </button>
                          ))}
                          <span
                            className="order-2 w-9 text-center font-semibold tabular-nums"
                            aria-live="polite"
                          >
                            {dipilih.kursi}
                          </span>
                        </span>
                      </div>
                    )}
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => ubahDipilih({ arah: ((dipilih.arah + 1) % 4) as Arah })}
                        className={pil}
                      >
                        <FontAwesomeIcon icon={faRotateRight} className="size-3.5" />
                        Putar
                      </button>
                      {(dipilih.jenis === 'makan' || dipilih.jenis === 'mejatamu') && (
                        <button
                          type="button"
                          aria-pressed={dipilih.bulat}
                          onClick={() => ubahDipilih({ bulat: !dipilih.bulat })}
                          className={pil}
                        >
                          Bundar
                        </button>
                      )}
                      {dipilih.jenis === 'sofa' && (
                        <button
                          type="button"
                          aria-pressed={dipilih.sudut}
                          onClick={() => ubahDipilih({ sudut: !dipilih.sudut })}
                          className={pil}
                        >
                          Bentuk L
                        </button>
                      )}
                      {['lemari', 'bufet', 'tv', 'nakas'].includes(dipilih.jenis) && (
                        <button
                          type="button"
                          onClick={() => denah.current?.buka(pilih)}
                          className={pil}
                        >
                          <FontAwesomeIcon icon={faDoorOpen} className="size-3.5" />
                          Buka
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          ubah((q) => ({ ...q, barang: q.barang.filter((b) => b.id !== pilih) }));
                          if (asal?.jenis === jenis && asal.id === pilih) setAsal(null);
                          setPilih(0);
                        }}
                        className={pil}
                      >
                        <FontAwesomeIcon icon={faTrashCan} className="size-3.5" />
                        Hapus
                      </button>
                    </div>
                    <Link
                      href={`/koleksi/#kategori-${info.kategori}`}
                      className="mt-1 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-accent-text hover:underline"
                    >
                      Lihat {products.filter((p) => p.category === info.kategori).length} model{' '}
                      {categories.find((c) => c.id === info.kategori)!.label.toLowerCase()}
                      <FontAwesomeIcon icon={faArrowRight} className="size-3.5 shrink-0" />
                    </Link>
                  </div>
                )}
                {dipilih ? (
                  <button
                    type="button"
                    onClick={() => setPilih(0)}
                    className={`${pil} justify-self-start border-dashed`}
                  >
                    <FontAwesomeIcon icon={faPlus} className="size-3 text-accent-text" />
                    Tambah barang lain
                  </button>
                ) : (
                  <div role="group" aria-label="Tambah barang" className="flex flex-wrap gap-1.5">
                    {urutBarang(jenis).map((j) => (
                      <button
                        key={j}
                        type="button"
                        onClick={() => pasang(barangBaru(j))}
                        className={`${pil} border-dashed`}
                      >
                        <FontAwesomeIcon icon={faPlus} className="size-3 text-accent-text" />
                        {infoBarang[j].label}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div
            aria-live="polite"
            className="flex min-h-[5.6rem] gap-3 border-t border-line pt-3 leading-snug"
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white ${aman ? 'bg-wa' : 'bg-[#b8500f]'}`}
            >
              <FontAwesomeIcon icon={aman ? faCheck : faTriangleExclamation} className="size-3" />
            </span>
            <p className="min-w-0 text-[0.95rem]">
              <span className="block font-semibold">{status.judul}</span>
              <span className="text-muted">{status.teks}</span>
            </p>
          </div>
          <a
            href={buildWhatsAppLink(pesan(r, asal))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 items-center justify-center gap-2.5 rounded-lg bg-accent px-4 text-center leading-tight font-semibold text-accent-ink transition hover:brightness-110"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya model untuk ruang ini
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
          <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-[0.92rem] font-medium">
            <button type="button" onClick={salin} className={kecil}>
              <FontAwesomeIcon
                icon={disalin ? faCheck : faLink}
                className="size-3.5 text-accent-text"
              />
              <span aria-live="polite">{disalin ? 'Tersalin' : 'Salin link'}</span>
            </button>
            <button
              type="button"
              disabled={!r.barang.length}
              onClick={() => {
                ubah((q) => ({ ...q, barang: [] }));
                setAsal(null);
                setPilih(0);
                setTab('barang');
              }}
              className={`${kecil} disabled:opacity-40`}
            >
              <FontAwesomeIcon icon={faTrashCan} className="size-3.5 text-accent-text" />
              Kosongkan
            </button>
            <button
              type="button"
              onClick={() => {
                ubah(() => ruangAwal[jenis]);
                setAsal(null);
                setPilih(0);
              }}
              className={kecil}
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
