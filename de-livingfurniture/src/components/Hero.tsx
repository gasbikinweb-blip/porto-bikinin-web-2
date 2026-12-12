// Hero: panel walnut tua, judul serif besar, kolase 2 foto produk + video progres produksi,
// lalu pita foto produk yang terus bergeser.
import Image from 'next/image';
import { products, site, sorotan, workshop } from '@/data/delf';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const covers = products.map((p) => ({ slug: p.slug, name: p.name, img: p.media.find((m) => m.type === 'image') })).filter((c) => c.img);
const pick = (slug: string) => covers.find((c) => c.slug === slug) ?? covers[0]!;
const workshopVideo = workshop[0]?.items.find((i) => i.type === 'video');
const totalFoto = products.reduce((n, p) => n + p.media.filter((m) => m.type === 'image').length, 0);
const totalVideo = products.reduce((n, p) => n + p.media.filter((m) => m.type === 'video').length, 0) + [...sorotan, ...workshop].reduce((n, s) => n + s.items.filter((i) => i.type === 'video').length, 0);

function Tile({ slug, className, sizes, eager }: { slug: string; className: string; sizes: string; eager?: boolean }) {
  const c = pick(slug);
  return (
    <a href={`#produk-${c.slug}`} className={`group relative block overflow-hidden rounded-[1.25rem] bg-ink-2 ${className}`}>
      <Image src={c.img!.src} alt={c.name} fill sizes={sizes} priority={eager} className="object-cover transition duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-sm font-medium text-white">{c.name}</span>
    </a>
  );
}

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-ink text-[#f3ebe0]">
      {/* Monogram DLF besar sebagai latar */}
      <span aria-hidden="true" className="mark-mask pointer-events-none absolute -top-[6%] -right-[8%] block aspect-[661/173] w-[62%] text-gold opacity-[0.06]" />

      <div className="wrap relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 lg:py-20 2xl:py-28">
        <div>
          <p className="animate-in text-xs font-semibold tracking-[0.28em] text-gold uppercase">
            {site.tagline} · {site.city}
          </p>
          <h1
            className="animate-in mt-5 font-display text-[clamp(2.6rem,1.3rem+6vw,7rem)] leading-[0.95] font-medium tracking-[-0.03em] text-balance"
            style={{ '--delay': '80ms' } as React.CSSProperties}
          >
            Furniture jati, <em className="font-normal text-[#d9a873]">dibuat sesuai</em> keinginan Anda.
          </h1>
          <p
            className="animate-in mt-6 max-w-xl text-[clamp(1rem,0.92rem+0.35vw,1.2rem)] leading-relaxed text-[#f3ebe0]/75"
            style={{ '--delay': '160ms' } as React.CSSProperties}
          >
            De Living Furniture membuat set meja makan, kursi, sofa, dipan, bufet, dan meja TV dari kayu jati untuk rumah, villa, cafe,
            resto, dan hotel. Kirim foto referensi Anda, konsultasi gratis lewat WhatsApp.
          </p>
          <div className="animate-in mt-8 flex flex-wrap gap-3" style={{ '--delay': '240ms' } as React.CSSProperties}>
            <a
              href="#koleksi"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f3ebe0] px-6 text-sm font-semibold text-[#2a1d14] transition hover:bg-white"
            >
              Lihat koleksi <span aria-hidden="true">→</span>
            </a>
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-[#f3ebe0]/30 px-6 text-sm font-semibold transition hover:border-gold hover:text-gold"
            >
              Tanya via WhatsApp
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
          {/* Angka nyata dari isi website */}
          <dl className="animate-in mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#f3ebe0]/15 pt-6" style={{ '--delay': '320ms' } as React.CSSProperties}>
            {[
              [String(products.length), 'model produk'],
              [String(totalFoto), 'foto produk'],
              [String(totalVideo), 'video'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-[clamp(1.7rem,1.2rem+1.4vw,2.6rem)] leading-none text-gold">{v}</dd>
                <dt className="mt-1.5 text-xs text-[#f3ebe0]/60">{l}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-in grid grid-cols-2 grid-rows-[repeat(2,minmax(0,1fr))] gap-3 sm:gap-4" style={{ '--delay': '200ms' } as React.CSSProperties}>
          <Tile slug="hiroshima-chair" className="row-span-2 aspect-[3/4.4] sm:aspect-auto" sizes="(min-width: 1024px) 26vw, 50vw" eager />
          <Tile slug="set-meja-makan-jati" className="aspect-square sm:aspect-[4/3.4]" sizes="(min-width: 1024px) 26vw, 50vw" eager />
          {workshopVideo ? (
            <a href="#produksi" className="relative block overflow-hidden rounded-[1.25rem] bg-ink-2">
              <video src={workshopVideo.src} poster={workshopVideo.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-sm font-medium text-white">
                <span aria-hidden="true" className="mr-1.5 inline-block size-2 rounded-full bg-gold" />
                Progres produksi
              </span>
            </a>
          ) : (
            <Tile slug="meja-tv-rotan" className="" sizes="25vw" />
          )}
        </div>
      </div>

      {/* Pita foto produk */}
      <div aria-hidden="true" className="marquee-pause overflow-hidden border-t border-[#f3ebe0]/10 py-4">
        <div className="marquee-x flex w-max gap-3">
          {[...covers, ...covers].map((c, i) => (
            <span key={c.slug + i} className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-xl sm:w-32 2xl:w-40">
              <Image src={c.img!.thumb} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
