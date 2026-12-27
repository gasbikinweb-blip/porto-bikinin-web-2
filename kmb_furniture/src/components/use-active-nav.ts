'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navLinks } from './nav-links';

/** id bagian yang sedang dilihat; kosong di luar Beranda */
export function useActiveNav(): string | undefined {
  const beranda = usePathname() === '/';
  const [aktif, setAktif] = useState<string>('beranda');
  useEffect(() => {
    if (!beranda) return;
    let raf = 0;
    const baca = () => {
      raf = 0;
      const el = document.documentElement;
      if (scrollY > 0 && scrollY + innerHeight >= el.scrollHeight - 4) return setAktif('kontak');
      let kini = 'beranda';
      for (const { id } of navLinks) {
        const b = document.getElementById(id);
        if (b && b.getBoundingClientRect().top <= innerHeight * 0.35) kini = id;
      }
      setAktif(kini);
    };
    const f = () => {
      raf ||= requestAnimationFrame(baca);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', f);
      window.removeEventListener('resize', f);
    };
  }, [beranda]);
  return beranda ? aktif : undefined;
}
