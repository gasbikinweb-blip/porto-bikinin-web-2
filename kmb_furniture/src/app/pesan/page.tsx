import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, WhatsAppIcon } from '@/components/icons';
import { SectionHeading } from '@/components/SectionHeading';
import { SurveyComposer } from '@/components/SurveyComposer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export const metadata = metaHalaman(
  'Cara Pesan & Kontak',
  'Cara pesan sofa dan furniture di KMB Furniture Banyuwangi: kirim foto atau ukuran lewat WhatsApp, sepakati detailnya, lalu dikerjakan dan diantar.',
  '/pesan/',
);

const langkah = [
  {
    judul: 'Ceritakan kebutuhannya',
    isi: 'Kirim foto contoh, ukuran ruangan, atau hasil rancangan dari halaman Beranda.',
  },
  {
    judul: 'Sepakati detailnya',
    isi: 'Ukuran, kain, warna, harga, lama pengerjaan, dan ongkos kirim dibahas di chat sebelum mulai.',
  },
  {
    judul: 'Dikerjakan lalu diantar',
    isi: 'Gratis antar di Banyuwangi kota. Barang yang ready di toko bisa langsung dibawa.',
  },
];

const tanya = [
  {
    q: 'Bisa pesan dengan ukuran sendiri?',
    a: 'Bisa. Sofa, kursi kafe, lemari, dipan, nakas, sampai interior ruangan bisa dibuat sesuai ukuran dan foto yang Anda kirim.',
  },
  {
    q: 'Ada barang yang siap beli?',
    a: 'Ada beberapa yang ready di toko. Stoknya berubah-ubah, jadi tanyakan dulu lewat WhatsApp atau lihat Instagram kami.',
  },
  {
    q: 'Sofa lama saya bisa diservis?',
    a: 'Bisa. Kain dan busanya bisa diganti, rangkanya bisa dibenahi. Kirim foto sofanya supaya kami bisa memperkirakan pengerjaannya.',
  },
  {
    q: 'Berapa ongkos kirimnya?',
    a: 'Gratis untuk Banyuwangi kota. Di luar kota, ongkosnya disepakati dulu sebelum barang berangkat.',
  },
  {
    q: 'Dipan tersedia ukuran berapa saja?',
    a: 'Lebar 90, 120, 160, dan 180 cm. Kirim ukuran kasur Anda kalau berbeda.',
  },
  {
    q: 'Bisa bayar pakai QRIS?',
    a: 'Bisa. Kode QRIS diberikan oleh toko saat pembayaran.',
  },
];

const tautan =
  'inline-flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border border-line px-5 font-semibold break-all transition hover:border-foreground max-[259px]:px-3';

export default function PesanPage() {
  return (
    <>
      <section
        aria-labelledby="judul-pesan"
        className="wrap pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3rem,7vw,6rem)]"
      >
        <SectionHeading
          as="h1"
          id="judul-pesan"
          title="Mulai dari foto atau ukuran"
          description="Pemesanan lewat WhatsApp, langsung dengan toko."
        />
        <ol className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3 lg:gap-12">
          {langkah.map((l, i) => (
            <li key={l.judul} className="reveal">
              <span className="grid size-11 place-items-center rounded-full bg-emas font-serif text-xl font-bold text-[#14301f]">
                {i + 1}
              </span>
              <h2 className="mt-4 font-serif text-[1.35rem] leading-snug font-semibold [overflow-wrap:anywhere]">
                {l.judul}
              </h2>
              <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="susun"
        aria-labelledby="judul-susun"
        className="scroll-mt-20 bg-surface py-[clamp(3rem,7vw,6rem)]"
      >
        <div className="wrap">
          <SectionHeading
            id="judul-susun"
            title="Susun pesan Anda"
            description="Isi yang Anda tahu saja. Pesannya tersusun otomatis dan baru terkirim setelah Anda menekan kirim di WhatsApp."
          />
          <SurveyComposer />
        </div>
      </section>

      <section
        aria-labelledby="judul-tanya"
        className="wrap grid gap-8 py-[clamp(3rem,7vw,6rem)] [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14"
      >
        <SectionHeading id="judul-tanya" title="Yang sering ditanyakan" />
        <div className="border-t border-line">
          {tanya.map((t, i) => (
            <details key={t.q} open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.1rem] leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {t.q}
                <FontAwesomeIcon
                  icon={faPlus}
                  className="size-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[66ch] pb-5 leading-relaxed text-muted">{t.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="kontak"
        aria-labelledby="judul-kontak"
        className="scroll-mt-20 bg-surface py-[clamp(3rem,7vw,6rem)]"
      >
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              id="judul-kontak"
              title="Mampir ke toko"
              description={siteConfig.address}
            />
            <div className="mt-6 flex flex-wrap gap-2.5">
              <WhatsAppButton>{siteConfig.waDisplay}</WhatsAppButton>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={tautan}
              >
                <InstagramIcon className="size-4.5 shrink-0" />
                {siteConfig.instagramHandle}
                <span className="sr-only"> (tab baru)</span>
              </a>
              <a
                href={buildWhatsAppLink(generalMessage, siteConfig.waKedua)}
                target="_blank"
                rel="noopener noreferrer"
                className={tautan}
              >
                <WhatsAppIcon className="size-4.5 shrink-0" />
                {siteConfig.waKeduaDisplay}
                <span className="sr-only"> (tab baru)</span>
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <iframe
              src={siteConfig.mapsEmbed}
              title="Peta lokasi KMB Furniture di Karangrejo, Banyuwangi"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block h-[clamp(18rem,45vw,30rem)] w-full rounded-xl border border-line bg-surface-2"
            />
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Buka di Google Maps
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
