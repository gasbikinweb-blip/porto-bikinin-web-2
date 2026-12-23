// Layanan: jenis furniture yang muncul di caption Instagram
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faCouch, faTableCellsLarge, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { layanan } from '@/data/ws';

const layananIcon = {
  makan: faUtensils,
  kamar: faBed,
  ruang: faCouch,
  hpl: faTableCellsLarge,
} as const;

export function LayananSection() {
  return (
    <section id="layanan" aria-labelledby="layanan-judul">
      <div className="wrap pb-20 sm:pb-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="eyebrow">Layanan</p>
            <h2 id="layanan-judul" className="h-section mt-4">
              Furniture untuk seisi rumah
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-muted">
            Mulai dari satu kursi sampai isi satu kafe. Ukuran, bahan, dan warnanya mengikuti
            permintaan Anda.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 xl:grid-cols-4">
          {layanan.map((u) => {
            const img = u.img;
            return (
              <li
                key={u.title}
                className="reveal group relative flex flex-col overflow-hidden rounded-lg bg-surface ring-1 ring-line"
              >
                {img && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={img}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span
                    aria-hidden="true"
                    className="relative z-10 -mt-11 mb-3 grid size-12 place-items-center rounded-xl bg-surface text-xl text-accent-text shadow ring-1 ring-line"
                  >
                    <FontAwesomeIcon icon={layananIcon[u.icon]} className="size-5" />
                  </span>
                  <h3 className="font-display text-[1.6rem] leading-tight">{u.title}</h3>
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
