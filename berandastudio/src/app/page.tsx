import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCompassDrafting,
  faCouch,
  faEnvelope,
  faHelmetSafety,
  faStore,
} from '@fortawesome/free-solid-svg-icons';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { WaComposer } from '@/components/WaComposer';
import { ContactIcon, InstagramIcon } from '@/components/icons';
import { faqs, postImage, site, steps, usaha, workshop } from '@/data/beranda';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

const usahaIcon = {
  arsitek: faCompassDrafting,
  interior: faCouch,
  build: faHelmetSafety,
  usaha: faStore,
} as const;
// Foto tiap layanan dari karya nyata: fasad, interior, pembangunan, kost
const usahaImg = [
  postImage('DeTnp_BktBt')?.thumb,
  postImage('DfGGYTEEu2g')?.thumb,
  workshop.find((w) => w.slug === 'wip')?.items.find((i) => i.type === 'image')?.poster,
  postImage('Df8yb8RjJMY')?.thumb,
];

// Layanan: dari sorotan "Introduce" (Architect, Interior Design, Build) + jenis proyek di caption
function Layanan() {
  return (
    <section id="layanan" aria-labelledby="layanan-judul" className="bg-surface-2/70">
      <div className="wrap py-20 sm:py-28">
        <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <div>
            <p className="eyebrow" data-n="03">
              Layanan
            </p>
            <h2 id="layanan-judul" className="h-section mt-4">
              Satu studio, dari <em>gambar pertama</em> sampai serah terima
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-muted">
            Ambil satu layanan saja atau serahkan semuanya kepada kami, untuk rumah tinggal maupun
            tempat usaha.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {usaha.map((u, i) => {
            const img = usahaImg[i];
            return (
              <li
                key={u.title}
                className="reveal group relative flex flex-col overflow-hidden rounded-[1.25rem] bg-surface ring-1 ring-line"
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
                    <FontAwesomeIcon icon={usahaIcon[u.icon]} className="size-5" />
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

// Kutipan dari caption Instagram @berandastudio sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = postImage('DfKGJU6krjp', 2);
  return (
    <section
      aria-label="Kutipan"
      className="relative isolate overflow-hidden bg-ink text-[#f1ede6]"
    >
      {bg && (
        <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#141311]/75 via-[#141311]/45 to-[#141311]/90"
      />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span
          aria-hidden="true"
          className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] text-gold"
        >
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.7rem,1rem+3.2vw,4.6rem)] leading-[1.08] tracking-[-0.01em] text-balance [font-stretch:100%] !font-light">
          Rumah terbaik tidak lahir dari katalog desain mewah atau tren yang sedang berjalan. Rumah
          terbaik lahir dari cerita Anda.
        </blockquote>
        <figcaption className="mt-8 text-xs font-semibold tracking-[0.28em] text-gold uppercase">
          Beranda Studio · Design follows your character
        </figcaption>
      </figure>
    </section>
  );
}

const alurTopics = [
  {
    id: 'rumah',
    label: 'Bangun rumah baru',
    ask: 'Saya berencana membangun rumah dan ingin konsultasi dari awal.',
  },
  {
    id: 'desain',
    label: 'Desain saja',
    ask: 'Saya ingin jasa desain arsitektur (gambar & 3D) saja.',
  },
  { id: 'interior', label: 'Desain interior', ask: 'Saya ingin desain interior untuk rumah saya.' },
  { id: 'survey', label: 'Jadwal survey', ask: 'Saya ingin menjadwalkan survey lokasi.' },
];

const fieldsLahan = ['Lokasi lahan (opsional)', 'Luas / kebutuhan ruang (opsional)'] as const;
const keysLahan = ['Lokasi', 'Kebutuhan'] as const;

function Alur() {
  return (
    <section id="alur" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow" data-n="06">
            Alur kerja
          </p>
          <h2 className="h-section mt-4">Lima tahap yang jelas, dari cerita sampai bangunan</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">
          Tahapan yang dikelola dengan benar membuat membangun rumah justru jadi hal yang paling
          dinantikan.
        </p>
      </div>
      <ol className="relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
        <span
          aria-hidden="true"
          className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-line lg:block"
        />
        {steps.map((s, i) => (
          <li key={s.title} className="reveal group relative flex min-w-0 flex-col">
            <span className="relative z-10 grid size-14 place-items-center rounded-full bg-ink font-display text-2xl text-gold ring-8 ring-background dark:bg-accent dark:text-accent-ink">
              {i + 1}
            </span>
            <div className="mt-5 flex flex-1 flex-col rounded-[1.25rem] bg-surface p-5 ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/10">
              <h3 className="font-display text-[clamp(1.2rem,0.95rem+1.1vw,1.6rem)] leading-tight [overflow-wrap:anywhere] lg:text-[clamp(1.15rem,0.4rem+1.1vw,1.6rem)]">{s.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-[1.5rem] bg-ink text-[#f1ede6] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari tahap pertama</p>
          <p className="mt-4 font-display text-[clamp(1.7rem,1.3rem+1.2vw,2.6rem)] leading-tight [overflow-wrap:anywhere]">
            Ceritakan rencana Anda, lihat dulu pesannya, baru kirim.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f1ede6]/70">
            Pilih kebutuhan Anda, isi lokasi dan catatan seperlunya. Pratinjau di samping
            menunjukkan persis pesan yang akan Anda kirim lewat {kontak.name}.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem]">
          <div className="-mt-4">
            <WaComposer
              intro="saya ingin konsultasi."
              topics={alurTopics}
              fields={fieldsLahan}
              fieldKeys={keysLahan}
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
        <p className="eyebrow" data-n="07">
          FAQ
        </p>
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
  { id: 'rumah', label: 'Desain & bangun rumah', ask: 'Saya ingin desain dan membangun rumah.' },
  {
    id: 'renov',
    label: 'Renovasi / fasad',
    ask: 'Saya ingin memperbarui fasad atau merenovasi rumah.',
  },
  { id: 'interior', label: 'Desain interior', ask: 'Saya ingin desain interior.' },
  {
    id: 'usaha',
    label: 'Kost / tempat usaha',
    ask: 'Saya ingin merancang kost atau tempat usaha.',
  },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-[#f1ede6] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <p className="eyebrow !text-gold before:!text-gold" data-n="08">
            Kontak
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,1.2rem+3.8vw,4.8rem)] [overflow-wrap:anywhere] leading-[1] text-balance">
            Siap merancang <em>ruang Anda</em> bersama kami?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f1ede6]/75">
            Ceritakan lokasi lahan, kebutuhan ruang, dan suasana yang Anda inginkan. Kami bantu dari
            desain hingga pembangunan.
          </p>
          <dl className="mt-auto grid gap-6 pt-10 min-[1400px]:grid-cols-2">
            {hasWa && (
              <div>
                <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ede6]/55 uppercase">
                  WhatsApp
                </dt>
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
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ede6]/55 uppercase">
                Instagram
              </dt>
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
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ede6]/55 uppercase">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all font-semibold underline underline-offset-4 hover:text-gold"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="size-4 shrink-0" />
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="min-[1400px]:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1ede6]/55 uppercase">
                Area layanan
              </dt>
              <dd className="mt-1">
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center leading-snug hover:text-gold"
                >
                  {site.area}
                  <span className="sr-only"> (Google Maps, tab baru)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-3xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">
            Pilih topik, isi seperlunya, lalu kirim lewat {kontak.name}.
          </p>
          <div className="-mt-4">
            <WaComposer
              intro="saya menemukan Beranda Studio dari website."
              topics={kontakTopics}
              fields={fieldsLahan}
              fieldKeys={keysLahan}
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
          '@type': 'ProfessionalService',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          ...(siteConfig.waNumber ? { telephone: `+${siteConfig.waNumber}` } : {}),
          email: siteConfig.email,
          image: new URL('/og.jpg', siteConfig.url).href,
          areaServed: ['Tasikmalaya', 'Ciamis', 'Bandung'],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tasikmalaya',
            addressRegion: 'Jawa Barat',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection />
      <Layanan />
      <WorkshopSection />
      <Kutipan />
      <SorotanSection />
      <Alur />
      <Faq />
      <Kontak />
    </>
  );
}
