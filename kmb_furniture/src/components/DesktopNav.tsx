'use client';

import Link from 'next/link';
import { navLinks } from './nav-links';
import { useActiveNav } from './use-active-nav';

export function DesktopNav() {
  const active = useActiveNav();
  return (
    <nav aria-label="Menu utama" className="hidden lg:block">
      <ul className="flex items-center gap-8 whitespace-nowrap">
        {navLinks.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={l.href === active ? 'page' : undefined}
              className="inline-flex min-h-11 items-center border-b-3 border-transparent pt-[3px] font-semibold text-foreground/75 transition hover:text-foreground aria-[current=page]:border-emas aria-[current=page]:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
