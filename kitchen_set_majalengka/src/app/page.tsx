import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBed,
  faKitchenSet,
  faLocationDot,
  faPlus,
  faTableCellsLarge,
  faTv,
} from '@fortawesome/free-solid-svg-icons';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { BandingSection } from '@/components/BandingSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { WaComposer } from '@/components/WaComposer';
import { ContactIcon, InstagramIcon } from '@/components/icons';
import { faqs, layanan, site, steps } from '@/data/mjl';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

const layananIcon = {
  dapur: faKitchenSet,
  kamar: faBed,
  ruang: faTv,
  partisi: faTableCellsLarge,
} as const;

// Layanan: jenis pekerjaan yang muncul di caption dan sorotan Instagram
function Layanan() {
  return (
    <section id="layanan" aria-labelledby="layanan-judul">
      <div className="wrap pb-20 sm:pb-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="eyebrow">Layanan</p>
            <h2 id="layanan-judul" className="h-section mt-4">
              Satu tim untuk seisi rumah
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-muted">
            Mulai dari satu kabinet atau satu kamar. Ukuran, warna, dan susunannya mengikuti ruang
            Anda.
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

const alurTopics = [
  { id: 'dapur', label: 'Kitchen set', ask: 'Saya ingin membuat kitchen set.' },
  {
    id: 'kamar',
    label: 'Kamar / lemari',
    ask: 'Saya ingin membuat lemari atau kamar set.',
  },
  {
    id: 'partisi',
    label: 'Partisi / lainnya',
    ask: 'Saya ingin membuat partisi atau mebel custom.',
  },
  { id: 'ukur', label: 'Ukur ruangan', ask: 'Saya ingin bertanya soal pengukuran ruangan.' },
];

const fieldsRuang = ['Lokasi (opsional)', 'Ukuran / kebutuhan ruang (opsional)'] as const;
const keysRuang = ['Lokasi', 'Kebutuhan'] as const;

function Alur() {
  return (
    <section id="alur" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow">Cara pesan</p>
          <h2 className="h-section mt-4">Empat tahap, dari foto sampai terpasang</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">
          Cukup mulai dari foto ruangannya. Sisanya kami bantu sampai kabinetnya siap dipakai.
        </p>
      </div>
      <ol className="relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-5">
        <span
          aria-hidden="true"
          className="absolute top-7 right-[12%] left-[12%] hidden border-t-2 border-dashed border-line lg:block"
        />
        {steps.map((s, i) => (
          <li key={s.title} className="reveal group relative flex min-w-0 flex-col">
            <span className="relative z-10 grid size-14 place-items-center rounded-full bg-accent font-display text-2xl text-accent-ink ring-8 ring-background">
              {i + 1}
            </span>
            <div className="mt-5 flex flex-1 flex-col rounded-lg bg-surface p-5 ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/10">
              <h3 className="font-display text-[clamp(1.2rem,0.95rem+1.1vw,1.6rem)] leading-tight [overflow-wrap:anywhere] lg:text-[clamp(1.15rem,0.4rem+1.1vw,1.6rem)]">
                {s.title}
              </h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-lg bg-ink text-[#f1f2f4] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari tahap pertama</p>
          <p className="mt-4 font-display text-[clamp(1.7rem,1.3rem+1.2vw,2.6rem)] leading-tight [overflow-wrap:anywhere]">
            Ceritakan ruang Anda, lihat dulu pesannya, baru kirim.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f1f2f4]/70">
            Pilih kebutuhan Anda, isi lokasi dan catatan seperlunya. Pratinjau di samping
            menunjukkan persis pesan yang akan Anda kirim lewat {kontak.name}.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-lg">
          <div className="-mt-4">
            <WaComposer
              intro="saya ingin konsultasi."
              topics={alurTopics}
              fields={fieldsRuang}
              fieldKeys={keysRuang}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section
      id="faq"
      className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <div className="reveal">
        <p className="eyebrow">FAQ</p>
        <h2 className="h-section mt-4">Pertanyaan yang sering masuk</h2>
      </div>
      <div className="reveal divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold">
              {f.q}
              <span
                aria-hidden="true"
                className="faq-plus grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform group-open:bg-accent group-open:text-accent-ink"
              >
                <FontAwesomeIcon icon={faPlus} className="size-3.5" />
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
  { id: 'dapur', label: 'Kitchen set', ask: 'Saya ingin membuat kitchen set.' },
  {
    id: 'kamar',
    label: 'Kamar & lemari',
    ask: 'Saya ingin membuat lemari atau kamar set.',
  },
  { id: 'ruang', label: 'Backdrop TV', ask: 'Saya ingin membuat backdrop atau meja TV.' },
  {
    id: 'partisi',
    label: 'Partisi / lainnya',
    ask: 'Saya ingin membuat partisi atau mebel custom.',
  },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-ink text-[#f1f2f4] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <p className="eyebrow !text-gold">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,1.2rem+3.8vw,4.8rem)] [overflow-wrap:anywhere] leading-[1] text-balance">
            Ruang mana yang mau ditata?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f1f2f4]/75">
            Kirim foto atau ukuran ruangnya, dan sebutkan model yang Anda suka. Kami bantu dari
            sana.
          </p>
          <dl className="mt-auto grid gap-6 pt-10 min-[1400px]:grid-cols-2">
            {hasWa && (
              <div>
                <dt className="text-sm text-[#f1f2f4]/65">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={buildWhatsAppLink(generalMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-display text-2xl hover:text-gold"
                  >
                    <ContactIcon className="size-5" />
                    {siteConfig.waDisplay}
                    <span className="sr-only"> (tab baru)</span>
                  </a>
                </dd>
              </div>
            )}
            <div className="min-[1400px]:col-span-2">
              <dt className="text-sm text-[#f1f2f4]/65">Instagram</dt>
              <dd className="mt-1">
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 break-all font-semibold underline underline-offset-4 hover:text-gold"
                >
                  <InstagramIcon className="size-5 shrink-0" />
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div className="min-[1400px]:col-span-2">
              <dt className="text-sm text-[#f1f2f4]/65">Lokasi</dt>
              <dd className="mt-1">
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 leading-snug font-semibold underline underline-offset-4 hover:text-gold"
                >
                  <FontAwesomeIcon icon={faLocationDot} className="size-4 shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{site.city}</span>
                  <span className="sr-only"> (Google Maps, tab baru)</span>
                </a>
                <span className="block text-[#f1f2f4]/75">Melayani {site.area}</span>
              </dd>
            </div>
          </dl>
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-lg xl:p-10">
          <p className="font-display text-3xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">
            Pilih topik, isi seperlunya, lalu kirim lewat {kontak.name}.
          </p>
          <div className="-mt-4">
            <WaComposer
              intro="saya melihat website Anda."
              topics={kontakTopics}
              fields={fieldsRuang}
              fieldKeys={keysRuang}
            />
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
          '@type': 'HomeAndConstructionBusiness',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          ...(siteConfig.waNumber ? { telephone: `+${siteConfig.waNumber}` } : {}),
          image: new URL('/og.jpg', siteConfig.url).href,
          areaServed: ['Majalengka', 'Indramayu', 'Cirebon'],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Majalengka',
            addressRegion: 'Jawa Barat',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram, site.tiktok],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection />
      <Layanan />
      <BandingSection />
      <WorkshopSection />
      <Alur />
      <Faq />
      <Kontak />
    </>
  );
}
