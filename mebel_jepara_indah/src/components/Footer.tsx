import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp,
  faBed,
  faBorderAll,
  faRulerCombined,
  faCircleQuestion,
  faHouse,
  faCube,
  faIndustry,
  faCouch,
  faUtensils,
  faListOl,
  faPaperPlane,
  faTree,
  faChair,
  faMartiniGlass,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { FacebookIcon, InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { hasWa } from '@/lib/whatsapp';
import { categories, products, site } from '@/data/mebel';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Ikon di kiri setiap tautan footer
const menu: { href: string; label: string; icon: IconDefinition }[] = [
  { href: '/', label: 'Studio meja 3D', icon: faCube },
  { href: '/#ruang', label: 'Cek muat ruangan', icon: faRulerCombined },
  { href: '/koleksi/', label: 'Koleksi', icon: faBorderAll },
  { href: '/pesan/', label: 'Cara pesan', icon: faListOl },
  { href: '/pesan/#proses', label: 'Workshop', icon: faIndustry },
  { href: '/pesan/#faq', label: 'FAQ', icon: faCircleQuestion },
  { href: '/pesan/#kontak', label: 'Kontak & lokasi', icon: faPaperPlane },
];
const catIcon: Record<string, IconDefinition> = {
  suar: faTree,
  set: faUtensils,
  kursi: faChair,
  bar: faMartiniGlass,
  santai: faCouch,
  kamar: faBed,
};
const ico = 'size-4 shrink-0 text-[#ecd49a]';

const head = 'font-display text-[1.35rem] font-medium text-[#eef2f3]';
const link =
  'inline-flex min-h-10 min-w-11 items-center gap-3 text-[0.95rem] text-[#eef2f3]/75 transition-colors hover:text-[#ecd49a]';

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
    { href: site.facebook, label: 'Facebook', Icon: FacebookIcon, ext: true },
    { href: site.threads, label: 'Threads @mebel_jepara_indah', Icon: ThreadsIcon, ext: true },
    { href: site.maps, label: site.alamat, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#eef2f3]/10 bg-ink text-[#eef2f3]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#eef2f3]/75">
            Meja kayu suar, set meja makan, dan kursi dari Jepara. Model, warna, ukuran, dan bahan
            bisa disesuaikan dengan ruangan Anda.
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
          <p className={head}>Koleksi</p>
          <ul className="mt-5">
            {cats.map((c) => (
              <li key={c.id}>
                <Link href={`/koleksi/#kategori-${c.id}`} className={link}>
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
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#eef2f3]/80 transition-colors hover:text-[#ecd49a]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#ecd49a]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#eef2f3]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#eef2f3]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mebel Jepara Indah</p>
          <a
            href="#konten"
            className="inline-flex sm:mr-20 min-h-10 items-center gap-2 hover:text-[#eef2f3]"
          >
            <FontAwesomeIcon icon={faArrowUp} className="size-3.5" />
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
