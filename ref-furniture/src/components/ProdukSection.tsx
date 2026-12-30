'use client';

// Katalog di halaman Proyek: filter kategori + grid proyek
import { useEffect, useState } from 'react';
import { GridProyek } from './GridProyek';
import { categories, products, type Category } from '@/data/ref';

const isiKategori = (id: Category | 'semua') => products.filter((p) => id === 'semua' || p.category === id);

export function ProdukSection() {
  const [cat, setCat] = useState<Category | 'semua'>('semua');

  useEffect(() => {
    const fromHash = () => {
      const k = categories.find((c) => location.hash === `#kategori-${c.id}`);
      if (!k) return;
      setCat(k.id);
      history.replaceState(null, '', '#koleksi');
      document.getElementById('koleksi')?.scrollIntoView();
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <section id="koleksi" className="wrap pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <div>
          <p className="eyebrow">Proyek</p>
          <h1 className="h-section mt-4 max-w-3xl">
            Dari dapur sampai toko, <em className="text-accent-text">semua dibuat sesuai ruang</em>
          </h1>
        </div>
        <p className="leading-relaxed text-muted">Klik proyek untuk melihat semua fotonya, lalu tanyakan langsung lewat WhatsApp.</p>
      </div>

      <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-10 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="flex w-max gap-2" role="group" aria-label="Filter kategori">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium whitespace-nowrap transition hover:border-foreground aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-[#f3ebe0] dark:aria-pressed:border-accent dark:aria-pressed:bg-accent dark:aria-pressed:text-accent-ink"
            >
              {c.label}
              <span className="text-xs opacity-60 tabular-nums">{isiKategori(c.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* key: jumlah yang tampil kembali ke awal setiap ganti kategori */}
      <GridProyek key={cat} slugs={isiKategori(cat).map((p) => p.slug)} />
    </section>
  );
}
