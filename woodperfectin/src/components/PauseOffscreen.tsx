'use client';
// Memasang kelas "is-offscreen" saat elemen keluar layar, supaya animasi CSS berjalan terus (pita foto) ikut berhenti
// dan tidak membebani CPU/GPU ketika pengunjung sudah menggulir ke bawah.
import { useEffect, useRef, type ReactNode } from 'react';

export function PauseOffscreen({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-offscreen', !e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
