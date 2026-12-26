'use client';

// Header menyatu dengan halaman di atas, lalu berlatar penuh saat digulir
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [gulir, setGulir] = useState(false);
  // Di atas foto pembuka Beranda tulisannya selalu terang
  const diFoto = usePathname() === '/' && !gulir;
  useEffect(() => {
    const f = () => setGulir(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header
      data-gulir={gulir}
      className={`${diFoto ? 'theme-dark' : ''} sticky top-0 z-30 transition-[background-color,box-shadow] duration-300 data-[gulir=true]:bg-background data-[gulir=true]:shadow-[0_1px_0_var(--line)]`}
    >
      {children}
    </header>
  );
}
