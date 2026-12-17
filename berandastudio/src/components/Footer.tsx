import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp,
  faBorderAll,
  faCircleInfo,
  faCircleQuestion,
  faCompassDrafting,
  faEnvelope,
  faHouse,
  faHouseChimney,
  faListOl,
  faPaperPlane,
  faPersonDigging,
  faStar,
  faStore,
  faCouch,
  faMinimize,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { hasWa } from '@/lib/whatsapp';
import { categories, navLinks, products, site } from '@/data/beranda';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const MailIcon = ({ className }: { className?: string }) => (
  <FontAwesomeIcon icon={faEnvelope} className={className} />
);

// Ikon di kiri setiap tautan footer
const navIcon: Record<string, IconDefinition> = {
  '#beranda': faHouse,
  '#tentang': faCircleInfo,
  '#proyek': faBorderAll,
  '#layanan': faCompassDrafting,
  '#proses': faPersonDigging,
  '#sorotan': faStar,
  '#alur': faListOl,
  '#faq': faCircleQuestion,
  '#kontak': faPaperPlane,
};
const catIcon: Record<string, IconDefinition> = {
  rumah: faHouseChimney,
  compact: faMinimize,
  interior: faCouch,
  usaha: faStore,
};
const ico = 'size-4 shrink-0 text-[#e08a5e]';

const head = 'font-display text-[1.35rem] font-medium text-[#f1ede6]';
const link =
  'inline-flex min-h-10 min-w-11 items-center gap-3 text-[0.95rem] text-[#f1ede6]/75 transition-colors hover:text-[#e08a5e]';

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
    { href: `mailto:${siteConfig.email}`, label: siteConfig.email, Icon: MailIcon, ext: false },
    { href: site.maps, label: site.city, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f1ede6]/10 bg-ink text-[#f1ede6]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo className="h-11 min-[360px]:h-14" light full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f1ede6]/75">
            Beranda Studio: arsitek, desain interior, dan build dari Tasikmalaya. Merancang rumah
            dan tempat usaha yang selaras dengan karakter penghuninya. Design follows your
            character.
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
                  <FontAwesomeIcon icon={catIcon[c.id] ?? faHouseChimney} className={ico} />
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
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f1ede6]/80 transition-colors hover:text-[#e08a5e]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#e08a5e]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f1ede6]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f1ede6]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Beranda Studio. Arsitek · Interior · Build.</p>
          <a
            href="#beranda"
            className="inline-flex min-h-10 items-center gap-2 hover:text-[#f1ede6]"
          >
            <FontAwesomeIcon icon={faArrowUp} className="size-3.5" />
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
