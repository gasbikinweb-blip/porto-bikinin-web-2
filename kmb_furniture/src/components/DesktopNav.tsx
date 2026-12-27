'use client';

import { navLinks } from './nav-links';
import { useActiveNav } from './use-active-nav';

export function DesktopNav() {
  const active = useActiveNav();
  return (
    <nav aria-label="Menu utama" className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-8 whitespace-nowrap">
        {navLinks.map((l) => (
          <li key={l.id}>
            <a
              href={`/#${l.id}`}
              aria-current={l.id === active ? 'location' : undefined}
              className="inline-flex min-h-11 items-center border-b-3 border-transparent pt-[3px] font-semibold text-foreground/75 transition hover:text-foreground aria-[current=location]:border-emas aria-[current=location]:text-foreground"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
