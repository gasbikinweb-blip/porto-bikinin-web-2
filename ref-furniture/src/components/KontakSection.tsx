import { UkurRuang } from './UkurRuang';
import { ArrowIcon, InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { site } from '@/data/ref';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const kontak = [
  { label: 'WhatsApp', isi: siteConfig.waDisplay, href: buildWhatsAppLink(generalMessage), Icon: WhatsAppIcon },
  { label: 'Instagram', isi: site.igHandle, href: site.instagram, Icon: InstagramIcon },
  { label: 'Workshop', isi: 'Jl. Pletuk, Dadirejo, Bagelen, Purworejo', href: site.maps, Icon: PinIcon },
];

export function KontakSection() {
  return (
    <section id="kontak" className="mt-5 border-y border-line bg-surface">
      <div className="wrap grid grid-cols-1 gap-14 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16 2xl:gap-24">
        <div className="reveal min-w-0">
          <h1 className="h-section">Punya ruang kosong? Kirim ukurannya.</h1>
          <p className="mt-4 mb-9 max-w-xl text-lg leading-relaxed text-muted">Perkiraan kasar sudah cukup. Kami balas lewat WhatsApp, lalu datang untuk mengukur ulang.</p>
          <UkurRuang />
        </div>
        <div className="reveal flex min-w-0 flex-col">
          <iframe
            src={siteConfig.mapsEmbed}
            title="Peta lokasi REF Furniture di Bagelen, Purworejo"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="min-h-72 w-full flex-1 rounded-lg border border-line bg-surface-2"
          />
          <p className="mt-3 text-muted">Workshop kami di Jl. Pletuk, Dusun I, Dadirejo, Kec. Bagelen, Purworejo, sebelah barat bandara YIA.</p>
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
