'use client';

// Tombol kontak melayang (WhatsApp, atau Instagram bila nomor WA belum ada).
// Di Beranda baru muncul setelah pembuka lewat, supaya tidak menutupi tombol "Tanya harga".
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  const beranda = usePathname() === '/';
  const [lewat, setLewat] = useState(false);
  const [kontakTampak, setKontakTampak] = useState(false);
  useEffect(() => {
    const cek = () => {
      const el = document.getElementById('beranda');
      setLewat(!el || el.getBoundingClientRect().bottom < window.innerHeight * 0.5);
      // Di bagian kontak sudah ada tombol kirim sendiri
      const k = document.getElementById('kontak')?.getBoundingClientRect();
      setKontakTampak(
        !!k && k.top < window.innerHeight * 0.6 && k.bottom > window.innerHeight * 0.4,
      );
    };
    cek();
    window.addEventListener('scroll', cek, { passive: true });
    return () => window.removeEventListener('scroll', cek);
  }, []);
  if ((beranda && !lewat) || kontakTampak) return null;
  return (
    <a
      href={buildWhatsAppLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${hasWa ? 'wa-pulse bg-wa text-white' : 'bg-accent text-accent-ink'} fixed right-4 bottom-4 z-30 inline-flex h-14 min-w-14 items-center justify-center gap-2.5 rounded-full shadow-lg sm:px-5 hover:brightness-110 sm:right-6 sm:bottom-6`}
      aria-label={`${kontak.name} Sigma Living (tab baru)`}
    >
      <ContactIcon className="size-7 shrink-0" />
      <span className="font-semibold max-sm:hidden">Tanya lewat {kontak.name}</span>
    </a>
  );
}
