import { faArrowRight, faCrown, faLocationDot, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { WaComposer } from '@/components/WaComposer';
import { faqs, kota, materials, products, site, steps } from '@/data/mahkota';
import { WhatsAppIcon } from '@/components/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAt } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Material: bagian khas Mahkota Jaya. Daftar dari caption "Materials: Wood, Stainless Steel, Besi & Coating, Custom"
// dan "Top Table: Marmer Import". Kartu foto bergaya galeri: satu besar di kiri, lima di kanan.
const materialImg: Record<string, string> = {
  gold: '/produk/De4fM_9BAKg/01.webp',
  silver: '/produk/DfJMnYrBYvq/01.webp',
  marmer: '/produk/DfKoAIUB2uc/01.webp',
  jati: '/produk/DfeqOwvn78G/01.webp',
  besi: '/produk/DfAOkp4nyz4/01.webp',
  kain: '/produk/DfZg6DDH4Tw/02.webp',
};

function Material() {
  return (
    <section id="material" aria-labelledby="material-judul" className="relative isolate overflow-hidden bg-ink text-[#f6f0e4]">
      <span aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 size-[36rem] rounded-full bg-[#d4a95c]/10 blur-3xl" />
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-gold uppercase">
              <FontAwesomeIcon icon={faCrown} aria-hidden="true" className="size-4" /> Material
            </p>
            <h2 id="material-judul" className="h-section mt-4">
              Dipilih untuk <em className="text-[#e2bb75]">berkilau & tahan lama</em>
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-[#f6f0e4]/75">
            Padukan sesuka Anda: kaki stainless gold dengan top marmer, rangka jati dengan jok beludru, atau besi coating warna pilihan.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {materials.map((m, i) => (
            <li
              key={m.key}
              className={`reveal group relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-[1.5rem] ring-1 ring-[#f6f0e4]/10 sm:min-h-[17rem] ${i === 0 ? 'min-[480px]:col-span-2 lg:row-span-2 lg:min-h-[36rem]' : ''}`}
            >
              <Image src={materialImg[m.key]!} alt="" fill sizes={i === 0 ? '(min-width: 1024px) 50vw, 92vw' : '(min-width: 1024px) 25vw, (min-width: 480px) 46vw, 92vw'} className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f0c09] via-[#0f0c09]/55 to-transparent" />
              <div className="p-5 sm:p-6">
                <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">{String(i + 1).padStart(2, '0')}</span>
                <h3 className={`mt-1 font-display leading-tight ${i === 0 ? 'text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)]' : 'text-[1.45rem]'}`}>{m.title}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-[#f6f0e4]/75">{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <a href="#kontak" className="reveal mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 font-semibold text-[#15110d] transition hover:bg-[#e2bb75]">
          Konsultasikan material <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
        </a>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @mahkotajayafurnitures sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = products.flatMap((p) => p.media).find((m) => m.src === '/produk/DfUsM33BzHA/01.webp');
  return (
    <section aria-label="Kutipan" className="relative isolate overflow-hidden bg-ink text-[#f6f0e4]">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#15110d]/70 via-[#15110d]/40 to-[#15110d]/85" />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span aria-hidden="true" className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] text-[#d4a95c]">
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.6rem,1rem+3vw,4.2rem)] leading-[1.12] font-normal tracking-[-0.01em] text-balance italic">
          Wujudkan furniture impian Anda, untuk keceriaan saat berkumpul bersama keluarga tercinta.
        </blockquote>
        <figcaption className="mt-8 text-xs font-semibold tracking-[0.28em] text-[#d4a95c] uppercase">Mahkota Jaya Furniture · Jepara</figcaption>
      </figure>
    </section>
  );
}

// Foto tiap langkah diambil dari aset nyata (ruang klien, desain, workshop, pemasangan, hasil jadi)
function stepImage(i: number) {
  return ['/produk/Dew3WZ_H4K3/02-thumb.webp', '/produk/DfUVX5sBKTm/01-thumb.webp', '/produk/Dfrzx_VhoPA/01.webp', '/sorotan/readystok/01.webp', '/sorotan/jaksel/01.webp'][i];
}

const prosesTopics = [
  { id: 'referensi', label: 'Kirim foto model', ask: 'Saya punya foto model furniture yang ingin dibuatkan.' },
  { id: 'konsultasi', label: 'Konsultasi ukuran & warna', ask: 'Saya ingin konsultasi ukuran, warna stainless, dan top meja.' },
  { id: 'kirim', label: 'Tanya pengiriman', ask: 'Saya ingin menanyakan pengiriman dan ongkos kirim ke kota saya.' },
];

function Proses() {
  return (
    <section id="proses" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow">Cara pesan</p>
          <h2 className="h-section mt-4">Lima langkah mudah, semuanya lewat WhatsApp</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">Tidak perlu daftar akun atau isi formulir panjang. Cukup kirim pesan, tim kami membantu sampai barang tiba.</p>
      </div>
      <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
        <span aria-hidden="true" className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-line lg:block" />
        {steps.map((s, i) => {
          const img = stepImage(i);
          return (
            <li key={s.title} className="reveal group relative flex flex-col">
              <span className="relative z-10 grid size-14 place-items-center rounded-full bg-ink font-display text-xl text-gold ring-8 ring-background dark:bg-accent dark:text-accent-ink">
                {i + 1}
              </span>
              <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-[1.25rem] bg-surface ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/10">
                {img && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                    <Image src={img} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.4rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-[1.5rem] bg-ink text-[#f6f0e4] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari langkah pertama</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.3rem)] leading-tight [overflow-wrap:anywhere]">Lihat dulu pesan Anda, baru kirim ke WhatsApp.</p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f6f0e4]/70">
            Pilih kebutuhan Anda, isi kota dan catatan seperlunya. Pratinjau di samping menunjukkan persis pesan yang akan masuk ke WhatsApp kami.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem]">
          <div className="-mt-4">
            <WaComposer intro="saya ingin mulai pesan furniture." topics={prosesTopics} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="reveal">
        <p className="eyebrow">FAQ</p>
        <h2 className="h-section mt-4">Pertanyaan yang sering masuk</h2>
      </div>
      <div className="reveal divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold">
              {f.q}
              <span aria-hidden="true" className="faq-plus grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform group-open:bg-accent group-open:text-accent-ink">
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const kontakTopics = [
  { id: 'makan', label: 'Meja makan', ask: 'Saya ingin memesan meja makan.' },
  { id: 'kursi', label: 'Kursi stainless', ask: 'Saya ingin memesan kursi stainless.' },
  { id: 'sofa', label: 'Sofa', ask: 'Saya ingin memesan sofa.' },
  { id: 'kamar', label: 'Set kamar', ask: 'Saya ingin memesan set kamar.' },
  { id: 'konsol', label: 'Konsol, bufet & meja TV', ask: 'Saya ingin memesan meja konsol/bufet/meja TV.' },
  { id: 'custom', label: 'Custom desain sendiri', ask: 'Saya punya desain/foto sendiri untuk dibuatkan.' },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-[#f6f0e4] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(1.7rem,1.1rem+3.6vw,4.4rem)] [overflow-wrap:anywhere] leading-[1] font-medium tracking-[-0.02em] text-balance">
            Ceritakan furniture <em className="text-[#e2bb75]">impian</em> Anda.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f6f0e4]/75">Kirim model, ukuran, atau foto referensi. Kami bantu wujudkan dengan stainless, marmer, atau kayu jati pilihan Anda.</p>
          <dl className="mt-auto grid gap-6 pt-10 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f6f0e4]/55 uppercase">WhatsApp</dt>
              <dd className="mt-1">
                <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-display text-xl hover:text-gold">
                  {siteConfig.waDisplay}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f6f0e4]/55 uppercase">Instagram</dt>
              <dd className="mt-1">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4 hover:text-gold">
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f6f0e4]/55 uppercase">Threads</dt>
              <dd className="mt-1">
                <a href={site.threads} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 break-all font-semibold underline underline-offset-4 hover:text-gold">
                  <FontAwesomeIcon icon={faAt} aria-hidden="true" className="size-4" />
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f6f0e4]/55 uppercase">Pesanan sampai ke</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {kota.map((k) => (
                  <span key={k} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#f6f0e4]/10 px-3.5 text-sm font-semibold ring-1 ring-[#f6f0e4]/15">
                    <FontAwesomeIcon icon={faTruckFast} aria-hidden="true" className="size-3 text-gold" />
                    {k}
                  </span>
                ))}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f6f0e4]/55 uppercase">Lokasi workshop</dt>
              <dd className="mt-1">
                <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 leading-snug hover:text-gold">
                  <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" className="size-4 shrink-0 text-gold" />
                  {site.address}
                  <span className="sr-only"> (Google Maps, tab baru)</span>
                </a>
              </dd>
            </div>
          </dl>
          <iframe
            src={site.mapsEmbed}
            title="Peta lokasi Mahkota Jaya Furniture di Bawu, Batealit, Jepara"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="mt-6 aspect-[16/10] w-full rounded-2xl border-0"
          />
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-2xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">Pilih topik, isi seperlunya, lalu kirim ke WhatsApp kami.</p>
          <div className="-mt-4">
            <WaComposer intro="saya menemukan Mahkota Jaya Furniture dari website." topics={kontakTopics} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FurnitureStore',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: { '@type': 'PostalAddress', streetAddress: 'Jl. Bawu – Batealit RT 31/06', addressLocality: 'Jepara', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection />
      <Material />
      <SorotanSection />
      <WorkshopSection />
      <Proses />
      <Kutipan />
      <Faq />
      <Kontak />
    </>
  );
}
