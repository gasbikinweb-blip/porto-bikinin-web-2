import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { LazyVideo } from '@/components/LazyVideo';
import { ProdukSection } from '@/components/ProdukSection';
import { SorotanSection } from '@/components/SorotanSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { ArrowIcon, InstagramIcon, PinIcon, WhatsAppIcon } from '@/components/icons';
import { UkurRuang } from '@/components/UkurRuang';
import { WaComposer } from '@/components/WaComposer';
import { faqs, products, site, steps, usaha } from '@/data/ref';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faBuilding, faHouseChimney, faMugHot } from '@fortawesome/free-solid-svg-icons';

const usahaIcon = { home: faHouseChimney, cafe: faMugHot, hotel: faBed, desain: faBuilding } as const;
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Untuk siapa: rumah, cafe/resto, hotel, desain sendiri (dari caption "Bikin Ruangan & Tempat Usaha Impian")
function Usaha() {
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

// Testimoni asli: Story pelanggan yang disimpan REF di sorotan "Kitchen set, KP". Nama akunnya sengaja tidak ditampilkan.
function Testimoni() {
  return (
    <section aria-label="Kata pelanggan" className="border-y border-line bg-surface">
      <div className="wrap grid items-center gap-8 py-14 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-12 sm:py-20 lg:gap-20">
        <div className="reveal relative aspect-square overflow-hidden rounded-lg bg-surface-2">
          <Image src="/foto/testimoni.webp" alt="Foto kitchen set hijau dari Story pelanggan, dengan tulisan terima kasih" fill sizes="(min-width: 640px) 38vw, 92vw" className="object-cover" />
        </div>
        <figure className="reveal">
          <blockquote className="font-display text-[clamp(1.8rem,1rem+3.4vw,4rem)] leading-[1.08] text-balance">“Terimakasih dan selalu puas sm hasilnya”</blockquote>
          <figcaption className="mt-5 text-lg text-muted">Pelanggan kitchen set, lewat Story Instagram</figcaption>
        </figure>
      </div>
    </section>
  );
}

// Kutipan dari caption Instagram @ref.interiorjogja sendiri (bukan testimoni karangan), di atas video workshop
function Kutipan() {
  return (
    <section aria-label="Kutipan" className="miring relative isolate z-10 overflow-hidden bg-[#2a1d14] text-[#f3ebe0]">
      <LazyVideo src="/workshop/kutipan.mp4" poster="/workshop/kutipan.webp" className="absolute inset-0 -z-10 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#1a120c]/70" />
      <figure className="wrap reveal py-28 sm:py-40 2xl:py-48">
        <blockquote className="max-w-[20ch] font-display text-[clamp(1.9rem,1rem+4.2vw,5.2rem)] leading-[1.02] text-balance">
          “Jangan hanya good material, tapi juga harus good finishing, karena itu yang kita lihat setiap hari.”
        </blockquote>
        <figcaption className="mt-7 text-lg font-bold text-gold">REF Furniture, Kulon Progo</figcaption>
      </figure>
    </section>
  );
}

// Foto tiap langkah diambil dari aset nyata
const stepImages = ['/foto/dapur-japandi-cangkrep-3-kecil.webp', '/foto/dapur-segaris-sedayu-1-kecil.webp', '/foto/kamar-utama-palagan-5-kecil.webp', '/workshop/09.webp', '/foto/kamar-utama-palagan-2-kecil.webp'];

const prosesTopics = [
  { id: 'referensi', label: 'Kirim referensi', ask: 'Saya punya foto referensi yang ingin dibuatkan.' },
  { id: 'survei', label: 'Minta survei', ask: 'Saya ingin minta survei ke lokasi.' },
  { id: 'desain', label: 'Desain 3D', ask: 'Saya ingin konsultasi dan dibuatkan desain 3D.' },
  { id: 'harga', label: 'Perkiraan harga', ask: 'Saya ingin minta perkiraan harga.' },
];

function Proses() {
  return (
    <section id="proses" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow">Cara pesan</p>
          <h2 className="h-section mt-4">Lima langkah, mulai dari WhatsApp</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">Tidak perlu daftar akun atau isi formulir panjang. Cukup kirim pesan, tim kami membantu sampai terpasang.</p>
      </div>
      <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
        <span aria-hidden="true" className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-line lg:block" />
        {steps.map((s, i) => {
          const img = stepImages[i];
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
                  <h3 className="font-display text-[1.4rem] leading-tight lg:text-[1.1rem] xl:text-[1.4rem]">{s.title}</h3>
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
            Pilih kebutuhan Anda, isi lokasi dan catatan seperlunya. Pratinjau di samping menunjukkan persis pesan yang akan masuk ke WhatsApp kami.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem]">
          <div className="-mt-4">
            <WaComposer intro="saya ingin mulai pesan." topics={prosesTopics} />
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

const kontak = [
  { label: 'WhatsApp', isi: siteConfig.waDisplay, href: buildWhatsAppLink(generalMessage), Icon: WhatsAppIcon },
  { label: 'Instagram', isi: site.igHandle, href: site.instagram, Icon: InstagramIcon },
  { label: 'Workshop', isi: 'Barat bandara YIA, Kulon Progo', href: site.maps, Icon: PinIcon },
];

function Kontak() {
  return (
    <section id="kontak" className="border-t border-line bg-surface">
      <div className="wrap grid grid-cols-1 gap-14 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16 2xl:gap-24">
        <div className="reveal min-w-0">
          <h2 className="h-section">Punya ruang kosong? Kirim ukurannya.</h2>
          <p className="mt-4 mb-9 max-w-xl text-lg leading-relaxed text-muted">Perkiraan kasar sudah cukup. Kami balas lewat WhatsApp, lalu datang untuk mengukur ulang.</p>
          <UkurRuang />
        </div>
        <div className="reveal flex min-w-0 flex-col">
          <iframe
            src={siteConfig.mapsEmbed}
            title="Peta sekitar bandara YIA, Kulon Progo"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-72 w-full flex-1 rounded-lg border border-line bg-surface-2"
          />
          <p className="mt-3 text-muted">Titik peta adalah bandara YIA. Workshop kami di sebelah baratnya, minta lokasi persisnya lewat WhatsApp.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {kontak.map(({ label, isi, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group relative flex min-h-16 items-center gap-4 py-3 transition-colors hover:text-accent-text">
                  <Icon className="size-6 shrink-0 text-accent-text" />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-muted">{label}</span>
                    <span className="block text-lg font-bold [overflow-wrap:anywhere]">{isi}</span>
                    <span className="sr-only"> (tab baru)</span>
                  </span>
                  <ArrowIcon className="size-5 shrink-0 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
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
          address: { '@type': 'PostalAddress', addressLocality: 'Kulon Progo', addressRegion: 'DI Yogyakarta', addressCountry: 'ID' },
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection />
      <Testimoni />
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
