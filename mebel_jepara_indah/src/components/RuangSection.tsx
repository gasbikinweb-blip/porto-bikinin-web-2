'use client';

// Cek muat: denah ruangan berskala. Meja dari studio 3D bisa digeser (jari, mouse, atau panah keyboard) dan diputar.
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRotateRight } from '@fortawesome/free-solid-svg-icons';
import { garisTepi, jenisMeja, perSisi, ringkas, warnaKayu } from '@/lib/papan';
import { tahanGulir } from '@/lib/sentuh';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';
import { useRancangan } from './Rancang';
import { pesanRancangan } from './StudioMeja';

const LEGA = 75;
const meter = (cm: number) => `${(cm / 100).toLocaleString('id-ID')} m`;
const jepit = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function RuangSection() {
  const { r } = useRancangan();
  const [ruang, setRuang] = useState({ p: 400, l: 300 });
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 }); // titik tengah meja, 0..1 dari ruang geraknya
  const [tegak, setTegak] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const [lebar, setLebar] = useState(500);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      if (e) setLebar(Math.max(100, e.contentRect.width));
    });
    ro.observe(svg.current!);
    return () => ro.disconnect();
  }, []);
  const tarik = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const [mp, ml] = tegak ? [r.l, r.p] : [r.p, r.l];
  const cukup = mp <= ruang.p && ml <= ruang.l;
  const bebas = { x: Math.max(0, ruang.p - mp), y: Math.max(0, ruang.l - ml) };
  const kiri = cukup ? bebas.x * pos.x : (ruang.p - mp) / 2;
  const atas = cukup ? bebas.y * pos.y : (ruang.l - ml) / 2;
  const sisa = {
    kiri: Math.round(kiri),
    kanan: Math.round(ruang.p - mp - kiri),
    atas: Math.round(atas),
    bawah: Math.round(ruang.l - ml - atas),
  };
  const n = perSisi(r);
  // Sisi yang ada kursinya
  const sisiKursi = n ? (tegak ? [sisa.kiri, sisa.kanan] : [sisa.atas, sisa.bawah]) : [];
  const sempit = sisiKursi.some((s) => s < LEGA);
  const bisaDiputar = r.l <= ruang.p && r.p <= ruang.l;
  const hasil = !cukup
    ? {
        judul: 'Belum muat',
        teks:
          bisaDiputar || tegak
            ? 'Coba putar mejanya, atau pendekkan di studio 3D.'
            : 'Pendekkan mejanya di studio 3D.',
      }
    : sempit
      ? {
          judul: 'Muat, tapi agak sempit',
          teks: `Sisakan sekitar ${LEGA} cm di belakang kursi supaya mudah ditarik. Geser mejanya untuk mencari posisi yang lega.`,
        }
      : {
          judul: 'Muat dan lega',
          teks: n
            ? 'Kursi bisa ditarik dan orang masih bisa lewat di belakangnya.'
            : 'Masih ada ruang di sekelilingnya.',
        };

  const tepi = garisTepi(r);
  const garis = Array.from({ length: 49 }, (_, i) => i / 48);
  const bentuk =
    'M' +
    [
      ...garis.map((u) => `${((u - 0.5) * r.p).toFixed(1)} ${tepi(u)[0].toFixed(1)}`),
      ...garis.toReversed().map((u) => `${((u - 0.5) * r.p).toFixed(1)} ${tepi(u)[1].toFixed(1)}`),
    ].join('L') +
    'Z';
  const m = 34; // tepi untuk tulisan ukuran, dalam cm gambar
  // Tulisan tetap sekitar 14px di layar, berapa pun skala denahnya
  const besar =
    (lebar < 300 ? 12 : lebar < 900 ? 14 : 18) * Math.max((ruang.p + 2 * m) / lebar, 0.4);

  const geser = (dx: number, dy: number) =>
    setPos((q) => ({
      x: bebas.x ? jepit(q.x + dx / bebas.x, 0, 1) : 0.5,
      y: bebas.y ? jepit(q.y + dy / bebas.y, 0, 1) : 0.5,
    }));
  const skala = () => (ruang.p + 2 * m) / svg.current!.getBoundingClientRect().width;

  const jarak = [
    { s: sisa.kiri, x1: 0, y1: atas + ml / 2, x2: kiri, y2: atas + ml / 2 },
    { s: sisa.kanan, x1: kiri + mp, y1: atas + ml / 2, x2: ruang.p, y2: atas + ml / 2 },
    { s: sisa.atas, x1: kiri + mp / 2, y1: 0, x2: kiri + mp / 2, y2: atas },
    { s: sisa.bawah, x1: kiri + mp / 2, y1: atas + ml, x2: kiri + mp / 2, y2: ruang.l },
  ];

  return (
    <section id="ruang" aria-labelledby="ruang-judul" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <h2 id="ruang-judul" className="h-section">
            Muat tidak di ruangan Anda?
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            Isi ukuran ruangannya, lalu geser {jenisMeja[r.jenis].sebut} {ringkas(r).ukuran} tadi ke
            posisi yang Anda mau.
          </p>
          <div className="mt-7 grid gap-3">
            {(['p', 'l'] as const).map((s) => (
              <label
                key={s}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 text-[1rem]"
              >
                <span>{s === 'p' ? 'Panjang ruangan' : 'Lebar ruangan'}</span>
                <span className="font-semibold tabular-nums">{meter(ruang[s])}</span>
                <input
                  type="range"
                  min={150}
                  max={900}
                  step={10}
                  value={ruang[s]}
                  aria-valuetext={meter(ruang[s])}
                  onChange={(e) => setRuang((q) => ({ ...q, [s]: Number(e.target.value) }))}
                  className="col-span-2 h-10 w-full min-w-0 accent-[var(--accent-text)]"
                />
              </label>
            ))}
          </div>
          <div aria-live="polite" className="mt-6 min-h-[7.5rem] border-t border-line pt-5">
            <p className="font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-tight">
              {hasil.judul}
            </p>
            <p className="mt-2 leading-relaxed text-muted">{hasil.teks}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setTegak((v) => !v)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 font-semibold transition hover:border-foreground"
            >
              <FontAwesomeIcon icon={faRotateRight} className="size-4" />
              Putar meja
            </button>
            <a
              href={buildWhatsAppLink(
                pesanRancangan(r, [`Ruangan saya: ${meter(ruang.p)} x ${meter(ruang.l)}`]),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-5 font-semibold text-accent-ink transition hover:brightness-105"
            >
              <ContactIcon className="size-5 shrink-0" />
              Kirim ukurannya
              <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <svg
            ref={svg}
            viewBox={`${-m} ${-m} ${ruang.p + 2 * m} ${ruang.l + 2 * m}`}
            className="mx-auto block max-h-[70svh] w-full select-none"
            role="group"
            aria-label={`Denah ruangan ${meter(ruang.p)} x ${meter(ruang.l)}`}
          >
            <defs>
              <pattern id="ubin" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M60 0H0V60" fill="none" stroke="var(--line)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect
              x={-8}
              y={-8}
              width={ruang.p + 16}
              height={ruang.l + 16}
              fill="var(--dinding)"
              rx="2"
            />
            <rect width={ruang.p} height={ruang.l} fill="var(--surface)" />
            <rect width={ruang.p} height={ruang.l} fill="url(#ubin)" />
            {cukup &&
              jarak.map(
                (j, i) =>
                  j.s > 4 && (
                    <g key={i}>
                      <path
                        d={`M${j.x1} ${j.y1}L${j.x2} ${j.y2}`}
                        stroke="var(--accent-text)"
                        strokeWidth={besar / 9}
                        strokeDasharray={`${besar / 3} ${besar / 3}`}
                      />
                    </g>
                  ),
              )}
            <g
              transform={`translate(${kiri + mp / 2} ${atas + ml / 2})`}
              ref={tahanGulir}
              role="button"
              tabIndex={0}
              aria-label="Meja. Geser dengan tombol panah."
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                tarik.current = { x: e.clientX, y: e.clientY, px: kiri, py: atas };
              }}
              onPointerMove={(e) => {
                const d = tarik.current;
                if (!d || !cukup) return;
                const k = skala();
                setPos({
                  x: bebas.x ? jepit((d.px + (e.clientX - d.x) * k) / bebas.x, 0, 1) : 0.5,
                  y: bebas.y ? jepit((d.py + (e.clientY - d.y) * k) / bebas.y, 0, 1) : 0.5,
                });
              }}
              onPointerUp={() => (tarik.current = null)}
              onPointerCancel={() => (tarik.current = null)}
              onKeyDown={(e) => {
                const a = {
                  ArrowLeft: [-10, 0],
                  ArrowRight: [10, 0],
                  ArrowUp: [0, -10],
                  ArrowDown: [0, 10],
                }[e.key];
                if (!a) return;
                e.preventDefault();
                geser(a[0]!, a[1]!);
              }}
              className="cursor-grab touch-none active:cursor-grabbing"
            >
              <g transform={tegak ? 'rotate(90)' : undefined}>
                {n > 0 &&
                  [-1, 1].map((s) =>
                    s === 1 && r.duduk === 'bangku' ? (
                      <rect
                        key={s}
                        x={-(r.p - 40) / 2}
                        y={r.l / 2 - 6}
                        width={r.p - 40}
                        height={36}
                        rx="4"
                        fill="var(--surface-2)"
                        stroke="var(--muted)"
                        strokeWidth="1.5"
                      />
                    ) : (
                      Array.from({ length: n }, (_, i) => (
                        <rect
                          key={`${s}${i}`}
                          x={(i - (n - 1) / 2) * ((r.p - 30) / n) - 24}
                          y={s * (r.l / 2 + 15) - 23}
                          width="48"
                          height="46"
                          rx="16"
                          fill="var(--surface-2)"
                          stroke="var(--muted)"
                          strokeWidth="1.5"
                        />
                      ))
                    ),
                  )}
                <path
                  d={bentuk}
                  fill={cukup ? warnaKayu[r.warna]!.contoh : '#b3402e'}
                  stroke={r.tepi === 'alami' ? '#e3c98f' : 'none'}
                  strokeWidth="4"
                />
              </g>
              <text
                textAnchor="middle"
                y={besar * 0.35}
                fontSize={besar}
                className="fill-white font-semibold tabular-nums"
              >
                {r.p} x {r.l}
              </text>
            </g>
            {cukup &&
              jarak.map(
                (j, i) =>
                  j.s >= besar * (i < 2 ? 2.7 : 1.7) && (
                    <g key={i} transform={`translate(${(j.x1 + j.x2) / 2} ${(j.y1 + j.y2) / 2})`}>
                      <rect
                        x={-besar * 1.25}
                        y={-besar * 0.72}
                        width={besar * 2.5}
                        height={besar * 1.44}
                        rx={besar * 0.72}
                        fill="var(--background)"
                        stroke="var(--line)"
                      />
                      <text
                        textAnchor="middle"
                        y={besar * 0.34}
                        fontSize={besar * 0.92}
                        fill="var(--foreground)"
                        className="font-semibold tabular-nums"
                      >
                        {j.s}
                      </text>
                    </g>
                  ),
              )}
          </svg>
          <p className="mt-3 text-center text-[0.95rem] text-muted">
            Angka di gambar adalah sisa jarak dalam sentimeter. Satu kotak lantai 60 x 60 cm.
          </p>
        </div>
      </div>
    </section>
  );
}
