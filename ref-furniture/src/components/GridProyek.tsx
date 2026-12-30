'use client';

// Grid kartu proyek + tombol "Muat lebih banyak". Klik kartu atau buka link #produk-<slug> = pop-up proyek.
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ArrowIcon } from './icons';
import { ProdukModal } from './ProdukModal';
import { labelKategori, products } from '@/data/ref';

// Tampil 12 proyek dulu, sisanya 12 per klik supaya halaman tidak terlalu panjang
const PAGE = 12;

export function GridProyek({ slugs, judul: Judul = 'h2' }: { slugs: string[]; judul?: 'h2' | 'h3' }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const list = slugs.flatMap((s) => products.find((p) => p.slug === s) ?? []);
  // Semua kartu ada di HTML supaya terbaca Google; yang belum giliran disembunyikan, fotonya tidak ikut diunduh
  const tampil = Math.min(shown, list.length);
  const sisa = list.length - tampil;
  const current = products.find((p) => p.slug === openSlug) ?? null;

  useEffect(() => {
    const fromHash = () => {
      const slug = /^#produk-(.+)$/.exec(location.hash)?.[1];
      if (slug && products.some((p) => p.slug === slug)) setOpenSlug(slug);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (location.hash.startsWith('#produk-')) history.replaceState(null, '', location.pathname + location.search);
  }, []);

  return (
    <>
      <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-9 min-[400px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {list.map((p, i) => {
          const [cover, second] = p.media;
          if (!cover) return null;
          return (
            <li key={p.slug} hidden={i >= tampil} className="group relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2">
                <Image
                  src={cover.thumb}
                  alt={`${labelKategori[p.category]}: ${p.name}${p.note && `, ${p.note}`}`}
                  fill
                  sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 400px) 48vw, 92vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Foto kedua muncul saat hover */}
                {second && (
                  <Image src={second.thumb} alt="" fill sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, 48vw" className="object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
                )}
                <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">{p.media.length} foto</span>
              </div>
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Judul className="font-display text-[1.2rem] leading-snug font-medium">
                    <button type="button" onClick={() => setOpenSlug(p.slug)} className="text-left after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </button>
                  </Judul>
                  <p className="mt-1 text-sm text-muted">
                    {labelKategori[p.category]}
                    {p.note && ` · ${p.note}`}
                  </p>
                </div>
                <span aria-hidden="true" className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ArrowIcon className="size-4 -rotate-45" />
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      {list.length > PAGE && (
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted" aria-live="polite">
            Menampilkan {tampil} dari {list.length} proyek
          </p>
          <div aria-hidden="true" className="h-1 w-48 max-w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(tampil / list.length) * 100}%` }} />
          </div>
          {sisa > 0 ? (
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="mt-2 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-base font-semibold text-[#f3ebe0] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
            >
              Muat lebih banyak <span className="opacity-70">(+{Math.min(PAGE, sisa)})</span>
            </button>
          ) : (
            <a href="#koleksi" onClick={() => setShown(PAGE)} className="mt-2 inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold transition hover:border-foreground">
              Tampilkan lebih sedikit
            </a>
          )}
        </div>
      )}
      <ProdukModal key={openSlug ?? 'tutup'} p={current} onClose={close} />
    </>
  );
}
