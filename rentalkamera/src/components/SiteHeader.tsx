'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from './Iris';
import { ThemeToggle } from './ThemeToggle';
import { navLinks } from '@/data/rental';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = usePathname();
  const tutup = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <Link href="/" onClick={tutup} className="flex min-h-11 items-center" aria-label="Re Rent, beranda">
          <Logo />
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Menu utama" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:mr-2">
              {navLinks.slice(0, 2).map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active === l.href ? 'page' : undefined}
                    className="flex min-h-11 items-center px-3 font-medium text-muted underline-offset-8 hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-[3px]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <span className="hidden min-[300px]:block"><ThemeToggle /></span>
          <Link href="/booking" aria-current={active === '/booking' ? 'page' : undefined} className="tombol tombol-utama hidden min-h-11 md:inline-flex">
            Booking kamera
          </Link>
          <button type="button" aria-expanded={open} aria-controls="menu-hp" onClick={() => setOpen((v) => !v)} className="grid size-11 place-items-center rounded-lg border border-line md:hidden">
            <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="menu-hp" aria-label="Menu HP" hidden={!open} className="border-t border-line md:hidden">
        <ul className="wrap py-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={tutup} aria-current={active === l.href ? 'page' : undefined} className="font-display flex min-h-13 items-center text-xl font-semibold aria-[current=page]:text-accent-text">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
