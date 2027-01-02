import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp,
  faBed,
  faBorderAll,
  faCircleQuestion,
  faCouch,
  faCube,
  faHelmetSafety,
  faHouse,
  faKitchenSet,
  faListOl,
  faPaperPlane,
  faStore,
  faTree,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { hasWa } from '@/lib/whatsapp';
import { categories, proyek, site } from '@/data/katalog';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Ikon di kiri setiap tautan footer
const menu: { href: string; label: string; icon: IconDefinition }[] = [
  { href: '/', label: 'Rakit ruang 3D', icon: faCube },
  { href: '/proyek/', label: 'Proyek', icon: faBorderAll },
  { href: '/cara-kerja/', label: 'Cara kerja', icon: faListOl },
  { href: '/cara-kerja/#proses', label: 'Di lapangan', icon: faHelmetSafety },
  { href: '/cara-kerja/#faq', label: 'FAQ', icon: faCircleQuestion },
  { href: '/cara-kerja/#kontak', label: 'Kontak & lokasi', icon: faPaperPlane },
];
const catIcon: Record<string, IconDefinition> = {
  ruang: faCouch,
  kamar: faBed,
  dapur: faKitchenSet,
  usaha: faStore,
  rumah: faHouse,
  luar: faTree,
};
const ico = 'size-4 shrink-0 text-[#e8be70]';

const head = 'font-display text-[1.35rem] text-[#f8efe9]';
const link =
  'inline-flex min-h-10 min-w-11 items-center gap-3 text-[0.95rem] text-[#f8efe9]/75 transition-colors hover:text-[#e8be70]';

export function Footer() {
  const cats = categories.filter(
    (c) => c.id !== 'semua' && proyek.some((p) => p.category === c.id),
  );
  const contacts = [
    ...(hasWa
      ? [
          {
            href: buildWhatsAppLink(generalMessage),
            label: `WhatsApp ${siteConfig.waDisplay}`,
            Icon: WhatsAppIcon,
            ext: true,
          },
        ]
      : []),
    { href: site.instagram, label: `Instagram ${site.igHandle}`, Icon: InstagramIcon, ext: true },
    { href: site.threads, label: `Threads ${site.igHandle}`, Icon: ThreadsIcon, ext: true },
    { href: site.maps, label: site.city, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f8efe9]/10 bg-ink text-[#f8efe9]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f8efe9]/75">
            Jasa kontraktor dan interior di Tuban, Jawa Timur. Dari 0 sampai jadi, serahkan ke kami.
          </p>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-5">
            {menu.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  <FontAwesomeIcon icon={l.icon} className={ico} />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Kategori">
          <p className={head}>Jenis proyek</p>
          <ul className="mt-5">
            {cats.map((c) => (
              <li key={c.id}>
                <Link href={`/proyek/#kategori-${c.id}`} className={link}>
                  <FontAwesomeIcon icon={catIcon[c.id] ?? faHouse} className={ico} />
                  {c.label}
                </Link>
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
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f8efe9]/80 transition-colors hover:text-[#e8be70]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#e8be70]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f8efe9]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f8efe9]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sigma Living</p>
          <a
            href="#konten"
            className="inline-flex sm:mr-20 min-h-10 items-center gap-2 hover:text-[#f8efe9]"
          >
            <FontAwesomeIcon icon={faArrowUp} className="size-3.5" />
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
