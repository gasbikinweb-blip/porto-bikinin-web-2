import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUp, faBagShopping, faBed, faBoxArchive, faChair, faChevronRight, faCouch, faEnvelope, faHouse, faStore, faTree, faUtensils,
} from '@fortawesome/free-solid-svg-icons';
import { InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { categories, navLinks, products, site } from '@/data/banyu';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const head = 'font-display text-[1.35rem] font-medium text-[#f3ebe0]';
const link = 'group inline-flex min-h-10 min-w-11 items-center gap-2.5 text-[0.95rem] text-[#f3ebe0]/75 transition-colors hover:text-[#c9a36a]';
const catIcon = { makan: faUtensils, kursi: faChair, tamu: faCouch, tidur: faBed, simpan: faBoxArchive, lainnya: faTree } as const;
const chev = <FontAwesomeIcon icon={faChevronRight} className="size-2.5 text-[#c9a36a]/70 transition group-hover:translate-x-0.5" />;

export function Footer() {
  const cats = categories.filter((c) => c.id !== 'semua' && products.some((p) => p.category === c.id));
  const contacts = [
    { href: buildWhatsAppLink(generalMessage), label: siteConfig.waDisplay, Icon: WhatsAppIcon, ext: true },
    { href: site.instagram, label: site.igHandle, Icon: InstagramIcon, ext: true },
    { href: `mailto:${site.email}`, label: site.email, Icon: ({ className }: { className?: string }) => <FontAwesomeIcon icon={faEnvelope} className={className} />, ext: false },
    { href: site.maps, label: site.address, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f3ebe0]/10 bg-ink text-[#f3ebe0]">
      <div className="wrap grid grid-cols-1 gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo className="w-44 sm:w-52" light full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f3ebe0]/75">
            Banyujati Furniture: furniture kayu jati langsung dari pengrajin Jepara untuk rumah, villa, hotel, dan cafe. Bebas custom desain, ukuran,
            dan warna, konsultasi gratis via WhatsApp.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Media sosial & toko online">
            {[
              { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', icon: <WhatsAppIcon className="size-[18px]" /> },
              { href: site.instagram, label: 'Instagram', icon: <InstagramIcon className="size-[18px]" /> },
              { href: site.shopee, label: 'Shopee', icon: <FontAwesomeIcon icon={faBagShopping} className="size-4" /> },
              { href: site.tokopedia, label: 'Tokopedia', icon: <FontAwesomeIcon icon={faStore} className="size-4" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (tab baru)`}
                  title={s.label}
                  className="grid size-11 place-items-center rounded-full bg-[#f3ebe0]/[0.07] text-[#f3ebe0] ring-1 ring-[#f3ebe0]/15 transition hover:-translate-y-0.5 hover:bg-[#c9a36a] hover:text-[#2a1d14]"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-5">
            <li>
              <a href="#beranda" className={link}>
                {chev}Beranda
              </a>
            </li>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {chev}{l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className={link}>
                {chev}FAQ
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Kategori">
          <p className={head}>Kategori</p>
          <ul className="mt-5">
            {cats.map((c) => (
              <li key={c.id}>
                <a href="#koleksi" className={link}>
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3ebe0]/[0.07] text-[#c9a36a] transition group-hover:bg-[#c9a36a] group-hover:text-[#2a1d14]">
                    <FontAwesomeIcon icon={catIcon[c.id as keyof typeof catIcon] ?? faHouse} className="size-3.5" />
                  </span>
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
                  className="group flex min-h-9 items-center gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f3ebe0]/80 transition-colors hover:text-[#c9a36a]"
                >
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f3ebe0]/[0.07] text-[#c9a36a] transition group-hover:bg-[#c9a36a] group-hover:text-[#2a1d14]">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f3ebe0]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f3ebe0]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Banyujati Furniture. Semua pemesanan dilayani melalui WhatsApp.</p>
          <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 hover:text-[#f3ebe0]">
            Kembali ke atas
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full ring-1 ring-[#f3ebe0]/20">
              <FontAwesomeIcon icon={faArrowUp} className="size-3" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
