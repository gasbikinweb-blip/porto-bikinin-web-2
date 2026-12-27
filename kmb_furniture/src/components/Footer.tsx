import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { InstagramIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { navLinks } from './nav-links';

const kontak = [
  { teks: siteConfig.waDisplay, href: buildWhatsAppLink(generalMessage), Icon: WhatsAppIcon },
  {
    teks: siteConfig.waKeduaDisplay,
    href: buildWhatsAppLink(generalMessage, siteConfig.waKedua),
    Icon: WhatsAppIcon,
  },
  { teks: siteConfig.instagramHandle, href: siteConfig.instagram, Icon: InstagramIcon },
  { teks: 'Threads', href: siteConfig.threads, Icon: ThreadsIcon },
];
const tautan =
  'inline-flex min-h-10 items-center gap-2.5 leading-snug hover:text-accent-strong hover:underline underline-offset-4';

export function Footer() {
  return (
    <footer id="kontak" className="scroll-mt-16 border-t border-line sm:scroll-mt-20">
      <div className="wrap grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,6fr)_repeat(2,minmax(0,3fr))]">
        <div className="min-w-0">
          <Logo penuh />
          <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">{siteConfig.address}</p>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${tautan} font-semibold`}
          >
            <FontAwesomeIcon icon={faLocationDot} className="size-4.5 shrink-0" />
            Lihat lokasi di Google Maps
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>
        <nav aria-label="Menu bawah">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`} className={tautan}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="min-w-0">
          {kontak.map(({ teks, href, Icon }) => (
            <li key={teks}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${tautan} break-all`}
              >
                <Icon className="size-4.5 shrink-0" />
                {teks}
                <span className="sr-only"> (tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap pr-20 pb-7 text-[0.95rem] text-muted">
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
    </footer>
  );
}
