'use client';

import { usePathname } from 'next/navigation';
import { navLinks } from './nav-links';

/** Link menu yang sesuai halaman saat ini */
export function useActiveNav(): string | undefined {
  const path = `${usePathname().replace(/\/$/, '')}/`;
  return navLinks.find((l) => l.href === path)?.href;
}
