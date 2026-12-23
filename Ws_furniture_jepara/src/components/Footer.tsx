import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp,
  faBed,
  faBorderAll,
  faCircleInfo,
  faCircleQuestion,
  faTableCellsLarge,
  faHouse,
  faIndustry,
  faCouch,
  faUtensils,
  faListOl,
  faPaperPlane,
  faTv,
  faBagShopping,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { FacebookIcon, InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { hasWa } from '@/lib/whatsapp';
import { categories, products, site } from '@/data/ws';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const ShopeeIcon = ({ className }: { className?: string }) => (
  <FontAwesomeIcon icon={faBagShopping} className={className} />
);

// Ikon di kiri setiap tautan footer
const menu: { href: string; label: string; icon: IconDefinition }[] = [
  { href: '/', label: 'Beranda', icon: faHouse },
  { href: '/#tentang', label: 'Tentang kami', icon: faCircleInfo },
  { href: '/koleksi/', label: 'Koleksi', icon: faBorderAll },
  { href: '/pesan/', label: 'Cara pesan', icon: faListOl },
  { href: '/pesan/#proses', label: 'Workshop', icon: faIndustry },
  { href: '/pesan/#faq', label: 'FAQ', icon: faCircleQuestion },
  { href: '/pesan/#kontak', label: 'Kontak & lokasi', icon: faPaperPlane },
];
const catIcon: Record<string, IconDefinition> = {
  makan: faUtensils,
  kamar: faBed,
  ruang: faTv,
  santai: faCouch,
  hpl: faTableCellsLarge,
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
    { href: site.shopee, label: 'Shopee wsfurniturejepara', Icon: ShopeeIcon, ext: true },
    { href: site.facebook, label: 'Facebook', Icon: FacebookIcon, ext: true },
    { href: site.threads, label: 'Threads @wsfurniture_jepara', Icon: ThreadsIcon, ext: true },
    { href: site.maps, label: site.city, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f1f2f4]/10 bg-ink text-[#f1f2f4]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo light full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f1f2f4]/75">
            Furniture kayu jati custom dan interior HPL. Menerima pesanan satuan maupun proyek,
            dikirim dari Jepara.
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
          <p>© {new Date().getFullYear()} WS Furniture Jepara</p>
          <a
            href="#konten"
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
