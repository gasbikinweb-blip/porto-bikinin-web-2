// Hero: teks di kiri, foto proyek potret yang berganti di kanan (foto asli 4:5, jadi tidak ditarik selebar layar).
// Di bawahnya pita foto proyek yang bergeser pelan.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCheck, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { HeroSlider, type Slide } from './HeroSlider';
import { ContactIcon } from './icons';
import { foto, products, site } from '@/data/amartha';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

const pick = [
  'ic-house-dapur',
  'l-house-wardrobe',
  'djavaloka',
  'malang-dapur-kayu',
  'spica-bakery',
  'malang-kamar-panel',
];

const slides: Slide[] = pick.map((slug) => {
  const p = products.find((x) => x.slug === slug)!;
  return { slug, name: p.name, place: p.place, src: foto(slug).src };
});

// Hanya proyek jadi; konsep desain tidak ikut
const covers = products
  .filter((p) => p.category !== 'desain')
  .map((p) => ({ slug: p.slug, src: p.media.find((m) => m.type === 'image')?.thumb }))
  .filter((c) => c.src);

const poin = ['Konsultasi gratis', 'Survey gratis', 'Gambar 3D sebelum produksi'];

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden">
      <div className="wrap grid grid-cols-1 gap-8 pt-[calc(4.5rem+1.25rem)] pb-10 sm:gap-12 sm:pt-[calc(4.5rem+2.5rem)] sm:pb-14 lg:min-h-[min(100svh,64rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16 2xl:gap-24">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-medium text-muted sm:text-base">
            <FontAwesomeIcon icon={faLocationDot} className="size-4 shrink-0 text-accent-text" />
            Workshop di {site.city}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,1.05rem+4.5vw,5.6rem)] leading-[1.02] text-balance [overflow-wrap:anywhere]">
            Interior yang dibuat pas untuk ruang Anda
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1rem,0.94rem+0.35vw,1.25rem)] leading-relaxed text-muted">
            Kitchen set, wardrobe, backdrop TV, sampai interior cafe. Kami gambar dulu dalam 3D,
            produksi di workshop sendiri, lalu pasang sampai siap dipakai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-5 font-semibold text-accent-ink transition hover:opacity-90 sm:px-6"
            >
              <ContactIcon className="size-5 shrink-0" />
              <span>
                Konsultasi<span className="hidden min-[360px]:inline"> via {kontak.name}</span>
              </span>
              <span className="sr-only"> (tab baru)</span>
            </a>
            <a
              href="#proyek"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-foreground/25 px-5 font-semibold transition hover:border-foreground sm:px-6"
            >
              Lihat proyek
              <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.95rem] text-muted">
            {poin.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCheck} className="size-3.5 shrink-0 text-accent-text" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroSlider slides={slides} />
      </div>

      {/* Pita foto proyek */}
      <div aria-hidden="true" className="marquee-pause overflow-hidden border-y border-line py-4">
        <div className="marquee-x flex w-max gap-3">
          {[...covers, ...covers].map((c, i) => (
            <span
              key={c.slug + i}
              className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-md bg-surface-2 sm:w-32 2xl:w-40"
            >
              <Image src={c.src!} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
