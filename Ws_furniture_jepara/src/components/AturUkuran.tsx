'use client';

// Pembuka Beranda: furnitur 3D (src/lib/panggung.ts) yang garis ukurnya bisa ditarik (mouse, jari, atau slider di bawahnya).
// Ukuran awal diambil dari model asli di koleksi. Hasilnya langsung menjadi pesan WhatsApp.
import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Jenis, Panggung, Titik, Ukuran } from '@/lib/panggung';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';

type Sumbu = keyof Ukuran;
type Batas = Partial<Record<Sumbu, [number, number]>>;
type Pilihan = {
  id: Jenis;
  label: string;
  nama: string;
  kata: string;
  awal: Ukuran;
  batas: Batas;
  model: string;
};

const pilihan: Pilihan[] = [
  {
    id: 'meja',
    label: 'Meja makan',
    nama: 'meja makan',
    kata: 'mejanya',
    awal: { p: 220, l: 100, t: 75 },
    batas: { p: [80, 300], l: [60, 120], t: [60, 110] },
    model: 'meja-makan-220-tebal',
  },
  {
    id: 'bufet',
    label: 'Bufet TV',
    nama: 'bufet TV',
    kata: 'bufetnya',
    awal: { p: 150, l: 45, t: 60 },
    batas: { p: [80, 280], l: [30, 60], t: [40, 100] },
    model: 'bufet-150',
  },
  {
    id: 'dipan',
    label: 'Dipan',
    nama: 'dipan',
    kata: 'dipannya',
    awal: { p: 180, l: 200, t: 92 },
    batas: { p: [90, 200], l: [180, 210] },
    model: 'dipan-180',
  },
  {
    id: 'lemari',
    label: 'Lemari',
    nama: 'lemari',
    kata: 'lemarinya',
    awal: { p: 180, l: 40, t: 140 },
    batas: { p: [60, 240], l: [30, 65], t: [80, 220] },
    model: 'lemari-sepatu',
  },
];

const warna = [
  { nama: 'jati terang', hex: '#dba768' },
  { nama: 'cokelat', hex: '#a9622f' },
  { nama: 'cokelat gelap', hex: '#6a4230' },
  { nama: 'hitam', hex: '#3b3937' },
];

const sebutan: Record<Sumbu, string> = { p: 'Panjang', l: 'Lebar', t: 'Tinggi' };

/** Ujung garis ukur di layar (px): panjang di depan, lebar di samping kanan, tinggi di kiri */
type Garis = Record<Sumbu, [Titik, Titik]>;
const hitungGaris = (g: Panggung, { p, l, t }: Ukuran): Garis => ({
  p: [g.layar(-p / 2, 0, l / 2 + 14), g.layar(p / 2, 0, l / 2 + 14)],
  l: [g.layar(p / 2 + 14, 0, l / 2), g.layar(p / 2 + 14, 0, -l / 2)],
  t: [g.layar(-p / 2 - 12, 0, l / 2), g.layar(-p / 2 - 12, t, l / 2)],
});

