'use client';

// Cek muat: gambar dinding berskala dilihat dari depan. Kabinet dari studio 3D bisa digeser, dengan orang 165 cm sebagai pembanding.
import { useEffect, useRef, useState } from 'react';
import {
  jenisKabinet,
  jumlahDaun,
  jumlahLaci,
  lebarTv,
  tinggiKaki,
  ukuranTeks,
  warnaDinding,
  warnaKayu,
  type Rancangan,
} from '@/lib/kabinet';
import { tahanGulir } from '@/lib/sentuh';
import { buildWhatsAppLink, kontak } from '@/lib/whatsapp';
import { ContactIcon } from './icons';
import { useRancangan } from './Rancang';
import { pesanRancangan, PilihTv } from './StudioKabinet';

const meter = (cm: number) => `${(cm / 100).toLocaleString('id-ID')} m`;
const jepit = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const TINGGI = 260;
const ORANG = 165;

/** Kabinet tampak depan, titik nol di kiri bawah (y ke atas negatif) */
function TampakDepan({ r }: { r: Rancangan }) {
  const kaki = tinggiKaki(r);
  const h = r.t - kaki;
  const kw = (r.p - 5) / r.muka.length;
  const kayu = warnaKayu[r.warna]!.hex;
  const gelap = 'rgb(0 0 0 / .34)';
  return (
    <g>
      {r.kaki === 'kotak' ? (
        <rect x="6" y={-kaki} width={r.p - 12} height={kaki} fill={kayu} opacity=".7" />
      ) : (
        [-1, 1].map((s) => {
          const x = r.p / 2 + s * (r.p / 2 - Math.min(18, r.p * 0.17));
          const m = r.kaki === 'miring' ? s * kaki * 0.24 : 0;
          return <path key={s} d={`M${x} ${-kaki}L${x + m} 0`} stroke={kayu} strokeWidth="4" />;
        })
      )}
      <rect y={-r.t} width={r.p} height={h} rx="5" fill={kayu} />
      {r.muka.map((m, i) => {
        const x = 2.5 + i * kw + 1;
        const y = -r.t + 3.5;
        const [w, t] = [kw - 2, h - 7];
        const bagi = m === 'laci' ? jumlahLaci(r) : 1;
        const daun = m === 'laci' || m === 'rak' ? 1 : jumlahDaun(r);
        return (
          <g key={i} stroke={gelap} strokeWidth="1" fill="none">
            {m === 'rak' && <rect x={x} y={y} width={w} height={t} fill="rgb(0 0 0 / .4)" />}
            {m === 'laci' &&
              Array.from({ length: bagi }, (_, k) => (
                <g key={k}>
                  <rect x={x} y={y + (k * t) / bagi} width={w} height={t / bagi - 1} rx="1" />
                  <circle cx={x + w / 2} cy={y + ((k + 0.5) * t) / bagi} r="1.4" fill="#e0b455" />
                </g>
              ))}
            {m !== 'laci' &&
              m !== 'rak' &&
              Array.from({ length: daun }, (_, k) => (
                <rect
                  key={k}
                  x={x + (k * w) / daun}
                  y={y}
                  width={w / daun - 0.6}
                  height={t}
                  rx="1"
                  fill={m === 'polos' ? 'none' : `url(#dg-${m})`}
                />
              ))}
          </g>
        );
      })}
    </g>
  );
}

