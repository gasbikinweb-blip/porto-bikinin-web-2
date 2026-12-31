// Isi halaman "Cara pesan & kontak": lima tahap, FAQ, kontak, dan peta.
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPlus } from '@fortawesome/free-solid-svg-icons';
import { WaComposer } from './WaComposer';
import { ContactIcon, InstagramIcon, ThreadsIcon } from './icons';
import { faqs, site, steps } from '@/data/katalog';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

const alurTopics = [
  { id: 'rumah', label: 'Untuk rumah', ask: 'Saya ingin memesan furniture untuk rumah.' },
  { id: 'usaha', label: 'Kafe / vila / kost', ask: 'Saya ingin memesan untuk tempat usaha.' },
  { id: 'custom', label: 'Model sendiri', ask: 'Saya punya contoh model dan ingin dibuatkan.' },
  { id: 'ongkir', label: 'Tanya ongkir', ask: 'Saya ingin bertanya ongkir ke kota saya.' },
];

const fieldsRuang = ['Kota tujuan (opsional)', 'Model / ukuran (opsional)'] as const;
const keysRuang = ['Kota tujuan', 'Kebutuhan'] as const;

export function AlurSection() {
  return (
    <section id="alur" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <h1 className="h-section">Dari chat pertama sampai barang tiba</h1>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">
          Cukup mulai dari foto model yang Anda suka, beserta ukurannya.
        </p>
      </div>
      <ol className="relative mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-4">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="reveal flex min-w-0 gap-4 rounded-lg bg-surface p-5 ring-1 ring-line max-[279px]:flex-col sm:max-lg:last:col-span-2 lg:flex-col"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent font-display text-xl text-accent-ink">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[clamp(1.2rem,0.95rem+1.1vw,1.6rem)] leading-tight [overflow-wrap:anywhere] lg:text-[clamp(1.15rem,0.4rem+1.1vw,1.6rem)]">
                {s.title}
              </h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-lg bg-ink text-[#f6f2ef] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="font-display text-[clamp(1.7rem,1.3rem+1.2vw,2.6rem)] leading-tight [overflow-wrap:anywhere]">
            Ceritakan kebutuhan Anda, lihat dulu pesannya, baru kirim.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f6f2ef]/70">
            Pilih kebutuhan Anda, isi kota dan catatan seperlunya. Pratinjaunya menunjukkan persis
            pesan yang akan Anda kirim lewat {kontak.name}.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-lg">
          <div className="-mt-4">
            <WaComposer
              intro="saya ingin bertanya."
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

export function FaqSection() {
  return (
    <section
      id="faq"
      className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <div className="reveal">
        <h2 className="h-section">Pertanyaan yang sering masuk</h2>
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
  { id: 'makan', label: 'Meja & kursi', ask: 'Saya ingin memesan meja atau kursi.' },
  { id: 'simpan', label: 'Kabinet & meja TV', ask: 'Saya ingin memesan kabinet atau meja TV.' },
  { id: 'kamar', label: 'Dipan & sofa', ask: 'Saya ingin memesan dipan atau sofa.' },
  { id: 'ongkir', label: 'Tanya ongkir', ask: 'Saya ingin bertanya ongkir ke kota saya.' },
];

/** peta={false}: versi Beranda, tanpa peta */
export function KontakSection({ peta = true }: { peta?: boolean }) {
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-ink text-[#f6f2ef] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="reveal relative flex min-w-0 flex-col p-5 sm:p-10 xl:p-14">
          <h2 className="font-display text-[clamp(1.9rem,1.2rem+3.8vw,4.8rem)] [overflow-wrap:anywhere] leading-[1] text-balance">
            Mau dibuatkan apa?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[#f6f2ef]/75">
            Kirim foto model atau ukurannya, dan sebutkan kota Anda. Kami bantu dari sana.
          </p>
          <dl className="mt-auto grid gap-6 pt-10 min-[1400px]:grid-cols-2">
            {hasWa && (
              <div className="min-[1400px]:col-span-2">
                <dt className="text-sm text-[#f6f2ef]/65">WhatsApp</dt>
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
            <div className="min-w-0">
              <dt className="text-sm text-[#f6f2ef]/65">Instagram</dt>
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
            <div className="min-w-0">
              <dt className="text-sm text-[#f6f2ef]/65">Threads</dt>
              <dd className="mt-1">
                <a
                  href={site.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 break-all font-semibold underline underline-offset-4 hover:text-gold"
                >
                  <ThreadsIcon className="size-5 shrink-0" />
                  {site.igHandle}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </dd>
            </div>
            <div className="min-[1400px]:col-span-2">
              <dt className="text-sm text-[#f6f2ef]/65">Lokasi</dt>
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
                <span className="block text-[#f6f2ef]/75">Tanyakan ongkir ke kota Anda</span>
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
      {peta && (
        <figure className="reveal mt-6">
          <iframe
            src={site.mapsEmbed}
            title="Peta Jepara, Jawa Tengah"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-80 w-full rounded-xl border border-line bg-surface-2 sm:h-96"
          />
          <figcaption className="mt-3 text-muted">
            {site.city}. Minta alamat lengkap workshop lewat {kontak.name} sebelum berkunjung.
          </figcaption>
        </figure>
      )}
    </section>
  );
}
