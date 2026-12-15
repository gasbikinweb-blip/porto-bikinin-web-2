'use client';

// Katalog: filter kategori + grid produk. Klik = modal galeri (foto & video dari Instagram) + spesifikasi
// + tanya WA dengan pratinjau. Modal juga terbuka dari link #produk-<slug>.
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { categories, materials, products, type Category, type Material, type ProductFull } from '@/data/doanis';
import { produkUrl } from '@/lib/whatsapp';

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<Category, string>;
// Tampil 10 produk dulu, sisanya lewat tombol "Muat lebih banyak" (10 per klik) supaya halaman tidak terlalu panjang
// Semua produk kayu jati langsung tampil (permintaan pemilik), sisanya lewat "Muat lebih banyak"
const PAGE = Math.max(10, products.filter((p) => p.material === 'kayu' && p.media.length).length);
// Produk yang hanya berisi video memakai poster video sebagai sampul
const shownProducts = products.filter((p) => p.media.length);

const usedCats = categories.filter((c) => c.id === 'semua' || products.some((p) => p.category === c.id));

const topics = [
  { id: 'harga', label: 'Tanya harga', ask: 'Boleh info harga produk ini?' },
  { id: 'custom', label: 'Custom ukuran/warna', ask: 'Apakah bisa custom ukuran, finishing, atau kain?' },
  { id: 'stok', label: 'Ready / pre-order', ask: 'Apakah produk ini ready atau pre-order? Berapa lama pengerjaannya?' },
  { id: 'kirim', label: 'Ongkir ke kota saya', ask: 'Berapa ongkos kirim ke kota saya?' },
] as const;

function ProdukModal({ p, onClose }: { p: ProductFull | null; onClose: () => void }) {
  const images = (p?.media ?? []).map((m, i) => ({
    src: m.src,
    thumb: m.thumb,
    video: m.type === 'video',
    badge: m.type === 'video' ? 'Video' : undefined,
    alt: `${p?.name} – ${m.type === 'video' ? 'video' : 'foto'} ${i + 1}`,
  }));
  return (
    <DetailModal open={!!p} onClose={onClose} images={images} labelledBy="modal-produk" portrait>
      {p && (
        <>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">{catLabel[p.category]}</span>
          <h3 id="modal-produk" className="mt-4 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] leading-tight font-medium tracking-tight text-balance">
            {p.name}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{p.text}</p>
          <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
            {p.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-2.5">
                <dt className="text-muted">{s.label}</dt>
                <dd className="font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
          {p.ref ? (
            <p className="mt-4 rounded-xl bg-surface-2 px-4 py-3 text-sm leading-relaxed text-muted">
              Foto referensi model (Unsplash), bukan foto hasil produksi kami. Model seperti ini bisa kami buatkan dari kayu jati sesuai ukuran dan finishing pilihan Anda.
            </p>
          ) : (
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text hover:underline">
              Lihat di Instagram <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" className="size-3" />
              <span className="sr-only"> (tab baru)</span>
            </a>
          )}
          <WaComposer intro={p.ref ? `saya ingin dibuatkan model seperti "${p.name}".` : `saya tertarik dengan "${p.name}".`} topics={topics} link={produkUrl(p.slug)} copyLabel="Salin link produk" />
        </>
      )}
    </DetailModal>
  );
}

export function ProdukSection() {
  const [cat, setCat] = useState<Category | 'semua'>('semua');
  const [mat, setMat] = useState<Material | 'semua'>('semua');
  const byMat = mat === 'semua' ? shownProducts : shownProducts.filter((p) => p.material === mat);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const list = cat === 'semua' ? byMat : byMat.filter((p) => p.category === cat);
  const visible = list.slice(0, shown);
  const sisa = list.length - visible.length;
  const current = products.find((p) => p.slug === openSlug) ?? null;

  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#produk-(.+)$/);
      if (m && products.some((p) => p.slug === m[1])) setOpenSlug(m[1] ?? null);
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
    <section id="koleksi" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <div>
          <p className="eyebrow">Koleksi</p>
          <h2 className="h-section mt-4 max-w-3xl">
            Dari sofa sampai credenza, <em className="text-accent-text">semua bisa custom</em>
          </h2>
        </div>
        <p className="leading-relaxed text-muted">Klik produk untuk melihat semua foto, video, dan spesifikasinya, lalu tanyakan langsung lewat WhatsApp.</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter bahan">
        <span className="mr-1 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Bahan</span>
        {materials.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mat === m.id}
            onClick={() => {
              setMat(m.id);
              setCat('semua');
              setShown(PAGE);
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3.5 text-sm font-medium transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent-text"
          >
            {m.label}
            <span className="text-xs opacity-60 tabular-nums">{m.id === 'semua' ? shownProducts.length : shownProducts.filter((p) => p.material === m.id).length}</span>
          </button>
        ))}
      </div>

      <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-4 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="flex w-max gap-2" role="group" aria-label="Filter kategori">
          {usedCats.map((c) => {
            const n = byMat.filter((p) => c.id === 'semua' || p.category === c.id).length;
            if (!n) return null;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => {
                  setCat(c.id);
                  setShown(PAGE);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium whitespace-nowrap transition hover:border-foreground aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-[#f2efe9] dark:aria-pressed:border-accent dark:aria-pressed:bg-accent dark:aria-pressed:text-accent-ink"
              >
                {c.label}
                <span className="text-xs opacity-60 tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-9 min-[400px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4" aria-live="polite">
        {visible.map((p) => {
          const cover = p.media.find((m) => m.type === 'image') ?? p.media[0];
          const second = p.media.filter((m) => m.type === 'image')[1];
          const nVideo = p.media.filter((m) => m.type === 'video').length;
          if (!cover) return null;
          return (
            <li key={p.slug} className="group relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2">
                <Image src={cover.thumb} alt="" fill sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 400px) 48vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                {/* Foto kedua muncul saat hover */}
                {second && (
                  <Image src={second.thumb} alt="" fill sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, 48vw" className="object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
                )}
                <span className="absolute top-3 left-3 flex flex-wrap gap-1.5 text-[11px] font-medium text-white">
                  <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">{p.media.length - nVideo} foto</span>
                  {p.ref && <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">Foto referensi</span>}
                  {nVideo > 0 && <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">▶ {nVideo} video</span>}
                </span>
              </div>
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-[1.2rem] leading-snug font-medium">
                    <button type="button" onClick={() => setOpenSlug(p.slug)} className="text-left after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {catLabel[p.category]} · {p.specs.find((s) => s.label === 'Finishing')?.value ?? p.specs[0]?.value}
                  </p>
                </div>
                <span aria-hidden="true" className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="size-3.5" />
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-muted" aria-live="polite">
          Menampilkan {visible.length} dari {list.length} produk
        </p>
        <div aria-hidden="true" className="h-1 w-48 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(visible.length / Math.max(list.length, 1)) * 100}%` }} />
        </div>
        {sisa > 0 ? (
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE)}
            className="mt-2 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-base font-semibold text-[#f2efe9] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
          >
            Muat lebih banyak <span className="opacity-70">(+{Math.min(PAGE, sisa)})</span>
          </button>
        ) : (
          list.length > PAGE && (
            <a href="#koleksi" onClick={() => setShown(PAGE)} className="mt-2 inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold transition hover:border-foreground">
              Tampilkan lebih sedikit ↑
            </a>
          )
        )}
      </div>
      <ProdukModal key={openSlug ?? 'tutup'} p={current} onClose={close} />
    </section>
  );
}