export function AturUkuran({ contoh }: { contoh: Record<string, { nama: string; foto: string }> }) {
  const [idx, setIdx] = useState(0);
  const [ukuran, setUkuran] = useState<Ukuran>(pilihan[0]!.awal);
  const [w, setW] = useState(0);
  const j = pilihan[idx]!;
  const c = warna[w]!;
  const kotak = useRef<HTMLDivElement>(null);
  const tulisan = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const panggung = useRef<Panggung | null>(null);
  const [keadaan, setKeadaan] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [garis, setGaris] = useState<Garis | null>(null);
  const tarik = useRef<{
    s: Sumbu;
    x: number;
    y: number;
    v: number;
    ex: number;
    ey: number;
  } | null>(null);
  const disentuh = useRef(false);

  const atur = (s: Sumbu, v: number) => {
    const b = j.batas[s];
    if (!b) return;
    disentuh.current = true;
    setUkuran((u) => ({ ...u, [s]: Math.min(b[1], Math.max(b[0], Math.round(v / 5) * 5)) }));
  };

  // Sekali saat dibuka: mejanya memanjang sebentar, tanda bahwa ukurannya bisa diubah
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const mulai = performance.now() + 900;
    const jalan = (now: number) => {
      if (disentuh.current) return;
      const x = Math.min(Math.max((now - mulai) / 1700, 0), 1);
      setUkuran((u) => ({ ...u, p: Math.round(220 + Math.sin(x * Math.PI) * 60) }));
      if (x < 1) raf = requestAnimationFrame(jalan);
    };
    raf = requestAnimationFrame(jalan);
    return () => cancelAnimationFrame(raf);
  }, []);

  const gambar = useCallback(() => {
    const g = panggung.current;
    if (!g) return;
    const b = j.batas;
    g.perbarui(j.id, ukuran, { p: b.p![1], l: b.l![1], t: b.t?.[1] ?? 92 }, c.hex);
    setGaris(hitungGaris(g, ukuran));
  }, [j, ukuran, c]);
  const gambarTerbaru = useRef(gambar);

  // Pustaka 3D diunduh terpisah setelah halaman tampil
  useEffect(() => {
    let batal = false;
    let ro: ResizeObserver | undefined;
    import('@/lib/panggung')
      .then(({ Panggung }) => {
        const el = kotak.current;
        if (batal || !el || !kanvas.current) return;
        const g = new Panggung(kanvas.current, () => {
          gambarTerbaru.current();
          setKeadaan('siap');
        });
        panggung.current = g;
        const tata = () => {
          const w = el.clientWidth;
          const h = el.clientHeight;
          const lebar = window.matchMedia('(min-width: 1024px)').matches;
          const teks = tulisan.current!;
          g.atur({
            w,
            h,
            kiri: lebar ? w * 0.36 : 0,
            atas: lebar ? 80 : teks.offsetTop + teks.offsetHeight + 8,
            bawah: 34,
          });
          gambarTerbaru.current();
        };
        ro = new ResizeObserver(tata);
        ro.observe(el);
      })
      .catch(() => setKeadaan('gagal'));
    return () => {
      batal = true;
      ro?.disconnect();
      panggung.current?.buang();
      panggung.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    gambarTerbaru.current = gambar;
    gambar();
  }, [gambar]);

  const pegangan = (s: Sumbu) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (!garis) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      // Pergeseran pegangan di layar untuk tiap 1 cm (panjang & lebar tumbuh ke dua sisi)
      const [a, b] = garis[s];
      const bagi = ukuran[s] * (s === 't' ? 1 : 2);
      tarik.current = {
        s,
        x: e.clientX,
        y: e.clientY,
        v: ukuran[s],
        ex: (b.x - a.x) / bagi,
        ey: (b.y - a.y) / bagi,
      };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = tarik.current;
      if (!d || d.s !== s) return;
      const maju = (e.clientX - d.x) * d.ex + (e.clientY - d.y) * d.ey;
      atur(s, d.v + maju / (d.ex * d.ex + d.ey * d.ey));
    },
    onPointerUp: () => (tarik.current = null),
    onPointerCancel: () => (tarik.current = null),
  });

  const { p, l, t } = ukuran;
  const teksUkuran = j.batas.t ? `${p} x ${l} x ${t} cm` : `${p} x ${l} cm`;
  const pesan = `Halo WS Furniture Jepara, saya ingin pesan ${j.nama} ukuran ${teksUkuran}, warna ${c.nama}. Boleh info harganya?`;
  const model = contoh[j.model]!;

  const sumbu = (['p', 'l', 't'] as const).filter((x) => j.batas[x]);
  const kursor = { p: 'cursor-ew-resize', l: 'cursor-nesw-resize', t: 'cursor-ns-resize' };

  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#e9e5dd] text-[#1b1e22]"
    >
      <div
        ref={kotak}
        className="relative flex flex-1 flex-col pt-[4.5rem] pb-[17rem] sm:pb-[24rem] lg:min-h-[36rem] lg:pb-10"
      >
        <canvas
          ref={kanvas}
          role="img"
          aria-label={`Gambar ${j.nama} ${teksUkuran}, warna ${c.nama}`}
          className={`absolute inset-0 size-full transition-opacity duration-700 ${keadaan === 'siap' ? 'opacity-100' : 'opacity-0'}`}
        />
        <div ref={tulisan} className="wrap pointer-events-none relative z-10 pt-5 sm:pt-8 lg:pt-14">
          <div className="lg:max-w-[38%]">
            <h1
              id="judul-utama"
              className="font-display text-[clamp(2rem,1rem+4.6vw,4rem)] leading-[1] lg:text-[clamp(2.6rem,0.4rem+4.2vw,6rem)] text-balance"
            >
              Sebut ukurannya, kami buatkan {j.kata}.
            </h1>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-[#1b1e22]/80">
              Furniture kayu jati dari Jepara, dibuat mengikuti ruangan Anda. Coba tarik titik
              kuning di gambar.
            </p>
          </div>
          <div
            role="group"
            aria-label="Pilih furnitur"
            className="pointer-events-auto mt-4 flex gap-x-4 min-[360px]:gap-x-5 lg:mt-7 lg:w-fit"
          >
            {pilihan.map((x, k) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={k === idx}
                onClick={() => {
                  disentuh.current = true;
                  setIdx(k);
                  setUkuran(x.awal);
                }}
                className="min-h-11 border-b-2 border-transparent text-[0.95rem] whitespace-nowrap max-[339px]:text-[0.8rem] sm:text-[1.05rem] text-[#1b1e22]/70 transition hover:text-[#1b1e22] aria-pressed:border-[#1b1e22] aria-pressed:font-semibold aria-pressed:text-[#1b1e22]"
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        {/* Garis ukur dan pegangannya, mengikuti gambar 3D */}
        {keadaan === 'siap' && garis && (
          <svg className="pointer-events-none absolute inset-0 size-full overflow-hidden select-none">
            {sumbu.map((x) => {
              const [a, b] = garis[x];
              const tx = (a.x + b.x) / 2 + (x === 'l' ? 14 : x === 't' ? -12 : 0);
              const ty = (a.y + b.y) / 2 + (x === 'p' ? 24 : x === 'l' ? 14 : 4);
              return (
                <g key={x}>
                  <path
                    d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
                    stroke="#1b1e22"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle cx={a.x} cy={a.y} r="3" fill="#1b1e22" />
                  <text
                    x={tx}
                    y={ty}
                    textAnchor={x === 'p' ? 'middle' : x === 'l' ? 'start' : 'end'}
                    className="fill-[#1b1e22] text-sm font-semibold tabular-nums sm:text-base"
                  >
                    {ukuran[x]} cm
                  </text>
                  <g
                    {...pegangan(x)}
                    className={`group pointer-events-auto touch-none ${kursor[x]}`}
                    aria-hidden="true"
                  >
                    <circle cx={b.x} cy={b.y} r="24" fill="transparent" />
                    <circle
                      cx={b.x}
                      cy={b.y}
                      r="10"
                      fill="#f5b041"
                      stroke="#1b1e22"
                      strokeWidth="2"
                      className="transition-[r] group-hover:[r:13px]"
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        )}
        {keadaan === 'gagal' && (
          <a
            href={`#koleksi-${j.model}`}
            className="absolute inset-x-4 bottom-6 h-60 overflow-hidden rounded-xl lg:top-28 lg:right-12 lg:left-auto lg:h-auto lg:w-[42%]"
          >
            <Image src={model.foto} alt={model.nama} fill sizes="50vw" className="object-cover" />
          </a>
        )}
      </div>

      {/* Bilah atur: slider, warna, contoh jadi, dan tombol kirim */}
      <div className="relative z-10 bg-[#1b1e22] text-[#f1f2f4]">
        <div className="wrap grid grid-cols-1 gap-x-10 gap-y-5 py-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.5fr)_auto_minmax(0,1fr)_auto] xl:items-center">
          <div className={`grid gap-x-6 ${j.batas.t ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {(['p', 'l', 't'] as const).map((s) => {
              const b = j.batas[s];
              return (
                b && (
                  <label key={s} className="block min-w-0">
                    <span className="flex flex-col text-[0.95rem] whitespace-nowrap">
                      <span className="text-[#f1f2f4]/75">{sebutan[s]}</span>
                      <span className="font-semibold tabular-nums">{ukuran[s]} cm</span>
                    </span>
                    <input
                      type="range"
                      min={b[0]}
                      max={b[1]}
                      step={5}
                      value={ukuran[s]}
                      aria-valuetext={`${ukuran[s]} sentimeter`}
                      onChange={(e) => atur(s, Number(e.target.value))}
                      className="h-9 w-full accent-[#f5b041]"
                    />
                  </label>
                )
              );
            })}
          </div>
          <div role="group" aria-label="Warna kayu" className="flex items-center gap-1">
            {warna.map((x, k) => (
              <button
                key={x.nama}
                type="button"
                aria-pressed={k === w}
                aria-label={`Warna ${x.nama}`}
                title={x.nama}
                onClick={() => setW(k)}
                className="group grid size-11 place-items-center"
              >
                <span
                  className="block size-8 rounded-full ring-1 ring-[#f1f2f4]/40 ring-offset-2 ring-offset-[#1b1e22] transition group-aria-pressed:ring-2 group-aria-pressed:ring-[#f5b041]"
                  style={{ background: x.hex }}
                />
              </button>
            ))}
          </div>
          <a href={`#koleksi-${j.model}`} className="group flex min-w-0 items-center gap-3">
            <span className="relative block h-16 w-14 shrink-0 overflow-hidden rounded-md">
              <Image src={model.foto} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0 text-[0.95rem] leading-snug">
              <span className="block text-[#f1f2f4]/75">Contoh jadinya</span>
              <span className="block font-semibold group-hover:underline">{model.nama}</span>
            </span>
          </a>
          <a
            href={buildWhatsAppLink(pesan)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#f5b041] px-6 font-semibold text-[#1b1e22] transition hover:brightness-105"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya harga ukuran ini
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
