'use client';

// Menandai .reveal (bergerak sendiri) dan .adegan (anak-anaknya yang bergerak, kelas a-* di globals.css) saat masuk layar.
// Tanpa JavaScript / dengan reduced motion, kelas "reveal-ready" tidak dipasang sehingga konten tetap terlihat.
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.1 },
    );

    document.querySelectorAll<HTMLElement>(':is(.reveal, .adegan):not(.is-visible)').forEach((el) => {
      // Yang sudah terlihat sejak awal dibiarkan diam, supaya tidak hilang lalu muncul lagi
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) el.classList.add('is-visible', 'diam');
      else observer.observe(el);
    });
    document.documentElement.classList.add('reveal-ready');

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
