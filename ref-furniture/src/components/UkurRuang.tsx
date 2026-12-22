'use client';

// Formulir kontak: pilih yang ingin dibuat, isi perkiraan ukuran, gambar kabinet ikut berubah, lalu kirim ke WhatsApp.
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faDoorClosed, faKitchenSet, faStore, faTv } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { WhatsAppIcon } from './icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const pilihan = [
  { id: 'dapur', label: 'Kitchen set', icon: faKitchenSet },
  { id: 'lemari', label: 'Lemari', icon: faDoorClosed },
  { id: 'kamar', label: 'Kamar set', icon: faBed },
  { id: 'tv', label: 'Backdrop TV', icon: faTv },
  { id: 'usaha', label: 'Tempat usaha', icon: faStore },
] as const;
type Jenis = (typeof pilihan)[number]['id'];

/** "3", "2,4" atau "240" (cm) menjadi meter; null bila kosong atau bukan angka */
function keMeter(teks: string): number | null {
  const n = Number(teks.trim().replace(',', '.'));
  if (!teks.trim() || !Number.isFinite(n) || n <= 0) return null;
  return n >= 20 ? n / 100 : n;
}
const tulis = (n: number) => `${n.toLocaleString('id-ID', { maximumFractionDigits: 2 })} m`;

