'use client';

// Katalog 100 produk: kategori, pencarian, dan daftar simpanan. Semuanya diproses di browser pengunjung.
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { categories, products, type CategorySlug } from '@/data/products';
import { useSimpanan } from '@/lib/simpan';
import { buildWhatsAppLink, listMessage } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';
import { ProductCard } from './ProductCard';

type Saring = CategorySlug | 'semua' | 'simpan';
const HALAMAN = 24;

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
  const [saring, setSaring] = useState<Saring>('semua');
  const [cari, setCari] = useState('');
  const [batas, setBatas] = useState(HALAMAN);
  const simpanan = useSimpanan();

  // Baca ?kategori= dari link kategori di halaman lain, hanya nilai yang dikenal
  useEffect(() => {
    const k = new URLSearchParams(location.search).get('kategori');
    const c = categories.find((x) => x.slug === k);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi sekali dari URL
    if (c) setSaring(c.slug);
  }, []);

  const pilih = (s: Saring) => {
    setSaring(s);
    setBatas(HALAMAN);
    const q = s === 'semua' || s === 'simpan' ? '' : `?kategori=${s}`;
    history.replaceState(history.state, '', location.pathname + q);
  };

  const kata = cari.toLowerCase().split(/\s+/).filter(Boolean);
  const hasil = (saring === 'semua' ? campur : products).filter((p) => {
    if (
      saring === 'simpan' ? !simpanan.includes(p.slug) : saring !== 'semua' && p.category !== saring
    )
      return false;
    const t =
      `${p.name} ${p.text} ${categories.find((c) => c.slug === p.category)!.name}`.toLowerCase();
    return kata.every((k) => t.includes(k));
  });
  const tersimpan = products.filter((p) => simpanan.includes(p.slug));
  const opsi: { id: Saring; nama: string; n: number }[] = [
    { id: 'semua', nama: 'Semua', n: products.length },
    ...categories.map((c) => ({
      id: c.slug,
      nama: c.name,
      n: products.filter((p) => p.category === c.slug).length,
    })),
    { id: 'simpan', nama: 'Simpanan', n: tersimpan.length },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <label className="relative block w-full min-w-0 sm:w-80">
          <span className="sr-only">Cari produk</span>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted max-[219px]:hidden"
          />
          <input
            type="search"
            value={cari}
            maxLength={50}
            onChange={(e) => {
              setCari(e.target.value);
              setBatas(HALAMAN);
            }}
            placeholder="Cari: sudut, rotan, laci"
            className="min-h-12 w-full rounded-xl border border-line bg-surface pr-3 pl-11 text-base outline-none placeholder:text-muted focus:border-foreground max-[219px]:pl-3"
          />
        </label>
        <div role="group" aria-label="Kategori" className="flex min-w-0 flex-wrap gap-2">
          {opsi.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={saring === o.id}
              onClick={() => pilih(o.id)}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-line px-3.5 [overflow-wrap:anywhere] text-left leading-tight font-semibold transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[219px]:px-2"
            >
              {o.id === 'simpan' && <FontAwesomeIcon icon={faBookmark} className="size-3.5" />}
              {o.nama}
              <span className="font-normal opacity-70">{o.n}</span>
            </button>
          ))}
        </div>
      </div>

      {saring === 'simpan' && tersimpan.length > 0 && (
        <a
          href={buildWhatsAppLink(listMessage(tersimpan))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-accent px-5 font-semibold text-background hover:bg-accent-strong"
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          Tanya harga {tersimpan.length} produk ini
          <span className="sr-only"> lewat WhatsApp (tab baru)</span>
        </a>
      )}

      <p className="mt-6 text-muted" aria-live="polite">
        {hasil.length} produk
      </p>
      {hasil.length > 0 ? (
        <ul className="mt-4 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {hasil.slice(0, batas).map((p) => (
            <li key={p.slug} className="min-w-0">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 max-w-prose text-[1.05rem]">
          {saring === 'simpan' && !tersimpan.length
            ? 'Belum ada produk yang disimpan. Tekan tanda buku di kartunya untuk menyimpannya.'
            : 'Tidak ada produk yang cocok. Coba kata lain, atau kirim foto contoh Anda lewat WhatsApp.'}
        </p>
      )}
      {batas < hasil.length && (
        <button
          type="button"
          onClick={() => setBatas((n) => n + HALAMAN)}
          className="mx-auto mt-10 block min-h-12 max-w-full rounded-xl border border-foreground px-7 max-[219px]:px-2 font-semibold transition hover:bg-foreground hover:text-background"
        >
          Tampilkan {Math.min(HALAMAN, hasil.length - batas)} lagi
        </button>
      )}
    </div>
  );
}
