// Bagian yang dipakai bersama oleh halaman /layanan/<slug> dan /area/<slug>
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowIcon, WhatsAppIcon } from './icons';
import { hrefArea, areas } from '@/data/area';
import { hrefLayanan, layanan, type Denah, type FotoRef, type Layanan } from '@/data/layanan';
import { products } from '@/data/ref';
import { buildWhatsAppLink } from '@/lib/whatsapp';

/** Foto proyek beserta keterangannya; build gagal kalau slug atau nomor fotonya salah */
function ambilFoto({ slug, n }: FotoRef) {
  const p = products.find((x) => x.slug === slug);
  const m = p?.media[n - 1];
  if (!p || !m) throw new Error(`Foto ${slug} nomor ${n} tidak ada`);
  return { ...m, alt: [p.name, p.note].filter(Boolean).join(', ') };
}

export function KepalaHalaman({ label, h1, pembuka, foto, pesan, jumlah, children }: { label: string; h1: string; pembuka: string[]; foto: [FotoRef, FotoRef]; pesan: string; jumlah: number; children?: ReactNode }) {
  const [besar, kecil] = [ambilFoto(foto[0]), ambilFoto(foto[1])];
  return (
    <section className="wrap grid grid-cols-1 gap-12 pt-6 pb-20 sm:pt-8 sm:pb-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 2xl:gap-24">
      <div className="min-w-0">
        <p className="eyebrow">{label}</p>
        <h1 className="mt-4 font-display text-[clamp(2rem,1.15rem+3.6vw,4.4rem)] leading-[1.02] text-balance [overflow-wrap:anywhere]">{h1}</h1>
        <div className="mt-6 max-w-2xl space-y-4 text-[1.08rem] leading-relaxed text-muted">
          {pembuka.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        {children}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={buildWhatsAppLink(pesan)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-2.5 rounded-lg bg-wa px-5 py-2 text-lg leading-tight font-bold text-white transition hover:brightness-110">
            <WhatsAppIcon className="size-6 shrink-0" /> Tanya di WhatsApp<span className="sr-only"> (tab baru)</span>
          </a>
          <a href="#koleksi" className="inline-flex min-h-13 items-center rounded-lg border border-foreground/30 px-5 py-2 text-lg leading-tight font-bold transition hover:border-foreground">
            Lihat {jumlah} proyek
          </a>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-end gap-3 sm:gap-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface-2">
          <Image src={besar.src} alt={besar.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 28vw, 58vw" className="object-cover" />
        </div>
        <div className="relative aspect-[3/5] overflow-hidden rounded-[1.5rem] bg-surface-2">
          <Image src={kecil.thumb} alt={kecil.alt} fill loading="eager" sizes="(min-width: 1024px) 18vw, 38vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

// Denah kecil dari atas: dinding = garis tipis, meja dapur = blok
const blok: Record<Denah, string> = {
  segaris: 'M6 6h52v12H6z',
  L: 'M6 6h52v12H18v24H6z',
  U: 'M6 6h52v36H46V18H18v24H6z',
  island: 'M6 6h52v12H6zM18 29h28v9H18z',
};
function DenahDapur({ jenis }: { jenis: Denah }) {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" className="kertas-ukur h-12 w-16 shrink-0 rounded-md border border-line text-accent-text">
      <path d="M6 44V6h52v38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d={blok[jenis]} fill="currentColor" />
    </svg>
  );
}

export function PilihanSection({ judul, isi }: Layanan['pilihan']) {
  return (
    <section aria-labelledby="pilihan-judul" className="border-y border-line bg-surface">
      <div className="wrap py-20 sm:py-28">
        <h2 id="pilihan-judul" className="h-section reveal max-w-3xl">{judul}</h2>
        <ul className="mt-10 grid gap-x-12 lg:grid-cols-2">
          {isi.map((x) => {
            const f = ambilFoto(x);
            return (
              <li key={x.nama} className="reveal group relative grid grid-cols-1 gap-5 border-t border-line py-7 min-[480px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] min-[480px]:gap-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-2 min-[480px]:aspect-square">
                  <Image src={f.thumb} alt={f.alt} fill sizes="(min-width: 1024px) 18vw, (min-width: 480px) 38vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-[1.6rem] leading-tight">{x.nama}</h3>
                    {x.denah && <DenahDapur jenis={x.denah} />}
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{x.teks}</p>
                  {/* Hash ini membuka pop-up proyek di GridProyek pada halaman yang sama */}
                  <a href={`#produk-${x.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text after:absolute after:inset-0 after:content-['']">
                    Lihat fotonya<span className="sr-only">: {f.alt}</span> <ArrowIcon className="size-4 shrink-0" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function CatatanSection({ judul, isi, children }: { judul: string; isi: { nama: string; teks: string }[]; children?: ReactNode }) {
  return (
    <section aria-labelledby="catatan-judul" className="bg-surface-2/70">
      <div className="wrap grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="reveal min-w-0">
          <h2 id="catatan-judul" className="h-section">{judul}</h2>
          {children}
        </div>
        <dl className="reveal min-w-0 divide-y divide-foreground/15 border-y border-foreground/15">
          {isi.map((x) => (
            <div key={x.nama} className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
              <dt className="font-display text-[1.3rem] leading-tight">{x.nama}</dt>
              <dd className="leading-relaxed text-muted">{x.teks}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const tautan = 'inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-4 py-1.5 leading-tight font-semibold transition hover:border-accent hover:text-accent-text';

/** Tautan ke layanan dan daerah lain; halaman yang sedang dibuka tidak ikut */
export function TautanLain({ kecuali }: { kecuali: string }) {
  const grup = [
    { nama: 'Layanan', isi: layanan.map((l) => ({ href: hrefLayanan(l.slug), label: l.nama })) },
    { nama: 'Daerah', isi: areas.map((a) => ({ href: hrefArea(a.slug), label: a.nama })) },
  ];
  return (
    <nav aria-label="Layanan dan daerah lain" className="wrap grid grid-cols-1 gap-8 border-t border-line pt-12 md:grid-cols-2 md:gap-12">
      {grup.map((g) => (
        <div key={g.nama} className="min-w-0">
          <p className="font-display text-[1.35rem]">{g.isi.some((x) => x.href === kecuali) ? `${g.nama} lain` : g.nama}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.isi.map((x) =>
              x.href === kecuali ? null : (
                <li key={x.href}>
                  <Link href={x.href} className={tautan}>{x.label}</Link>
                </li>
              ),
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}
