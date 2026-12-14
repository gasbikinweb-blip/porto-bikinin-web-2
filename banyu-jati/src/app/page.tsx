import { faArrowRight, faBagShopping, faLeaf, faStore } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { WaComposer } from '@/components/WaComposer';
import { faqs, products, site, sorotan, steps, usaha, workshop } from '@/data/banyu';
import { WhatsAppIcon } from '@/components/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouseChimney, faMugHot, faHotel, faPenRuler } from '@fortawesome/free-solid-svg-icons';

const usahaIcon = { home: faHouseChimney, cafe: faMugHot, hotel: faHotel, desain: faPenRuler } as const;
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Untuk siapa: rumah, cafe/resto, hotel, desain sendiri (dari caption "Bikin Ruangan & Tempat Usaha Impian")
function Usaha() {
  // Kolase 3 foto di kiri (dua atas, satu lebar di bawah), teks + 4 ikon keperluan di kanan
  const pick: [string, string][] = [
    ['set-sofa-jati-rotan', '/produk/DfjJAojEfQb/01'],
    ['kursi-berjemur-jati', '/produk/DffSnBcE-cN/02'],
    ['set-meja-makan-6-kursi', '/produk/De1_T04kz7F/01'],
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
                <Image src={imgs[0].thumb} alt="Set sofa jati rotan untuk ruang tamu" fill sizes="(min-width: 1024px) 26vw, 52vw" className="object-cover" />
              </div>
            )}
            {imgs[1] && (
              <div className="relative mt-8 aspect-[4/3.6] rotate-2 overflow-hidden rounded-[2rem] rounded-bl-[0.9rem] shadow-xl shadow-black/10 ring-4 ring-background">
                <Image src={imgs[1].thumb} alt="Kursi berjemur jati untuk villa dan hotel" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
            )}
            {imgs[2] && (
              <div className="relative col-span-2 -mt-2 ml-6 aspect-[16/8] overflow-hidden rounded-[2.25rem] rounded-tl-[0.9rem] shadow-xl shadow-black/10 ring-4 ring-background sm:ml-10">
                <Image src={imgs[2].src} alt="Set meja makan jati 6 kursi" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>

        <div className="reveal min-w-0">
          <p className="eyebrow">Untuk hunian & usaha</p>
          <h2 id="usaha-judul" className="h-section mt-4">
            Satu pengrajin untuk <em className="text-accent-text">rumah hingga hotel</em>.
          </h2>
          <p className="mt-6 text-[1.08rem] leading-relaxed text-muted">
            Pesan satuan untuk rumah, atau dalam jumlah banyak untuk villa, hotel, cafe, dan resto. Desain dan ukurannya mengikuti kebutuhan Anda,
            dikerjakan langsung oleh pengrajin di Jepara.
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
          <a href="#koleksi" className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-[#f3ebe0] transition hover:opacity-90 dark:bg-accent dark:text-accent-ink">
            Lihat koleksi <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @banyujati_furniture_jepara sendiri (bukan testimoni karangan)
function Kutipan() {
  const bg = products.find((p) => p.slug === 'set-meja-makan-6-kursi')?.media.find((m) => m.type === 'image');
  return (
    <section aria-label="Kutipan" className="relative isolate overflow-hidden bg-ink text-[#f3ebe0]">
      {bg && <Image src={bg.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2a1d14]/70 via-[#2a1d14]/40 to-[#2a1d14]/85" />
      <figure className="wrap reveal py-24 text-center sm:py-32 2xl:py-44">
        <span aria-hidden="true" className="block font-display text-[clamp(4rem,3rem+5vw,9rem)] leading-[0.6] text-[#c9a36a]">
          &ldquo;
        </span>
        <blockquote className="mx-auto mt-4 max-w-5xl font-display text-[clamp(1.6rem,1rem+3vw,4.2rem)] leading-[1.12] font-normal tracking-[-0.01em] text-balance italic">
          Kualitas kayu jati, kenyamanan tanpa batas.
        </blockquote>
        <figcaption className="mt-8 text-xs font-semibold tracking-[0.28em] text-[#c9a36a] uppercase">Banyujati Furniture · Jepara</figcaption>
      </figure>
    </section>
  );
}

// Foto tiap langkah diambil dari aset nyata (produk, progres, packing, pengiriman)
function stepImage(i: number) {
  // Dipilih manual dari foto Instagram: referensi, konsultasi, pengerjaan di workshop, dibungkus plastik, dimuat ke pikap
  return ['/produk/DfjJAojEfQb/01-thumb.webp', '/produk/DeuDKE9k9l-/01-thumb.webp', '/produk/CeMBjUhJpbG/01-thumb.webp', '/produk/DezXr7jk7CG/03-thumb.webp', '/produk/DakmIe3CvWf/01.webp'][i];
}

const prosesTopics = [
  { id: 'referensi', label: 'Kirim referensi', ask: 'Saya punya foto/desain referensi furniture yang ingin dibuatkan.' },
  { id: 'konsultasi', label: 'Konsultasi ukuran & finishing', ask: 'Saya ingin konsultasi ukuran dan warna finishing.' },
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
        <p className="text-[1.05rem] leading-relaxed text-muted">Tidak perlu daftar akun atau isi formulir panjang. Cukup kirim pesan, tim kami yang membantu sampai barang tiba.</p>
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
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-[1.5rem] bg-ink text-[#f3ebe0] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari langkah pertama</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.3rem)] leading-tight [overflow-wrap:anywhere]">Lihat dulu pesan Anda, baru kirim ke WhatsApp.</p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f3ebe0]/70">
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
  { id: 'makan', label: 'Set meja makan', ask: 'Saya ingin memesan set meja makan.' },
  { id: 'kursi', label: 'Sofa & kursi', ask: 'Saya ingin memesan sofa/kursi jati.' },
  { id: 'lemari', label: 'Lemari & partisi', ask: 'Saya ingin memesan lemari/partisi jati.' },
  { id: 'kamar', label: 'Dipan / kamar tidur', ask: 'Saya ingin memesan furniture kamar tidur.' },
  { id: 'custom', label: 'Custom desain sendiri', ask: 'Saya punya desain/referensi sendiri untuk dibuatkan.' },
  { id: 'proyek', label: 'Villa, hotel & cafe', ask: 'Saya ingin memesan furniture untuk villa/hotel/cafe.' },
];

function Kontak() {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-[#f3ebe0] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">Kontak</p>
          <h2 className="mt-4 font-display text-[clamp(1.7rem,1.1rem+3.6vw,4.4rem)] [overflow-wrap:anywhere] leading-[1] font-medium tracking-[-0.02em] text-balance">
            Ceritakan furniture <em className="text-[#d9a873]">impian</em> Anda.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f3ebe0]/75">Kirim model, ukuran, atau foto referensi. Konsultasi gratis, kami bantu wujudkan dari kayu jati.</p>
          <dl className="mt-auto grid gap-6 pt-10 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f3ebe0]/55 uppercase">WhatsApp</dt>
              <dd className="mt-1">
                <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-display text-xl hover:text-gold">
                  {siteConfig.waDisplay}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f3ebe0]/55 uppercase">Instagram</dt>
              <dd className="mt-1">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4 hover:text-gold">
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f3ebe0]/55 uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4 hover:text-gold">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f3ebe0]/55 uppercase">Marketplace</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {[
                  { href: site.shopee, label: 'Shopee', icon: faBagShopping, color: 'bg-[#ee4d2d]' },
                  { href: site.tokopedia, label: 'Tokopedia', icon: faStore, color: 'bg-[#03ac0e]' },
                ].map((m) => (
                  <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3ebe0]/10 py-1.5 pr-4 pl-1.5 text-sm font-semibold ring-1 ring-[#f3ebe0]/15 transition hover:bg-[#f3ebe0]/20">
                    <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full text-white ${m.color}`}>
                      <FontAwesomeIcon icon={m.icon} className="size-4" />
                    </span>
                    {m.label}
                    <span className="sr-only"> (tab baru)</span>
                  </a>
                ))}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.16em] text-[#f3ebe0]/55 uppercase">Lokasi workshop</dt>
              <dd className="mt-1">
                <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center leading-snug hover:text-gold">
                  {site.address}
                  <span className="sr-only"> (Google Maps, tab baru)</span>
                </a>
              </dd>
            </div>
          </dl>
          <iframe
            src={site.mapsEmbed}
            title="Peta lokasi Banyujati Furniture di Surodadi, Kedung, Jepara"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="mt-6 aspect-[16/10] w-full rounded-2xl border-0"
          />
        </div>
        <div className="reveal min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem] xl:p-10">
          <p className="font-display text-2xl">Tulis pesan Anda</p>
          <p className="mt-1 text-sm text-muted">Pilih topik, isi seperlunya, lalu kirim ke WhatsApp kami.</p>
          <div className="-mt-4">
            <WaComposer intro="saya menemukan Banyujati Furniture dari website." topics={kontakTopics} />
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
          address: { '@type': 'PostalAddress', streetAddress: 'Surodadi RT 15 RW 05, Kedung', addressLocality: 'Jepara', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
          geo: { '@type': 'GeoCoordinates', latitude: -6.6858389, longitude: 110.648155 },
          email: site.email,
          sameAs: [site.instagram, site.threads, site.tokopedia, site.shopee],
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
