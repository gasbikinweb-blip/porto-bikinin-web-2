import { ArrowIcon, InstagramIcon, PinIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { categories, navLinks, products, site } from '@/data/ref';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const head = 'font-display text-[1.35rem] font-medium text-[#f3ebe0]';
const link = 'inline-flex min-h-10 min-w-11 items-center text-[0.95rem] text-[#f3ebe0]/75 transition-colors hover:text-[#c9a36a]';

export function Footer() {
  const cats = categories.filter((c) => c.id !== 'semua' && products.some((p) => p.category === c.id));
  const contacts = [
    { href: buildWhatsAppLink(generalMessage), label: siteConfig.waDisplay, Icon: WhatsAppIcon, ext: true },
    { href: site.instagram, label: site.igHandle, Icon: InstagramIcon, ext: true },
    { href: site.threads, label: 'Threads', Icon: ThreadsIcon, ext: true },
    { href: site.maps, label: site.city, Icon: PinIcon, ext: true },
  ];

  return (
    <footer className="border-t border-[#f3ebe0]/10 bg-ink text-[#f3ebe0]">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:pt-20">
        <div>
          <Logo className="w-44 sm:w-52" full />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#f3ebe0]/75">
            Kitchen set, lemari, kamar, dan interior tempat usaha yang dibuat sesuai ukuran ruang. Melayani Jogja, Purworejo, dan sekitarnya.
          </p>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-5">
            <li>
              <a href="#beranda" className={link}>
                Beranda
              </a>
            </li>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className={link}>
                FAQ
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
                  className="group flex min-h-9 items-start gap-3 py-1.5 text-[0.95rem] leading-snug text-[#f3ebe0]/80 transition-colors hover:text-[#c9a36a]"
                >
                  <Icon className="mt-0.5 size-[18px] shrink-0 text-[#c9a36a]" />
                  <span className="min-w-0 break-words">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f3ebe0]/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-[#f3ebe0]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} REF Furniture. Semua pemesanan dilayani melalui WhatsApp.</p>
          <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 hover:text-[#f3ebe0]">
            Kembali ke atas <ArrowIcon className="size-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
