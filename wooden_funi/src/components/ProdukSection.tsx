'use client';

// Koleksi: pencarian, filter kategori, ada ukuran, dan model yang disimpan. Klik = modal galeri (foto dari Instagram) + keterangan
// + tanya dengan pratinjau pesan. Modal juga terbuka dari link #koleksi-<slug>.
import Image from 'next/image';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { contohStudio } from '@/data/contoh';
import { categories, products, type Category, type ProductFull } from '@/data/katalog';
import { siteConfig } from '@/lib/config';
import { ubahSimpanan, useSimpanan } from '@/lib/simpan';
import { buildWhatsAppLink, kontak, produkUrl } from '@/lib/whatsapp';
import { ContactIcon } from './icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faBookmark,
  faCube,
  faRulerCombined,
  faMagnifyingGlass,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<
  Category,
  string
>;
// Tampil 12 model dulu, sisanya lewat tombol "Muat lebih banyak" supaya halaman tidak terlalu panjang
const PAGE = 12;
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

const polos = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
const kataCari = new Map(
  shownProducts.map((p) => [
    p.slug,
    polos(
      [p.name, p.place, catLabel[p.category], p.text, ...p.specs.map((s) => s.value)].join(' '),
    ),
  ]),
);

const tombolFilter =
  'inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.92rem] font-medium whitespace-nowrap transition hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background';

function TombolSimpan({ p, penuh = false }: { p: ProductFull; penuh?: boolean }) {
  const ada = useSimpanan().includes(p.slug);
  return (
    <button
      type="button"
      aria-pressed={ada}
      onClick={() => ubahSimpanan(p.slug)}
      className={
        penuh
          ? 'inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-accent-text hover:underline'
          : 'absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-full border border-transparent bg-black/65 text-white transition hover:bg-black aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink'
      }
    >
      <FontAwesomeIcon icon={faBookmark} className="size-3.5" />
      <span className={penuh ? '' : 'sr-only'}>
        {ada ? 'Tersimpan' : 'Simpan'}
        {!penuh && ` ${p.name}`}
      </span>
    </button>
  );
}