export function DindingSection() {
  const { r } = useRancangan();
  const [lebar, setLebar] = useState(350);
  const [pos, setPos] = useState(0.5); // 0..1 dari ruang geraknya
  const svg = useRef<SVGSVGElement>(null);
  const [px, setPx] = useState(600);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      if (e) setPx(Math.max(100, e.contentRect.width));
    });
    ro.observe(svg.current!);
    return () => ro.disconnect();
  }, []);
  const tarik = useRef<{ x: number; kiri: number } | null>(null);

  const cukup = r.p <= lebar;
  const bebas = Math.max(0, lebar - r.p);
  const kiri = cukup ? bebas * pos : 0;
  const sisa = [Math.round(kiri), Math.round(lebar - r.p - kiri)] as const;
  const tv = r.tv ? lebarTv(r.tv) : 0;
  // Ruang di depan supaya pintu atau laci bisa dibuka penuh
  const kw = r.p / r.muka.length;
  const maju = Math.max(
    0,
    ...r.muka.map((m) =>
      m === 'rak' ? 0 : m === 'laci' ? r.l - 5 : Math.round(kw / jumlahDaun(r)),
    ),
  );
  const depan = Math.ceil((r.l + maju) / 5) * 5;
  const hasil = !cukup
    ? {
        judul: `Kepanjangan ${r.p - lebar} cm`,
        teks: `Pendekkan ${jenisKabinet[r.jenis].sebut} di studio 3D sampai ${lebar} cm atau kurang.`,
      }
    : tv > r.p
      ? {
          judul: 'TV lebih lebar dari mejanya',
          teks: `TV ${r.tv} inci kira-kira selebar ${tv} cm. Panjangkan mejanya supaya sisinya tidak menggantung.`,
        }
      : {
          judul: bebas < 10 ? 'Pas sekali' : 'Muat',
          teks: `Sisa ${sisa[0]} cm di kiri dan ${sisa[1]} cm di kanan.${maju ? ` Sediakan sekitar ${depan} cm dari dinding supaya bisa dibuka penuh.` : ''}`,
        };

  const m = 20;
  const orang = 70; // ruang di kanan untuk orang pembanding
  const total = lebar + orang + 2 * m;
  const besar = (px < 300 ? 12 : px < 900 ? 14 : 18) * (total / px);
  const tinggiTotal = Math.max(TINGGI, r.t + (tv * 9) / 16 + 20);
  const xo = lebar + orang / 2 + 6;
  const geser = (cm: number) => bebas && setPos((q) => jepit(q + cm / bebas, 0, 1));

  return (
    <section id="dinding" aria-labelledby="dinding-judul" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <h2 id="dinding-judul" className="h-section">
            Muat di dinding Anda?
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            Ukur lebar dindingnya, lalu geser {jenisKabinet[r.jenis].sebut} {ukuranTeks(r)} yang
            tadi Anda susun.
          </p>
          <label className="mt-7 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 text-[1rem]">
            <span>Lebar dinding</span>
            <span className="font-semibold tabular-nums">{meter(lebar)}</span>
            <input
              type="range"
              min={50}
              max={600}
              step={5}
              value={lebar}
              aria-valuetext={meter(lebar)}
              onChange={(e) => setLebar(Number(e.target.value))}
              className="col-span-2 h-10 w-full min-w-0 accent-[var(--accent-text)]"
            />
          </label>
          {r.jenis === 'tv' && (
            <div className="mt-3">
              <p className="mb-2">Ukuran TV</p>
              <PilihTv />
            </div>
          )}
          <div aria-live="polite" className="mt-6 min-h-[7.5rem] border-t border-line pt-5">
            <p className="font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-tight">
              {hasil.judul}
            </p>
            <p className="mt-2 leading-relaxed text-muted">{hasil.teks}</p>
          </div>
          <a
            href={buildWhatsAppLink(pesanRancangan(r, [`Lebar dinding saya: ${meter(lebar)}`]))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-accent px-5 font-semibold text-accent-ink transition hover:brightness-110"
          >
            <ContactIcon className="size-5 shrink-0" />
            Kirim ukurannya
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
        </div>

        <div className="min-w-0">
          <svg
            ref={svg}
            viewBox={`${-m} ${-tinggiTotal - 8} ${total} ${tinggiTotal + 8 + besar * 2.4}`}
            className="mx-auto block max-h-[70svh] w-full select-none"
            role="group"
            aria-label={`Dinding selebar ${meter(lebar)} dilihat dari depan`}
          >
            <defs>
              <pattern id="dg-rotan" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="#e0c590" />
                <path d="M0 0l4 4M4 0 0 4M0 2h4M2 0v4" stroke="#a5834b" strokeWidth=".5" />
              </pattern>
              <pattern id="dg-kisi" width="4" height="3.4" patternUnits="userSpaceOnUse">
                <path d="M0 1.7h4" stroke="rgb(0 0 0 / .34)" />
              </pattern>
              <pattern id="dg-salur" width="2.4" height="4" patternUnits="userSpaceOnUse">
                <path d="M1.2 0v4" stroke="rgb(0 0 0 / .3)" strokeWidth=".8" />
              </pattern>
            </defs>
            <rect
              y={-tinggiTotal}
              width={lebar}
              height={tinggiTotal}
              fill={warnaDinding[r.dinding]!.kanan}
            />
            <path d={`M${-m} 0H${total - m}`} stroke="var(--foreground)" strokeWidth={besar / 7} />
            {/* Orang pembanding */}
            <g fill="var(--muted)" opacity=".75">
              <circle cx={xo} cy={-ORANG + 11} r="11" />
              <path
                d={`M${xo - 19} -118q0-20 19-20t19 20v44q0 5-4.500 5t-4.500-5v-36h-1V-4q0 5-5 5t-5-5v-58h-1v58q0 5-5 5t-5-5v-106h-1v36q0 5-4.500 5t-4.500-5z`}
              />
            </g>
            <text
              x={xo}
              y={besar * 1.5}
              textAnchor="middle"
              fontSize={besar}
              fill="var(--foreground)"
              className="tabular-nums"
            >
              {ORANG} cm
            </text>
            <g
              transform={`translate(${kiri} 0)`}
              ref={tahanGulir}
              role="button"
              tabIndex={0}
              aria-label="Kabinet. Geser dengan panah kiri dan kanan."
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                tarik.current = { x: e.clientX, kiri };
              }}
              onPointerMove={(e) => {
                const d = tarik.current;
                if (!d || !bebas) return;
                // SVG bisa dikecilkan oleh batas tinggi, jadi skala dibaca langsung dari gambarnya
                const k = svg.current!.getScreenCTM()!.a;
                setPos(jepit((d.kiri + (e.clientX - d.x) / k) / bebas, 0, 1));
              }}
              onPointerUp={() => (tarik.current = null)}
              onPointerCancel={() => (tarik.current = null)}
              onKeyDown={(e) => {
                const a = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
                if (!a) return;
                e.preventDefault();
                geser(a);
              }}
              className="cursor-grab touch-none active:cursor-grabbing"
            >
              <TampakDepan r={r} />
              {tv > 0 && (
                <rect
                  x={(r.p - tv) / 2}
                  y={-r.t - 5 - (tv * 9) / 16}
                  width={tv}
                  height={(tv * 9) / 16}
                  rx="1.500"
                  fill="#0d0f10"
                />
              )}
            </g>
            {!cukup && (
              <path
                d={`M${lebar} ${-tinggiTotal}V0`}
                stroke="#c2452d"
                strokeWidth={besar / 4}
                strokeDasharray={`${besar / 2} ${besar / 3}`}
              />
            )}
            {cukup &&
              (
                [
                  [0, kiri, sisa[0]],
                  [kiri + r.p, lebar, sisa[1]],
                ] as const
              ).map(
                ([a, b, s], i) =>
                  s >= besar * 2.2 && (
                    <text
                      key={i}
                      x={(a + b) / 2}
                      y={besar * 1.5}
                      textAnchor="middle"
                      fontSize={besar}
                      fill="var(--foreground)"
                      className="font-semibold tabular-nums"
                    >
                      {s}
                    </text>
                  ),
              )}
            <text
              x={kiri + r.p / 2}
              y={besar * 1.5}
              textAnchor="middle"
              fontSize={besar}
              fill="var(--accent-text)"
              className="font-semibold tabular-nums"
            >
              {r.p}
            </text>
          </svg>
          <p className="mt-3 text-center text-[0.95rem] text-muted">
            Angka dalam sentimeter. Tinggi dinding digambar{' '}
            {meter(tinggiTotal > TINGGI ? Math.round(tinggiTotal) : TINGGI)}.
          </p>
        </div>
      </div>
    </section>
  );
}
