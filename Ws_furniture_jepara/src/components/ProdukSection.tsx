'use client';

// Portofolio: filter kategori + grid model. Klik = modal galeri (foto dari Instagram) + keterangan
// + tanya dengan pratinjau pesan. Modal juga terbuka dari link #koleksi-<slug>.
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { categories, products, type Category, type ProductFull } from '@/data/ws';
import { produkUrl } from '@/lib/whatsapp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<
  Category,
  string
>;
// Tampil 12 model dulu, sisanya lewat tombol "Muat lebih banyak" supaya halaman tidak terlalu panjang
const PAGE = 12;
const PILIHAN = 6;
// Produk yang hanya berisi video memakai poster video sebagai sampul
const shownProducts = products.filter((p) => p.media.length);

const usedCats = categories.filter(
  (c) => c.id === 'semua' || products.some((p) => p.category === c.id),
);

const topics = [
  {
    id: 'mirip',
    label: 'Ingin yang serupa',
    ask: 'Saya ingin dibuatkan yang serupa. Bagaimana cara pesannya?',
  },
  {
    id: 'harga',
    label: 'Tanya harga',
    ask: 'Boleh info harga untuk model ini?',
  },
  {
    id: 'material',
    label: 'Bahan & warna',
    ask: 'Saya ingin tahu pilihan bahan dan warnanya.',
  },
  { id: 'ukur', label: 'Ubah ukuran', ask: 'Apakah ukurannya bisa disesuaikan?' },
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
          <span className="rounded-md bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
            {catLabel[p.category]}
          </span>
          <h3
            id="modal-produk"
            className="mt-4 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] leading-tight tracking-tight text-balance"
          >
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
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text hover:underline"
          >
            Lihat di Instagram{' '}
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="size-3.5" />
            <span className="sr-only"> (tab baru)</span>
          </a>
          <WaComposer
            intro={`saya melihat "${p.name}" di website.`}
            topics={topics}
            link={produkUrl(p.slug)}
            preview={{
              image: `/og/koleksi/${p.slug}.jpg`,
              title: `${p.name} | WS Furniture Jepara`,
              description: p.text,
            }}
            copyLabel="Salin link model"
            fields={['Kota tujuan (opsional)', 'Ukuran / catatan (opsional)']}
            fieldKeys={['Kota tujuan', 'Catatan']}
          />
        </>
      )}
    </DetailModal>
  );
}

/** ringkas = cuplikan 6 model di Beranda; tanpa ringkas = halaman Koleksi lengkap dengan filter */
export function ProdukSection({ ringkas = false }: { ringkas?: boolean }) {
  const Judul = ringkas ? 'h2' : 'h1';
  const [cat, setCat] = useState<Category | 'semua'>('semua');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [shown, setShown] = useState(ringkas ? PILIHAN : PAGE);
  const list = cat === 'semua' ? shownProducts : shownProducts.filter((p) => p.category === cat);
  const visible = list.slice(0, shown);
  const sisa = list.length - visible.length;
  const current = products.find((p) => p.slug === openSlug) ?? null;

  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#koleksi-(.+)$/);
      if (m && products.some((p) => p.slug === m[1])) setOpenSlug(m[1] ?? null);
      // Tautan kategori di footer: /koleksi/#kategori-kamar
      const k = location.hash.match(/^#kategori-(.+)$/);
      const c = categories.find((x) => x.id === k?.[1]);
      if (c && !ringkas) {
        setCat(c.id);
        setShown(PAGE);
        document.getElementById('koleksi')?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [ringkas]);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (location.hash.startsWith('#koleksi-'))
      history.replaceState(null, '', location.pathname + location.search);
  }, []);

  return (
    <section id="koleksi" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <div>
          <p className="eyebrow">Koleksi</p>
          <Judul className="h-section mt-4 max-w-3xl">
            {ringkas ? 'Model pilihan' : 'Pilih model, sesuaikan ukurannya'}
          </Judul>
        </div>
        <p className="leading-relaxed text-muted">
          Tekan model untuk melihat semua foto, bahan, dan ukurannya. Punya contoh model sendiri?
          Kirim saja fotonya.
        </p>
      </div>

      {!ringkas && (
        <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-10 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
          <div className="flex w-max gap-2" role="group" aria-label="Filter kategori">
            {usedCats.map((c) => {
              const n = shownProducts.filter((p) => c.id === 'semua' || p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={cat === c.id}
                  onClick={() => {
                    setCat(c.id);
                    setShown(PAGE);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium whitespace-nowrap transition hover:border-foreground aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-[#f1f2f4] dark:aria-pressed:border-accent dark:aria-pressed:bg-accent dark:aria-pressed:text-accent-ink"
                >
                  {c.label}
                  <span className="text-xs opacity-60 tabular-nums">{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <ul
        className={`mt-8 grid grid-cols-1 gap-x-4 gap-y-9 min-[400px]:grid-cols-2 lg:grid-cols-3 ${ringkas ? '' : '2xl:grid-cols-4'}`}
        aria-live="polite"
      >
        {visible.map((p) => {
          const cover = p.media.find((m) => m.type === 'image') ?? p.media[0];
          const second = p.media.filter((m) => m.type === 'image')[1];
          const nVideo = p.media.filter((m) => m.type === 'video').length;
          if (!cover) return null;
          return (
            <li key={p.slug} className="group relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-2">
                <Image
                  src={cover.thumb}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 400px) 48vw, 92vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Foto kedua muncul saat hover */}
                {second && (
                  <Image
                    src={second.thumb}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, 48vw"
                    className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
                  />
                )}
                <span className="absolute top-3 left-3 flex flex-wrap gap-1.5 text-[11px] font-medium text-white">
                  {p.media.length > nVideo && (
                    <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">
                      {p.media.length - nVideo} foto
                    </span>
                  )}
                  {nVideo > 0 && (
                    <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur">
                      {nVideo} video
                    </span>
                  )}
                </span>
              </div>
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-[1.2rem] leading-snug">
                    <button
                      type="button"
                      onClick={() => setOpenSlug(p.slug)}
                      className="text-left after:absolute after:inset-0 after:content-['']"
                    >
                      {p.name}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{p.place}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                >
                  <FontAwesomeIcon icon={faArrowRight} className="size-3.5 -rotate-45" />
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      {ringkas ? (
        <div className="mt-12 flex justify-center">
          <Link
            href="/koleksi/"
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-base font-semibold text-[#f1f2f4] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
          >
            Lihat semua {products.length} model
            <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted" aria-live="polite">
            Menampilkan {visible.length} dari {list.length} model
          </p>
          <div aria-hidden="true" className="h-1 w-48 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${(visible.length / Math.max(list.length, 1)) * 100}%` }}
            />
          </div>
          {sisa > 0 ? (
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="mt-2 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-base font-semibold text-[#f1f2f4] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
            >
              Muat lebih banyak <span className="opacity-70">(+{Math.min(PAGE, sisa)})</span>
            </button>
          ) : (
            list.length > PAGE && (
              <a
                href="#koleksi"
                onClick={() => setShown(PAGE)}
                className="mt-2 inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold transition hover:border-foreground"
              >
                Tampilkan lebih sedikit
              </a>
            )
          )}
        </div>
      )}
      <ProdukModal key={openSlug ?? 'tutup'} p={current} onClose={close} />
    </section>
  );
}
