import Link from 'next/link';
import { Logo } from './Iris';
import { InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { navLinks } from '@/data/rental';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const kontak = [
  { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', isi: siteConfig.waDisplay, Icon: WhatsAppIcon },
  { href: siteConfig.instagram, label: 'Instagram', isi: siteConfig.igHandle, Icon: InstagramIcon },
  { href: siteConfig.rute, label: 'Lokasi', isi: siteConfig.alamat, Icon: PinIcon },
];
const pita = ['bg-teal', 'bg-[var(--cyan)]', 'bg-[var(--biru)]', 'bg-[var(--ungu)]', 'bg-coral', 'bg-kuning'];

export function Footer() {
  return (
    <footer className="bg-ink text-[#e9f3f4] [--badan:#d5e6ea] [--lubang-logo:var(--ink)]">
      <div aria-hidden="true" className="grid h-2 grid-cols-6">
        {pita.map((c) => <span key={c} className={c} />)}
      </div>
      <div className="wrap grid gap-10 py-14 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.4fr)] md:gap-14">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-[#e9f3f4]/80">Sewa kamera, lensa, dan tripod per 6, 12, atau 24 jam.</p>
        </div>
        <nav aria-label="Menu footer">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center text-lg underline-offset-4 hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid gap-3">
          {kontak.map(({ href, label, isi, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-start gap-4 py-1">
                <Icon className="mt-0.5 size-6 shrink-0 text-coral" />
                <span className="min-w-0 leading-snug">
                  <span className="block text-[#e9f3f4]/75">{label}</span>
                  <span className="block font-semibold underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">{isi}</span>
                  <span className="sr-only"> (tab baru)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap border-t border-white/15 py-6 text-[#e9f3f4]/75">© {new Date().getFullYear()} Re Rent Rental Kamera Kulon Progo</p>
    </footer>
  );
}
