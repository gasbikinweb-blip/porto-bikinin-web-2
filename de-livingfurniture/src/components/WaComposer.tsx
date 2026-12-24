'use client';

// Form tanya via WhatsApp: pilih topik + isian opsional, pratinjau pesan ala chat WA, lalu kirim.
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckDouble, faLocationCrosshairs, faXmark } from '@fortawesome/free-solid-svg-icons';
import { ContactIcon } from './icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, hasWa, kontak } from '@/lib/whatsapp';

export type Topic = { id: string; label: string; ask: string };
type Titik = { lat: number; lng: number; akurasi: number };
/** Link Google Maps ke titik pengunjung. 5 angka desimal, kira-kira ketelitian 1 meter. */
const petaTitik = (t: Titik) =>
  `https://www.google.com/maps?q=${t.lat.toFixed(5)},${t.lng.toFixed(5)}`;
const jarak = (m: number) =>
  m < 1000 ? `${Math.max(1, Math.round(m))} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`;

/** Kartu pratinjau link seperti yang muncul di chat WhatsApp (foto, judul, ringkasan, domain) */
export type LinkPreview = { image: string; title: string; description: string };

// Tujuan pesan: nomor WA admin, atau DM Instagram selama nomor WA belum ada (pemilih muncul bila ada lebih dari satu)
const numbers = [{ id: siteConfig.waNumber ?? 'ig', display: kontak.display, label: kontak.label }];

const field =
  'min-h-12 w-full min-w-0 rounded-xl border border-line bg-surface px-4 text-[1rem] placeholder:text-muted focus:border-accent focus:outline-none';