function ProdukModal({ p, onClose }: { p: ProductFull | null; onClose: () => void }) {
  const images = (p?.media ?? []).map((m, i) => ({
    src: m.src,
    thumb: m.thumb,
    video: m.type === 'video',
    badge: m.type === 'video' ? (m.audio ? 'Video bersuara' : 'Video') : undefined,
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
          {contohStudio[p.slug] && (
            <a
              href={`/#kabinet=${contohStudio[p.slug]}`}
              className="mt-5 flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-foreground px-4 text-center font-semibold transition hover:bg-foreground hover:text-background"
            >
              <FontAwesomeIcon icon={faCube} className="size-4 shrink-0" />
              Ubah model ini dalam 3D
            </a>
          )}
          <div className="mt-3 flex flex-wrap gap-x-6">
            <TombolSimpan p={p} penuh />
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-accent-text hover:underline"
            >
              Lihat di Instagram{' '}
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="size-3.5" />
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
          <WaComposer
            intro={`saya melihat "${p.name}" di website.`}
            topics={topics}
            link={produkUrl(p.slug)}
            preview={{
              image: `/og/koleksi/${p.slug}.jpg`,
              title: `${p.name} | Wooden Furniture`,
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

/** Modal saja, untuk Beranda: terbuka dari tautan #koleksi-<slug> */
export function KoleksiModal() {
  const [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    const baca = () => setSlug(location.hash.match(/^#koleksi-(.+)$/)?.[1] ?? null);
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);
  const tutup = useCallback(() => {
    setSlug(null);
    history.replaceState(null, '', location.pathname + location.search);
  }, []);
  const p = products.find((x) => x.slug === slug) ?? null;
  return <ProdukModal key={slug ?? 'tutup'} p={p} onClose={tutup} />;
}

/** Halaman Koleksi lengkap dengan filter */
export function ProdukSection() {
  const [cat, setCat] = useState<Category | 'semua'>('semua');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const [cari, setCari] = useState('');
  const [berukuran, setBerukuran] = useState(false);
  const [disimpan, setDisimpan] = useState(false);
  const simpanan = useSimpanan();
  // Tanpa kategori dulu, supaya angka di tiap kategori ikut pencarian
  const cocok = useMemo(() => {
    const kata = polos(cari).split(' ').filter(Boolean);
    return shownProducts.filter(
      (p) =>
        (!berukuran || p.berukuran) &&
        (!disimpan || simpanan.includes(p.slug)) &&
        kata.every((k) => kataCari.get(p.slug)!.includes(k)),
    );
  }, [cari, berukuran, disimpan, simpanan]);
  const list = cat === 'semua' ? cocok : cocok.filter((p) => p.category === cat);
  const hapusFilter = () => {
    setCat('semua');
    setCari('');
    setBerukuran(false);
    setDisimpan(false);
    setShown(PAGE);
  };
  const modelSimpanan = shownProducts.filter((p) => simpanan.includes(p.slug));
  const visible = list.slice(0, shown);
  const sisa = list.length - visible.length;
  const current = products.find((p) => p.slug === openSlug) ?? null;

  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#koleksi-(.+)$/);
      if (m && products.some((p) => p.slug === m[1])) setOpenSlug(m[1] ?? null);
      if (location.hash === '#ada-ukuran') setBerukuran(true);
      // Tautan kategori di footer: /koleksi/#kategori-kamar
      const k = location.hash.match(/^#kategori-(.+)$/);
      const c = categories.find((x) => x.id === k?.[1]);
      if (c) {
        setCat(c.id);
        setShown(PAGE);
        document.getElementById('koleksi')?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (location.hash.startsWith('#koleksi-'))
      history.replaceState(null, '', location.pathname + location.search);
  }, []);

  return (
    <section id="koleksi" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <div>
          <h1 className="h-section max-w-3xl">
            {products.length} model, semuanya bisa disesuaikan
          </h1>
        </div>
        <p className="leading-relaxed text-muted">
          Tekan model untuk melihat semua foto dan detailnya. Kabinet, meja TV, dan nakas juga bisa
          Anda ubah sendiri dalam 3D.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <label className="relative min-w-0 flex-[1_1_16rem]">
          <span className="sr-only">Cari model</span>
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={cari}
            maxLength={60}
            placeholder="Cari rotan, laci, bundar"
            onChange={(e) => {
              setCari(e.target.value);
              setShown(PAGE);
            }}
            className="min-h-13 w-full rounded-full border border-line bg-surface pr-4 pl-11 text-[1rem] placeholder:text-muted"
          />
        </label>
        <button
          type="button"
          aria-pressed={berukuran}
          onClick={() => {
            setBerukuran((v) => !v);
            setShown(PAGE);
          }}
          className={tombolFilter}
        >
          <FontAwesomeIcon icon={faRulerCombined} className="size-3.5" />
          Ada ukuran
        </button>
        <button
          type="button"
          aria-pressed={disimpan}
          onClick={() => {
            setDisimpan((v) => !v);
            setShown(PAGE);
          }}
          className={tombolFilter}
        >
          <FontAwesomeIcon icon={faBookmark} className="size-3.5" />
          Disimpan
          <span className="tabular-nums">{modelSimpanan.length}</span>
        </button>
      </div>

      <div className="no-scrollbar -mx-[clamp(1rem,4vw,3rem)] mt-3 overflow-x-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="flex w-max gap-2" role="group" aria-label="Filter kategori">
          {usedCats.map((c) => {
            const n = cocok.filter((p) => c.id === 'semua' || p.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => {
                  setCat(c.id);
                  setShown(PAGE);
                }}
                className={tombolFilter}
              >
                {c.label}
                <span className="text-[0.85rem] tabular-nums opacity-80">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      {disimpan && modelSimpanan.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-accent-soft p-4 sm:px-6">
          <p className="min-w-0 leading-snug">
            {modelSimpanan.length} model Anda simpan. Tanyakan semuanya dalam satu pesan.
          </p>
          <a
            href={buildWhatsAppLink(
              [
                `Halo ${siteConfig.name}, saya tertarik dengan model ini:`,
                ...modelSimpanan.map((p, i) => `${i + 1}. ${p.name}\n${produkUrl(p.slug)}`),
                'Boleh info harganya?',
              ].join('\n'),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-5 font-semibold text-accent-ink transition hover:brightness-105"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya semuanya
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
        </div>
      )}
      {list.length === 0 && (
        <div className="mt-10 rounded-xl border border-line p-6 sm:p-10">
          <p className="font-display text-[1.5rem] leading-tight">
            {disimpan && !modelSimpanan.length
              ? 'Belum ada yang disimpan'
              : 'Model tidak ditemukan'}
          </p>
          <p className="mt-2 text-muted">
            {disimpan && !modelSimpanan.length
              ? 'Tekan tanda buku di samping nama model untuk menyimpannya.'
              : 'Coba kata lain, atau kirim foto model yang Anda cari lewat WhatsApp.'}
          </p>
          <button type="button" onClick={hapusFilter} className={`${tombolFilter} mt-5`}>
            <FontAwesomeIcon icon={faXmark} className="size-3.5" />
            Tampilkan semua model
          </button>
        </div>
      )}

      <ul
        className="mt-8 grid grid-cols-1 gap-x-3 gap-y-7 min-[340px]:grid-cols-2 sm:gap-x-4 sm:gap-y-9 lg:grid-cols-3 2xl:grid-cols-4"
        aria-live="polite"
      >
        {visible.map((p) => {
          const cover = p.media.find((m) => m.type === 'image') ?? p.media[0];
          const second = p.media.filter((m) => m.type === 'image')[1];
          const nVideo = p.media.filter((m) => m.type === 'video').length;
          if (!cover) return null;
          return (
            <li key={p.slug} className="group relative">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-2">
                <Image
                  src={cover.thumb}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 340px) 48vw, 92vw"
                  className="object-cover object-[50%_85%] transition duration-700 group-hover:scale-105"
                />
                {/* Foto kedua muncul saat hover */}
                {second && (
                  <Image
                    src={second.thumb}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, 48vw"
                    className="object-cover object-[50%_85%] opacity-0 transition duration-700 group-hover:opacity-100"
                  />
                )}
                <span className="absolute top-3 right-14 left-3 flex flex-wrap gap-1.5 text-[0.8rem] font-medium text-white">
                  {contohStudio[p.slug] && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1">
                      <FontAwesomeIcon icon={faCube} className="size-3" />
                      3D
                    </span>
                  )}
                  {p.media.length > nVideo && p.media.length > 1 && (
                    <span className="max-sm:hidden rounded-full bg-black/65 px-2.5 py-1">
                      {p.media.length - nVideo} foto
                    </span>
                  )}
                  {nVideo > 0 && (
                    <span className="max-sm:hidden rounded-full bg-black/65 px-2.5 py-1">
                      {nVideo} video
                    </span>
                  )}
                </span>
              </div>
              <div className="mt-3 min-w-0">
                <h3 className="font-display text-[clamp(1.05rem,0.95rem+0.4vw,1.3rem)] leading-snug [overflow-wrap:anywhere]">
                  <button
                    type="button"
                    onClick={() => setOpenSlug(p.slug)}
                    className="text-left after:absolute after:inset-0 after:content-['']"
                  >
                    {p.name}
                  </button>
                </h3>
                <p className="mt-1 text-[0.95rem] text-muted">{p.place}</p>
              </div>
              <TombolSimpan p={p} />
            </li>
          );
        })}
      </ul>
      <div
        className={`mt-12 flex flex-col items-center gap-3 text-center ${list.length ? '' : 'hidden'}`}
      >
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
            className="mt-2 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 text-base font-semibold text-[#f6f2ef] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink"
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
      <ProdukModal key={openSlug ?? 'tutup'} p={current} onClose={close} />
    </section>
  );
}
