import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faBuilding, faHouseChimney, faMugHot } from '@fortawesome/free-solid-svg-icons';
import { products, usaha } from '@/data/ref';

const usahaIcon = { home: faHouseChimney, cafe: faMugHot, hotel: faBed, desain: faBuilding } as const;

// Untuk siapa: rumah, cafe/resto, hotel, desain sendiri (dari caption "Bikin Ruangan & Tempat Usaha Impian")
export function UsahaSection() {
  const pick = ['dapur-jalan-kaliurang', 'kedai-es-krim-magelang', 'kamar-kost-palagan', 'kantor-desa-sokoagung']
    .map((s) => products.find((p) => p.slug === s)?.media.find((m) => m.type === 'image'));
  return (
    <section aria-labelledby="usaha-judul" className="bg-surface-2/70">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="eyebrow">Untuk hunian & usaha</p>
            <h2 id="usaha-judul" className="h-section mt-4">
              Satu tim untuk rumah, toko, kost, hingga kantor
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-muted">Pesan satu lemari untuk rumah atau interior lengkap untuk usaha, desain dan ukurannya mengikuti kebutuhan Anda.</p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {usaha.map((u, i) => {
            const img = pick[i];
            return (
              <li key={u.title} className="reveal group relative flex flex-col overflow-hidden rounded-[1.25rem] bg-surface ring-1 ring-line">
                {img && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={img.thumb} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span aria-hidden="true" className="relative z-10 -mt-11 mb-3 grid size-12 place-items-center rounded-xl bg-surface text-xl text-accent-text shadow ring-1 ring-line">
                    <FontAwesomeIcon icon={usahaIcon[u.icon]} className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-medium">{u.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{u.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
