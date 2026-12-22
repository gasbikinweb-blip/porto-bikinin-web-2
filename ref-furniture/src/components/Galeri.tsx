'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { kategori, proyek, type Proyek } from '@/data/proyek';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { IkonKanan, IkonKiri, IkonTutup, IkonWa } from './icons';
import { KartuProyek } from './KartuProyek';

// Pilihan disimpan di alamat halaman (#kategori/proyek) supaya bisa dibagikan dan tombol Kembali berfungsi
const berlangganan = (cb: () => void) => {
  // Klik menu Next.js memakai pushState yang tidak memicu hashchange, jadi dipantau lewat Navigation API
  const navigasi = (window as Window & { navigation?: EventTarget }).navigation;
  navigasi?.addEventListener('currententrychange', cb);
  window.addEventListener('hashchange', cb);
  window.addEventListener('popstate', cb);
  return () => {
    navigasi?.removeEventListener('currententrychange', cb);
    window.removeEventListener('hashchange', cb);
    window.removeEventListener('popstate', cb);
  };
};
const gantiHash = (hash: string) => {
  window.history.replaceState(window.history.state, '', `#${hash}`);
  window.dispatchEvent(new Event('hashchange'));
};

export function Galeri() {
  const hash = useSyncExternalStore(berlangganan, () => window.location.hash.slice(1), () => '');
  const [kat = '', slug] = hash.split('/');
  const aktif = kategori.some((k) => k.id === kat) ? kat : 'semua';
  const tampil = proyek.filter((p) => aktif === 'semua' || p.kat === aktif);
  const terbuka = proyek.find((p) => p.slug === slug);

  return (
    <>
      <div className="flex flex-wrap border-[3px] border-b-0 border-nat" role="group" aria-label="Saring proyek">
        {[{ id: 'semua', label: 'Semua' }, ...kategori].map((k) => (
          <button key={k.id} type="button" className="saring" aria-pressed={aktif === k.id} onClick={() => gantiHash(k.id)}>
            {k.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{tampil.length} proyek ditampilkan</p>
      <ul className="rangka grid-cols-1 border-[3px] border-nat bg-panel-2! min-[22rem]:grid-cols-2 lg:grid-cols-4">
        {tampil.map((p) => (
          <li key={p.slug} className="outline-[3px] outline-nat">
            <button type="button" className="group block h-full w-full text-left" onClick={() => { window.location.hash = `${aktif}/${p.slug}`; }}>
              <KartuProyek p={p} />
            </button>
          </li>
        ))}
      </ul>
      {terbuka && <Jendela key={terbuka.slug} p={terbuka} tutup={() => gantiHash(aktif)} />}
    </>
  );
}

function Jendela({ p, tutup }: { p: Proyek; tutup: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const f = p.foto[i]!;
  const geser = (n: number) => setI((x) => (x + n + p.foto.length) % p.foto.length);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      d?.close();
      document.documentElement.style.overflow = '';
    };
  }, []);

  const pesan = [
    `Halo ${siteConfig.name}, saya tertarik dengan proyek ini:`,
    `*${p.nama}*`,
    p.ukuran && `Ukuran: ${p.ukuran}`,
    p.lokasi && `Lokasi proyek: ${p.lokasi}`,
    `${siteConfig.url}/proyek#semua/${p.slug}`,
    '',
    'Boleh minta perkiraan harga kalau dibuat untuk ruang saya?',
  ].filter((x) => x !== undefined).join('\n');

  return (
    <dialog
      ref={ref}
      className="jendela"
      aria-labelledby="judul-proyek"
      onCancel={(e) => { e.preventDefault(); tutup(); }}
      onClick={(e) => { if (e.target === ref.current) tutup(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') geser(1);
        if (e.key === 'ArrowLeft') geser(-1);
      }}
    >
      <div className="rangka md:grid-cols-[1.35fr_1fr]">
        <div className="relative bg-panel-2!">
          <Image src={f.src} alt={f.alt} width={f.w} height={f.h} loading="eager" className="mx-auto h-[52dvh] w-full object-contain md:h-[min(86dvh,56rem)]" />
          {f.desain && <p className="absolute bottom-3 left-3 bg-panel px-3 py-1 text-sm font-medium">Gambar desain</p>}
          {p.foto.length > 1 && (
            <>
              <button type="button" onClick={() => geser(-1)} aria-label="Foto sebelumnya" className="absolute top-1/2 left-0 grid size-12 -translate-y-1/2 place-items-center bg-panel hover:text-emas-teks"><IkonKiri /></button>
              <button type="button" onClick={() => geser(1)} aria-label="Foto berikutnya" className="absolute top-1/2 right-0 grid size-12 -translate-y-1/2 place-items-center bg-panel hover:text-emas-teks"><IkonKanan /></button>
            </>
          )}
        </div>
        <div className="flex flex-col gap-5 p-4 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <h2 id="judul-proyek" className="text-[clamp(1.15rem,0.9rem+1vw,1.7rem)]">{p.nama}</h2>
            <button type="button" onClick={tutup} aria-label="Tutup" className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center hover:text-emas-teks"><IkonTutup /></button>
          </div>
          <p>{p.teks}</p>
          {(p.lokasi || p.ukuran) && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1">
              {p.lokasi && <><dt className="text-redup">Lokasi</dt><dd>{p.lokasi}</dd></>}
              {p.ukuran && <><dt className="text-redup">Ukuran</dt><dd>{p.ukuran}</dd></>}
            </dl>
          )}
          {p.foto.length > 1 && (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-2">
              {p.foto.map((x, n) => (
                <button key={x.src} type="button" onClick={() => setI(n)} aria-label={`Lihat foto ${n + 1}`} aria-pressed={n === i} className="foto aspect-square outline-offset-0 aria-pressed:outline-[3px] aria-pressed:outline-emas">
                  <Image src={x.kecil} alt="" fill loading="eager" sizes="5rem" />
                </button>
              ))}
            </div>
          )}
          <a href={buildWhatsAppLink(pesan)} target="_blank" rel="noopener noreferrer" className="tombol tombol-emas mt-auto">
            <IkonWa /> Tanya harga yang serupa
          </a>
        </div>
      </div>
    </dialog>
  );
}
