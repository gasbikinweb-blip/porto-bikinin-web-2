'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { buildWhatsAppLink, pesanUmum } from '@/lib/whatsapp';
import { IkonWa } from './icons';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const menu = [
  { href: '/', label: 'Beranda' },
  { href: '/proyek', label: 'Proyek' },
  { href: '/kontak', label: 'Tentang & Kontak' },
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-nat bg-panel">
      <div className="wadah max-w-none! flex flex-wrap items-center gap-x-3 sm:h-18 sm:flex-nowrap">
        <Link href="/" className="mr-auto py-2" aria-label="REF Furniture, ke beranda">
          <Logo className="h-9 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Menu utama" className="order-last w-full border-t border-garis sm:order-none sm:w-auto sm:border-0">
          <ul className="flex flex-wrap gap-x-5 text-[0.95rem] font-medium sm:gap-x-7">
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} aria-current={path === m.href ? 'page' : undefined} className="tautan-menu">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <a href={buildWhatsAppLink(pesanUmum)} target="_blank" rel="noopener noreferrer" className="tombol tombol-emas hidden! lg:inline-flex!">
          <IkonWa /> Chat WhatsApp
        </a>
      </div>
    </header>
  );
}
