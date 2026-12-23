'use client';

// Tombol kontak melayang (WhatsApp, atau Instagram bila nomor WA belum ada).
// Di Beranda baru muncul setelah pembuka lewat, supaya tidak menutupi tombol "Tanya harga ukuran ini".
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  const beranda = usePathname() === '/';
  const [lewat, setLewat] = useState(false);
  useEffect(() => {
    const cek = () => {
      const el = document.getElementById('beranda');
      setLewat(!el || el.getBoundingClientRect().bottom < window.innerHeight * 0.5);
    };
    cek();
    window.addEventListener('scroll', cek, { passive: true });
    return () => window.removeEventListener('scroll', cek);
  }, []);
  if (beranda && !lewat) return null;
  return (
    <a
      href={buildWhatsAppLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${hasWa ? 'wa-pulse bg-wa text-white' : 'bg-accent text-accent-ink'} fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full shadow-lg hover:brightness-110 sm:right-6 sm:bottom-6`}
      aria-label={`${kontak.name} WS Furniture Jepara (tab baru)`}
    >
      <ContactIcon className="size-7" />
    </a>
  );
}
