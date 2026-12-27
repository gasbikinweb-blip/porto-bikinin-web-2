'use client';

// Katalog 35 produk dengan saringan kategori. Kartunya membuka detail, ikon WhatsApp-nya langsung ke chat.
import { useState } from 'react';
import { categories, products, type CategorySlug } from '@/data/products';
import { ProductCard } from './ProductCard';

const AWAL = 12;

// Urutan "Semua": bergiliran antar kategori supaya layar pertama beragam
const urut = (p: (typeof products)[number]) => {
  const sama = products.filter((x) => x.category === p.category);
  return (sama.indexOf(p) + 0.5) / sama.length;
};
const campur = products
  .map((p) => ({ p, n: urut(p) }))
  .sort((a, b) => a.n - b.n)
  .map((x) => x.p);

export function ProductCatalog() {
  const [saring, setSaring] = useState<CategorySlug | 'semua'>('semua');
  const [semua, setSemua] = useState(false);
  const hasil = saring === 'semua' ? campur : products.filter((p) => p.category === saring);
  const tampil = saring === 'semua' && !semua ? hasil.slice(0, AWAL) : hasil;
  const opsi = [
    { id: 'semua' as const, nama: 'Semua', n: products.length },
    ...categories.map((c) => ({
      id: c.slug,
      nama: c.name,
      n: products.filter((p) => p.category === c.slug).length,
    })),
  ];
  return (
    <div>
      <div role="group" aria-label="Kategori" className="flex min-w-0 flex-wrap gap-2">
        {opsi.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={saring === o.id}
            onClick={() => setSaring(o.id)}
            className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-line px-3.5 text-left leading-tight font-semibold [overflow-wrap:anywhere] transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[219px]:px-2"
          >
            {o.nama}
            <span className="font-normal opacity-70">{o.n}</span>
          </button>
        ))}
      </div>
      <ul className="mt-7 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
        {tampil.map((p) => (
          <li key={p.slug} className="min-w-0">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      {tampil.length < hasil.length && (
        <button
          type="button"
          onClick={() => setSemua(true)}
          className="mx-auto mt-10 block min-h-12 max-w-full rounded-xl border border-foreground px-7 font-semibold transition hover:bg-foreground hover:text-background max-[219px]:px-2"
        >
          Tampilkan {hasil.length - tampil.length} lagi
        </button>
      )}
    </div>
  );
}
