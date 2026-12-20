import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp,
  faBed,
  faBorderAll,
  faCircleInfo,
  faCircleQuestion,
  faCubes,
  faHouse,
  faIndustry,
  faKitchenSet,
  faLeftRight,
  faListOl,
  faPaperPlane,
  faScrewdriverWrench,
  faTv,
  faVideo,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { hasWa } from '@/lib/whatsapp';
import { categories, navLinks, products, site } from '@/data/mjl';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const TikTokIcon = ({ className }: { className?: string }) => (
  <FontAwesomeIcon icon={faVideo} className={className} />
);

// Ikon di kiri setiap tautan footer
const navIcon: Record<string, IconDefinition> = {
  '#beranda': faHouse,
  '#tentang': faCircleInfo,
  '#proyek': faBorderAll,
  '#layanan': faScrewdriverWrench,
  '#proses': faIndustry,
  '#hasil': faLeftRight,
  '#alur': faListOl,
  '#faq': faCircleQuestion,
  '#kontak': faPaperPlane,
};
const catIcon: Record<string, IconDefinition> = {
  dapur: faKitchenSet,
  kamar: faBed,
  ruang: faTv,
  desain: faCubes,
};
const ico = 'size-4 shrink-0 text-[#f5b041]';

const head = 'font-display text-[1.35rem] font-medium text-[#f1f2f4]';
const link =
  'inline-flex min-h-10 min-w-11 items-center gap-3 text-[0.95rem] text-[#f1f2f4]/75 transition-colors hover:text-[#f5b041]';

export function Footer() {
  const cats = categories.filter(
    (c) => c.id !== 'semua' && products.some((p) => p.category === c.id),
  );
  const contacts = [
    ...(hasWa
      ? [
          {
            href: buildWhatsAppLink(generalMessage),
            label: siteConfig.waDisplay!,
            Icon: WhatsAppIcon,
            ext: true,
          },
        ]
      : []),
    { href: site.instagram, label: site.igHandle, Icon: InstagramIcon, ext: true },
    { href: site.tiktok, label: 'TikTok @kitchen_set_majalengka', Icon: TikTokIcon, ext: true },
    { href: site.maps, label: site.city, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f1f2f4]/10 bg-ink text-[#f1f2f4]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo light full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f1f2f4]/75">
            Kitchen set PVC dan aluminium, lemari pakaian, kamar set, dan backdrop TV custom.
            Melayani {site.area}.
          </p>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-5">
            {[
              { href: '#beranda', label: 'Beranda' },
              ...navLinks,
              { href: '#faq', label: 'FAQ' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  <FontAwesomeIcon icon={navIcon[l.href] ?? faHouse} className={ico} />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Kategori">
          <p className={head}>Proyek</p>
          <ul className="mt-5">
            {cats.map((c) => (
              <li key={c.id}>
                <a href="#proyek" className={link}>
                  <FontAwesomeIcon icon={catIcon[c.id] ?? faHouse} className={ico} />
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>Hubungi Kami</p>
          <ul className="mt-5 space-y-1">
            {contacts.map(({ href, label, Icon, ext }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f1f2f4]/80 transition-colors hover:text-[#f5b041]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#f5b041]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f1f2f4]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f1f2f4]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kitchen Set Majalengka</p>
          <a
            href="#beranda"
            className="inline-flex sm:mr-20 min-h-10 items-center gap-2 hover:text-[#f1f2f4]"
          >
            <FontAwesomeIcon icon={faArrowUp} className="size-3.5" />
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
