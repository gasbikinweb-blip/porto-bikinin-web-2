import { faArrowRight, faLeaf, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { WaComposer } from '@/components/WaComposer';
import { faqs, products, site, sorotan, steps, usaha, workshop } from '@/data/wood';
import { WhatsAppIcon } from '@/components/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouseChimney, faMugHot, faMosque, faPenRuler, faAt } from '@fortawesome/free-solid-svg-icons';

const usahaIcon = { home: faHouseChimney, cafe: faMugHot, hotel: faMosque, desain: faPenRuler } as const;
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Untuk siapa: rumah tinggal, kafe & usaha, ruang ibadah, desain sendiri (dari jenis proyek di Instagram)
function Usaha() {
  // Kolase 3 foto di kiri (dua atas, satu lebar di bawah), teks + 4 ikon keperluan di kanan
  const pick: [string, string][] = [
    ['ruang-keluarga-modern', '/produk/DR3f3DnCY91/01'],
    ['interior-kafe', '/produk/DF_ANxfTOUm/02'],
    ['ruang-keluarga-modern', '/produk/DGc6arJSxEm/01'],
  ];
  const imgs = pick.map(([slug, src]) => {
    const media = products.find((p) => p.slug === slug)?.media.filter((m) => m.type === 'image') ?? [];
    return media.find((m) => m.src.startsWith(src)) ?? media[0];
  });
  return (
    <section aria-labelledby="usaha-judul" className="overflow-hidden bg-surface-2/70">
      <div className="wrap grid grid-cols-1 items-center gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:gap-20">
        <div className="reveal relative">
          <span aria-hidden="true" className="absolute -bottom-6 -left-6 size-40 rounded-full bg-accent-soft blur-2xl sm:size-56" />
          <FontAwesomeIcon icon={faLeaf} aria-hidden="true" className="absolute -bottom-3 left-1 z-10 size-10 -rotate-12 text-accent-text/70 sm:size-12" />
          <div className="relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-3 sm:gap-4">
            {imgs[0] && (
              <div className="relative aspect-[4/3.4] -rotate-2 overflow-hidden rounded-[2rem] rounded-tr-[0.9rem] shadow-xl shadow-black/10 ring-4 ring-background">
                <Image src={imgs[0].thumb} alt="Ruang tamu klasik dengan panel dinding" fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
              </div>
            )}
            {imgs[1] && (
              <div className="relative mt-8 aspect-[4/3.6] rotate-2 overflow-hidden rounded-[2rem] rounded-bl-[0.9rem] shadow-xl shadow-black/10 ring-4 ring-background">
                <Image src={imgs[1].thumb} alt="Interior kafe karya Woodperfectin" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
            )}
            {imgs[2] && (
              <div className="relative col-span-2 -mt-2 ml-6 aspect-[16/8] overflow-hidden rounded-[2.25rem] rounded-tl-[0.9rem] shadow-xl shadow-black/10 ring-4 ring-background sm:ml-10">
                <Image src={imgs[2].src} alt="Ruang keluarga modern dengan rak dinding dan sofa" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>

        <div className="reveal min-w-0">
          <p className="eyebrow">Untuk hunian & usaha</p>
          <h2 id="usaha-judul" className="h-section mt-4">
            Satu tim untuk <em className="text-accent-text">rumah hingga ruang usaha</em>.
          </h2>
          <p className="mt-6 text-[1.08rem] leading-relaxed text-muted">
            Dari kitchen set dan wardrobe untuk rumah tinggal, sampai interior kafe dan ruang ibadah. Desain dan ukurannya mengikuti ruangan Anda,
            dikerjakan dan dipasang oleh tim Woodperfectin sendiri.
          </p>
          <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
            {usaha.map((u) => (
              <li key={u.title} className="flex min-w-0 flex-col items-center text-center">
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-surface text-accent-text shadow-sm ring-1 ring-line">
                  <FontAwesomeIcon icon={usahaIcon[u.icon]} className="size-5" />
                </span>
                <span className="mt-3 font-semibold leading-tight">{u.title}</span>
                <span className="mt-1 text-[0.85rem] leading-snug text-muted">{u.text}</span>
              </li>
            ))}
          </ul>
          <a href="#koleksi" className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-[#f1efe8] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink">
            Lihat proyek <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @woodperfectin sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = products.flatMap((p) => p.media).find((m) => m.src === '/produk/DGc6arJSxEm/04.webp');
  return (
    <section aria-label="Kutipan" className="relative isolate overflow-hidden bg-ink text-[#f1efe8]">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#17231c]/70 via-[#17231c]/40 to-[#17231c]/85" />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span aria-hidden="true" className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] text-[#c8a373]">
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.6rem,1rem+3vw,4.2rem)] leading-[1.12] font-normal tracking-[-0.01em] text-balance italic">
          Ubah ruang biasa jadi luar biasa. Hasil yang bicara, kenyamanan yang terasa.
        </blockquote>
        <figcaption className="mt-8 text-xs font-semibold tracking-[0.28em] text-[#c8a373] uppercase">Woodperfectin · Crafted with Perfection</figcaption>
      </figure>
    </section>
  );
}

// Foto tiap langkah diambil dari aset nyata (ruang klien, desain, workshop, pemasangan, hasil jadi)
function stepImage(i: number) {
  return ['/produk/DR3f3DnCY91/02-thumb.webp', '/produk/Dfwt98PnxWD/01-thumb.webp', '/produk/DbS7aNeknRR/01-thumb.webp', '/produk/DfzYJ1gH5Ih/06-thumb.webp', '/produk/DGc6arJSxEm/01-thumb.webp'][i];
}

const prosesTopics = [
  { id: 'konsultasi', label: 'Konsultasi gratis', ask: 'Saya ingin konsultasi gratis untuk interior rumah saya.' },
  { id: 'referensi', label: 'Kirim referensi desain', ask: 'Saya punya foto/referensi desain interior yang ingin diwujudkan.' },
  { id: 'survei', label: 'Tanya jadwal ukur', ask: 'Saya ingin menanyakan jadwal pengukuran ruangan.' },
];

function Proses() {
  return (
    <section id="proses" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow">Alur kerja</p>
          <h2 className="h-section mt-4">Dari konsultasi sampai ruangan siap ditempati</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">Mulai dari satu pesan WhatsApp. Konsultasinya gratis, tanya-tanya dulu juga tidak apa-apa.</p>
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
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-[1.5rem] bg-ink text-[#f1efe8] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari langkah pertama</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.3rem)] leading-tight [overflow-wrap:anywhere]">Lihat dulu pesan Anda, baru kirim ke WhatsApp.</p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f1efe8]/70">
            Pilih kebutuhan Anda, isi kota dan catatan seperlunya. Pratinjau di samping menunjukkan persis pesan yang akan masuk ke WhatsApp kami.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem]">
          <div className="-mt-4">
            <WaComposer intro="saya ingin mulai konsultasi interior." topics={prosesTopics} />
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
  { id: 'dapur', label: 'Kitchen set', ask: 'Saya ingin konsultasi kitchen set.' },
  { id: 'kamar', label: 'Kamar tidur & wardrobe', ask: 'Saya ingin konsultasi interior kamar tidur/wardrobe.' },
  { id: 'anak', label: 'Kamar anak', ask: 'Saya ingin konsultasi interior kamar anak.' },
  { id: 'keluarga', label: 'Ruang tamu & keluarga', ask: 'Saya ingin konsultasi interior ruang tamu/keluarga.' },
  { id: 'usaha', label: 'Kafe & ruang usaha', ask: 'Saya ingin konsultasi interior kafe/ruang usaha.' },
  { id: 'furniture', label: 'Sofa, kursi & meja', ask: 'Saya ingin memesan furniture (sofa/kursi/meja).' },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-[#f1efe8] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(1.7rem,1.1rem+3.6vw,4.4rem)] [overflow-wrap:anywhere] leading-[1] font-medium tracking-[-0.02em] text-balance">
            Ceritakan ruang <em className="text-[#d6b78c]">impian</em> Anda.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f1efe8]/75">Kirim foto ruangan, ukuran, atau referensi Pinterest. Konsultasi gratis, kami bantu wujudkan dari konsep sampai jadi.</p>
          <dl className="mt-auto grid gap-6 pt-10 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1efe8]/55 uppercase">WhatsApp</dt>
              <dd className="mt-1">
                <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-display text-xl hover:text-gold">
                  {siteConfig.waDisplay}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1efe8]/55 uppercase">Instagram</dt>
              <dd className="mt-1">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4 hover:text-gold">
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1efe8]/55 uppercase">Threads</dt>
              <dd className="mt-1">
                <a href={site.threads} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 break-all font-semibold underline underline-offset-4 hover:text-gold">
                  <FontAwesomeIcon icon={faAt} aria-hidden="true" className="size-4" />
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1efe8]/55 uppercase">Konsultasi</dt>
              <dd className="mt-1 font-display text-xl">Gratis, via WhatsApp</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f1efe8]/55 uppercase">Area proyek</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {['Surabaya', 'Madura', 'Sidoarjo', 'Kediri', 'Jakarta', 'Tangerang', 'Kalimantan', 'Bali'].map((k) => (
                  <span key={k} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#f1efe8]/10 px-3.5 text-sm font-semibold ring-1 ring-[#f1efe8]/15">
                    <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" className="size-3 text-gold" />
                    {k}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-2xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">Pilih topik, isi seperlunya, lalu kirim ke WhatsApp kami.</p>
          <div className="-mt-4">
            <WaComposer intro="saya menemukan Woodperfectin dari website." topics={kontakTopics} />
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
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          areaServed: ['Surabaya', 'Madura', 'Kediri', 'Jakarta', 'Kalimantan', 'Bali'],
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection />
      <Usaha />
      <WorkshopSection />
      <Kutipan />
      <SorotanSection />
      <Proses />
      <Faq />
      <Kontak />
    </>
  );
}