export function WaComposer({
  intro,
  topics,
  link,
  copyLabel = 'Salin link',
  fields = ['Lokasi / kota (opsional)', 'Catatan (opsional)'],
  fieldKeys = ['Lokasi', 'Catatan'],
  preview,
}: {
  /** Kalimat pembuka setelah "Halo <nama>," */
  intro: string;
  topics: readonly Topic[];
  /** Link yang ikut di akhir pesan (opsional) */
  link?: string;
  copyLabel?: string;
  fields?: readonly [string, string];
  fieldKeys?: readonly [string, string];
  /** Tampilkan kartu pratinjau link di atas pesan (butuh `link`) */
  preview?: LinkPreview;
}) {
  const [topic, setTopic] = useState(topics[0]?.id ?? '');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [titik, setTitik] = useState<Titik | null>(null);
  const [cari, setCari] = useState(false);
  const [gagal, setGagal] = useState('');
  const [copied, setCopied] = useState(false);
  const [to, setTo] = useState(numbers[0]!.id);
  const target = numbers.find((n) => n.id === to) ?? numbers[0]!;
  const t = topics.find((x) => x.id === topic) ?? topics[0];

  const lines = [`Halo ${siteConfig.name}, ${intro}${t ? ` ${t.ask}` : ''}`];
  if (a.trim()) lines.push(`${fieldKeys[0]}: ${a.trim()}`);
  if (b.trim()) lines.push(`${fieldKeys[1]}: ${b.trim()}`);
  if (titik) lines.push(`Titik lokasi saya: ${petaTitik(titik)}`);
  const msg = link ? [...lines, '', link].join('\n') : lines.join('\n');

  // Lokasi hanya dibaca saat tombol ditekan dan hanya masuk ke pesan; tidak dikirim ke layanan lain.
  const ambilLokasi = () => {
    setGagal('');
    if (!('geolocation' in navigator)) {
      setGagal('Browser ini belum mendukung lokasi. Tulis kotanya saja di kolom atas.');
      return;
    }
    setCari(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setTitik({ lat: coords.latitude, lng: coords.longitude, akurasi: coords.accuracy });
        setCari(false);
      },
      (e) => {
        setCari(false);
        setGagal(
          e.code === e.PERMISSION_DENIED
            ? 'Izin lokasi belum diberikan. Aktifkan lewat ikon di sebelah alamat website, atau tulis kotanya saja.'
            : 'Lokasi belum ditemukan. Nyalakan GPS lalu coba lagi, atau tulis kotanya saja.',
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hasWa ? (link ?? msg) : msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard tidak tersedia: abaikan */
    }
  };

  return (
    <div className="mt-8">
      <div className="rounded-lg border border-line bg-surface-2/40 p-4 sm:p-5">
        <p className="eyebrow">Mau tanya apa?</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Topik pertanyaan">
          {topics.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={topic === x.id}
              onClick={() => setTopic(x.id)}
              className="min-h-11 rounded-full border border-line bg-surface px-4 text-[0.88rem] font-medium transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="min-w-0">
            <span className="sr-only">{fields[0]}</span>
            <input
              value={a}
              onChange={(e) => setA(e.target.value)}
              placeholder={fields[0]}
              maxLength={80}
              className={field}
            />
          </label>
          <label className="min-w-0">
            <span className="sr-only">{fields[1]}</span>
            <input
              value={b}
              onChange={(e) => setB(e.target.value)}
              placeholder={fields[1]}
              maxLength={120}
              className={field}
            />
          </label>
        </div>

        {/* Titik lokasi pengunjung untuk alamat kirim */}
        <div className="mt-3" aria-live="polite">
          {titik ? (
            <div className="flex items-center gap-3 rounded-xl border border-accent bg-surface py-2 pr-2 pl-4">
              <FontAwesomeIcon
                icon={faLocationCrosshairs}
                className="size-4 shrink-0 text-accent-text max-[239px]:hidden"
              />
              <p className="min-w-0 flex-1 text-[0.9rem] leading-snug">
                <span className="block font-semibold">Lokasi Anda ikut di pesan</span>
                <a
                  href={petaTitik(titik)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center text-muted underline underline-offset-4"
                >
                  Cek di peta (meleset ±{jarak(titik.akurasi)})
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </p>
              <button
                type="button"
                onClick={() => setTitik(null)}
                className="grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-surface-2"
              >
                <FontAwesomeIcon icon={faXmark} className="size-4" />
                <span className="sr-only">Hapus lokasi dari pesan</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={ambilLokasi}
              disabled={cari}
              className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-foreground/40 bg-surface px-4 py-2 text-[0.92rem] font-medium transition hover:border-foreground disabled:cursor-wait"
            >
              <FontAwesomeIcon
                icon={faLocationCrosshairs}
                className={`size-4 shrink-0 text-accent-text ${cari ? 'motion-safe:animate-pulse' : ''}`}
              />
              {cari ? 'Mencari lokasi Anda...' : 'Gunakan lokasi saya sekarang'}
            </button>
          )}
          {gagal && <p className="mt-2 text-[0.88rem] leading-relaxed">{gagal}</p>}
        </div>

        {numbers.length > 1 && (
          <>
            <p className="eyebrow mt-5">Kirim ke {kontak.name}</p>
            <div
              className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2"
              role="radiogroup"
              aria-label="Pilih nomor WhatsApp tujuan"
            >
              {numbers.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  role="radio"
                  aria-checked={to === n.id}
                  onClick={() => setTo(n.id)}
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface px-3.5 text-left transition hover:border-accent aria-checked:border-accent aria-checked:ring-1 aria-checked:ring-accent"
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${to === n.id ? 'border-accent' : 'border-line'}`}
                  >
                    {to === n.id && <span className="size-2.5 rounded-full bg-accent" />}
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-xs text-muted">{n.label}</span>
                    <span className="block text-sm font-semibold tabular-nums">{n.display}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Pratinjau pesan (warna tetap ala WhatsApp di mode terang & gelap) */}
        <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-line">
          <div className="flex items-center gap-3 bg-[#075e54] px-4 py-2.5 text-white">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-white/20 text-[0.65rem] font-semibold"
            >
              DLF
            </span>
            <p className="min-w-0 text-xs [overflow-wrap:anywhere]">
              <span className="block font-semibold">{siteConfig.name}</span>
              <span className="block text-white/75 tabular-nums">
                {target.display}
                <span className="hidden min-[400px]:inline"> · pratinjau pesan</span>
              </span>
            </p>
          </div>
          <div className="bg-[#efeae2] p-3 sm:p-4" aria-live="polite">
            <div
              className={`ml-auto max-w-full rounded-lg rounded-tr-none bg-[#d9fdd3] text-[0.88rem] leading-relaxed text-[#111b21] shadow-sm sm:max-w-[92%] ${preview && link ? 'w-full p-1 sm:w-[22rem]' : 'w-fit px-3 py-2'}`}
            >
              {preview && link && (
                <div className="overflow-hidden rounded-md bg-[#c8ecc1]/70">
                  {/* eslint-disable-next-line @next/next/no-img-element -- gambar share statis, ukurannya sudah pas */}
                  <img
                    src={preview.image}
                    alt=""
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="aspect-[1200/630] w-full bg-black/10 object-cover"
                  />
                  <div className="px-3 py-2">
                    <p className="line-clamp-1 font-semibold">{preview.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[#3b4a54]">
                      {preview.description}
                    </p>
                    <p className="mt-1 [overflow-wrap:anywhere] text-[11px] text-[#4a5a63]">
                      {new URL(link).host}
                    </p>
                  </div>
                </div>
              )}
              <p
                className={`[overflow-wrap:anywhere] whitespace-pre-line ${preview && link ? 'px-2 pt-1.5 pb-1' : ''}`}
              >
                {msg.split(link ?? '\u0000').map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {link && i < arr.length - 1 && (
                      <span className="text-[#02608c] underline">{link}</span>
                    )}
                  </span>
                ))}
              </p>
              <span aria-hidden="true" className="mt-1 block text-right text-[10px] text-[#53bdeb]">
                <FontAwesomeIcon icon={faCheckDouble} className="size-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <a
          href={buildWhatsAppLink(msg, hasWa ? target.id : null)}
          // DM Instagram tidak bisa diisi otomatis: salin pesannya dulu supaya tinggal ditempel
          onClick={hasWa ? undefined : copy}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition hover:brightness-110"
        >
          <ContactIcon className="size-5" />
          {hasWa ? `Kirim ke ${target.label}` : 'Salin & buka DM'}
          <span className="sr-only"> (tab baru)</span>
        </a>
        <button
          type="button"
          onClick={copy}
          className="min-h-12 rounded-full border border-line px-5 text-sm font-medium transition hover:bg-surface-2"
        >
          <span aria-live="polite">
            {copied ? 'Tersalin' : hasWa && link ? copyLabel : 'Salin pesan'}
          </span>
        </button>
      </div>
      <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
        {hasWa
          ? `Pesan dikirim ke WhatsApp ${target.display} (${target.label}). Anda bisa mengubah isinya sebelum mengirim.`
          : `Pesan otomatis disalin saat tombol ditekan. Tempel di DM Instagram ${target.display}, lalu kirim.`}
      </p>
    </div>
  );
}
