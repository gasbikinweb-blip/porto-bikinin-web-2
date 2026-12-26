import Link from 'next/link';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { DesktopNav } from './DesktopNav';
import { HeaderShell } from './HeaderShell';
import { WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <HeaderShell>
      <div className="wrap relative flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link
          href="/"
          aria-label="KMB Furniture, since 2023, ke beranda"
          className="flex min-h-11 min-w-0 items-center"
        >
          <Logo />
        </Link>
        <DesktopNav />
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-accent px-4 font-semibold text-background transition hover:bg-accent-strong sm:inline-flex"
          >
            <WhatsAppIcon className="size-4.5" />
            WhatsApp
            <span className="sr-only"> (tab baru)</span>
          </a>
          {/* Layar jam tangan: tidak cukup tempat untuk dua tombol */}
          <span className="max-[219px]:hidden">
            <ThemeToggle />
          </span>
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  );
}
