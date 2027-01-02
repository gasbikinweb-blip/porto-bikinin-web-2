// Empat layanan utama. Isi dari caption Instagram; tanpa angka atau klaim karangan.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { foto, layanan } from '@/data/katalog';

export function TentangSection() {
  return (
    <section id="tentang" className="wrap pb-20 sm:pb-28">
      <div className="reveal grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
        <h2 className="h-section max-w-3xl">Bangunan, interior, dan besi dalam satu tim</h2>
        <p className="leading-relaxed text-muted">
          Anda tidak perlu mencari tukang sendiri-sendiri. Bisa satu rumah penuh, bisa juga satu
          dinding saja.
        </p>
      </div>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[minmax(0,17rem)_minmax(0,17rem)] 2xl:grid-rows-[minmax(0,21rem)_minmax(0,21rem)]">
        {layanan.map((u, i) => (
          <li
            key={u.slug}
            className={`reveal group relative min-h-72 min-w-0 overflow-hidden rounded-lg bg-surface-2 lg:min-h-0 ${['lg:col-span-5 lg:row-span-2', 'lg:col-span-7', 'lg:col-span-4', 'lg:col-span-3'][i]}`}
          >
            <Image
              src={foto(u.slug).type === 'video' ? foto(u.slug).thumb : foto(u.slug).src}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 47vw, 92vw"
              className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-4 pt-20 text-white sm:p-5 sm:pt-20">
              <h3 className="font-display text-[1.45rem] leading-tight">
                <Link
                  href={u.href}
                  className="inline-flex items-center gap-2.5 after:absolute after:inset-0 after:content-['']"
                >
                  {u.title}
                  <FontAwesomeIcon icon={faArrowRight} className="size-3.5 shrink-0" />
                </Link>
              </h3>
              <p className="mt-1 leading-snug text-white/85">{u.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
