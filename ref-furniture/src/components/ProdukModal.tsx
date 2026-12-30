'use client';

// Pop-up satu proyek: galeri foto, spesifikasi, dan tanya lewat WhatsApp
import { ArrowIcon } from './icons';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { labelKategori as catLabel, type ProductFull } from '@/data/ref';
import { produkUrl } from '@/lib/whatsapp';

const topics = [
  { id: 'konsultasi', label: 'Mau konsultasi', ask: 'Saya mau konsultasi dulu untuk model seperti ini.' },
  { id: 'harga', label: 'Tanya harga', ask: 'Boleh minta perkiraan harga untuk model seperti ini?' },
  { id: 'custom', label: 'Custom ukuran/warna', ask: 'Apakah ukuran, warna, dan bahannya bisa disesuaikan?' },
  { id: 'waktu', label: 'Lama pengerjaan', ask: 'Berapa lama pengerjaannya?' },
  { id: 'survei', label: 'Minta survei', ask: 'Apakah bisa survei ke lokasi saya?' },
] as const;

export function ProdukModal({ p, onClose }: { p: ProductFull | null; onClose: () => void }) {
  const images = (p?.media ?? []).map((m, i) => ({
    src: m.src,
    thumb: m.thumb,
    video: m.type === 'video',
    badge: m.desain ? 'Gambar desain' : undefined,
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
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text hover:underline">
            Lihat di Instagram <ArrowIcon className="size-4 -rotate-45" />
            <span className="sr-only"> (tab baru)</span>
          </a>
          <WaComposer intro={`saya tertarik dengan proyek "${p.name}".`} topics={topics} link={produkUrl(p.slug)} copyLabel="Salin link proyek" />
        </>
      )}
    </DetailModal>
  );
}
