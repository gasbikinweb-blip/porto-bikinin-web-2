import type { CSSProperties } from 'react';
import { FormBooking } from '@/components/FormBooking';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppIcon } from '@/components/icons';
import { faq, syarat } from '@/data/rental';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export const metadata = metaHalaman({
  title: 'Booking Sewa Kamera Kulon Progo lewat WhatsApp | Re Rent',
  description: 'Pilih kamera, tanggal, jam, dan durasi. Total harga langsung terlihat dan detailnya terkirim rapi ke WhatsApp admin Re Rent.',
  path: '/booking',
});

export default function HalamanBooking() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.t, acceptedAnswer: { '@type': 'Answer', text: f.j } })),
        }}
      />
      <div className="wrap pt-12 pb-16 sm:pt-16 sm:pb-24">
        <h1 className="h-section text-[clamp(1.75rem,1rem+2.7vw,3.3rem)]">Booking kamera</h1>
        <p className="mt-4 mb-10 max-w-2xl text-lg leading-relaxed text-muted">Isi form ini, lalu detailnya terkirim ke WhatsApp admin. Admin yang mengecek jadwal dan mengonfirmasi.</p>
        <FormBooking />
      </div>

      <section id="syarat" className="bg-surface">
        <div className="wrap grid gap-12 py-16 sm:py-24 lebar:grid-cols-2 lebar:gap-16">
          <div>
            <h2 className="h-section">Syarat sewa</h2>
            <ol className="adegan mt-7 grid gap-6">
              {syarat.map((s, n) => (
                <li key={s} style={{ '--i': n * 2 } as CSSProperties} className="a-naik flex gap-4 text-lg leading-relaxed">
                  <span aria-hidden="true" className="spidol w-7 shrink-0 !text-[2.4rem] text-accent-text">{n + 1}</span>{s}
                </li>
              ))}
            </ol>
          </div>
          <div id="lokasi" className="reveal flex flex-col">
            <h2 className="h-section">Tempat ambil kamera</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{siteConfig.alamat}.</p>
            <iframe src={siteConfig.mapsEmbed} title="Peta lokasi Nobon Cell Rental Kamera" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="mt-5 min-h-80 w-full flex-1 rounded-xl border border-line bg-surface-2" />
            <a href={siteConfig.rute} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis mt-4 self-start">Buka rute di Maps<span className="sr-only"> (tab baru)</span></a>
          </div>
        </div>
      </section>

      <section id="faq" className="wrap grid gap-x-16 gap-y-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div>
          <h2 className="h-section">Yang sering ditanyakan</h2>
          <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis mt-6"><WhatsAppIcon className="size-5" />Tanya admin<span className="sr-only"> di WhatsApp (tab baru)</span></a>
        </div>
        <div className="reveal divide-y divide-line border-y border-line">
          {faq.map((f) => (
            <details key={f.t}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-3 text-lg font-bold">
                {f.t}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="faq-plus size-6 shrink-0 text-accent-text transition-transform" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{f.j}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