function Gambar({ jenis, panjang, tinggi }: { jenis: Jenis; panjang: number | null; tinggi: number | null }) {
  // Tanpa isian, gambar memakai bentuk contoh. Perbandingan dibatasi supaya selalu muat.
  const p = Math.min(Math.max(panjang ?? 3, 0.6), 9);
  const t = Math.min(Math.max(tinggi ?? 2.4, 0.6), 5);
  const skala = Math.min(236 / p, 136 / t);
  const w = p * skala;
  const h = t * skala;
  const x = 28 + (236 - w) / 2;
  const y = 12 + (136 - h);
  const dasar = y + h;
  const n = Math.max(1, Math.round(p / 0.6));
  const pintu = (py: number, ph: number, jumlah = n, dari = x, lebar = w) =>
    Array.from({ length: jumlah }, (_, i) => {
      const lw = lebar / jumlah;
      return (
        <g key={`${py}-${i}`}>
          <rect x={dari + i * lw} y={py} width={lw} height={ph} />
          <path d={`M${dari + (i % 2 ? i * lw + lw * 0.16 : (i + 1) * lw - lw * 0.16)} ${py + ph * 0.42}v${ph * 0.16}`} />
        </g>
      );
    });
  return (
    <svg viewBox="0 0 320 190" className="block w-full" role="img" aria-label={`Gambar ${pilihan.find((x) => x.id === jenis)?.label}, panjang ${panjang ? tulis(panjang) : 'belum diisi'}, tinggi ${tinggi ? tulis(tinggi) : 'belum diisi'}`}>
      <path d="M8 148h284" className="stroke-foreground/30" strokeWidth="1.5" />
      <g className="fill-accent-soft stroke-accent-text" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        {jenis === 'dapur' && (
          <>
            {pintu(y, h * 0.32)}
            {pintu(dasar - h * 0.36, h * 0.36)}
            <rect x={x - 2} y={dasar - h * 0.4} width={w + 4} height={h * 0.05} className="fill-accent-text" />
          </>
        )}
        {jenis === 'lemari' && (
          <>
            {pintu(y, h * 0.2)}
            {pintu(y + h * 0.2, h * 0.8)}
          </>
        )}
        {jenis === 'kamar' && (
          <>
            {pintu(y, h, Math.max(1, Math.round(n / 4)), x, w * 0.26)}
            <rect x={x + w * 0.26} y={y} width={w * 0.74} height={h} className="fill-surface" />
            <rect x={x + w * 0.34} y={dasar - h * 0.5} width={w * 0.58} height={h * 0.36} />
            <rect x={x + w * 0.32} y={dasar - h * 0.26} width={w * 0.62} height={h * 0.2} className="fill-accent-text" />
          </>
        )}
        {jenis === 'tv' && (
          <>
            <rect x={x} y={y} width={w} height={h} className="fill-surface" />
            {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x} ${y + h * k}h${w * 0.18}`} />)}
            <path d={`M${x + w * 0.18} ${y}v${h}`} />
            <rect x={x + w * 0.32} y={y + h * 0.2} width={w * 0.54} height={h * 0.36} rx="2" className="fill-accent-text" />
            {pintu(dasar - h * 0.2, h * 0.2, Math.max(1, Math.round(n * 0.7)), x + w * 0.18, w * 0.82)}
          </>
        )}
        {jenis === 'usaha' && (
          <>
            <rect x={x} y={y} width={w} height={h} className="fill-surface" />
            <rect x={x + w * 0.28} y={y + h * 0.08} width={w * 0.44} height={h * 0.15} className="fill-accent-text" />
            <path d={`M${x + w * 0.06} ${y + h * 0.36}h${w * 0.88}M${x + w * 0.06} ${y + h * 0.5}h${w * 0.88}`} />
            {pintu(dasar - h * 0.36, h * 0.36, Math.max(1, Math.round(n * 0.7)), x + w * 0.1, w * 0.8)}
          </>
        )}
      </g>
      {/* Garis ukuran */}
      <g className="fill-none stroke-foreground/60" strokeWidth="1">
        <path d={`M${x} 160h${w}M${x} 155v10M${x + w} 155v10`} />
        <path d={`M${x - 11} ${y}v${h}M${x - 16} ${y}h10M${x - 16} ${dasar}h10`} />
      </g>
      <g className="fill-foreground font-bold" fontSize="15" textAnchor="middle">
        <text x={x + w / 2} y="182">{panjang ? tulis(panjang) : 'panjang'}</text>
        <text transform={`translate(${x - 17} ${y + h / 2}) rotate(-90)`}>{tinggi ? tulis(tinggi) : 'tinggi'}</text>
      </g>
    </svg>
  );
}

const isian = 'mt-1.5 min-h-12 w-full min-w-0 rounded-lg border border-foreground/25 bg-background px-3.5 text-base placeholder:text-muted focus:border-accent focus:outline-none';

export function UkurRuang() {
  const [jenis, setJenis] = useState<Jenis>('dapur');
  const [panjang, setPanjang] = useState('');
  const [tinggi, setTinggi] = useState('');
  const [lokasi, setLokasi] = useState('');
  const p = keMeter(panjang);
  const t = keMeter(tinggi);
  const nama = pilihan.find((x) => x.id === jenis)!.label;
  const ukuran = [p && `panjang ${tulis(p)}`, t && `tinggi ${tulis(t)}`].filter(Boolean).join(', ');
  const pesan = [
    `Halo ${siteConfig.name}, saya ingin membuat ${nama.toLowerCase().replace('tv', 'TV')}.`,
    ukuran && `Perkiraan ukuran: ${ukuran}`,
    lokasi.trim() && `Lokasi: ${lokasi.trim()}`,
    'Boleh dibantu perkiraan harganya?',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div>
      <fieldset>
        <legend className="text-lg font-bold">Mau bikin apa?</legend>
        <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(7rem,100%),1fr))] gap-2">
          {pilihan.map((x) => (
            <label key={x.id} className="relative flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border border-foreground/25 px-3 py-2 font-medium transition hover:border-foreground has-checked:border-ink has-checked:bg-ink has-checked:text-[#f3ebe0] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent dark:has-checked:border-accent dark:has-checked:bg-accent dark:has-checked:text-accent-ink">
              <input type="radio" name="jenis" value={x.id} checked={jenis === x.id} onChange={() => setJenis(x.id)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
              <FontAwesomeIcon icon={x.icon} className="size-5 shrink-0" />
              <span className="min-w-0 leading-tight">{x.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:items-center">
        <div className="kertas-ukur rounded-lg border border-line p-2 sm:p-4">
          <Gambar jenis={jenis} panjang={p} tinggi={t} />
        </div>
        <div className="grid grid-cols-1 gap-3 min-[340px]:grid-cols-2 sm:grid-cols-1">
          <label className="min-w-0 font-medium">
            Panjang (meter)
            <input value={panjang} onChange={(e) => setPanjang(e.target.value)} inputMode="decimal" maxLength={6} placeholder="Contoh: 3" className={isian} />
          </label>
          <label className="min-w-0 font-medium">
            Tinggi (meter)
            <input value={tinggi} onChange={(e) => setTinggi(e.target.value)} inputMode="decimal" maxLength={6} placeholder="Contoh: 2,4" className={isian} />
          </label>
          <label className="min-w-0 font-medium min-[340px]:col-span-2 sm:col-span-1">
            Lokasi rumah / usaha
            <input value={lokasi} onChange={(e) => setLokasi(e.target.value)} maxLength={80} placeholder="Contoh: Wates" className={isian} />
          </label>
        </div>
      </div>

      <a href={buildWhatsAppLink(pesan)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-wa px-5 py-2 text-center text-lg leading-tight font-bold text-white transition hover:brightness-110 sm:w-auto sm:px-8">
        <WhatsAppIcon className="size-6 shrink-0" />
        Kirim ukuran ke WhatsApp
        <span className="sr-only"> (tab baru)</span>
      </a>
      <p className="mt-3 text-muted">Belum tahu ukurannya? Kosongkan saja, survei lokasinya gratis.</p>
    </div>
  );
}
