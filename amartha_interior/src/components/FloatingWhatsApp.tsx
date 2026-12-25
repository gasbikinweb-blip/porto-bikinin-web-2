'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  const jalur = usePathname();
  // Di pembuka Beranda sudah ada dua tombol WhatsApp, jadi tombol ini menunggu sampai bagian itu lewat
  const [lewat, setLewat] = useState(true);
  useEffect(() => {
    const el = document.getElementById('beranda');
    const amati = new IntersectionObserver(([e]) => setLewat(!e?.isIntersecting), {
      rootMargin: '0px 0px -35% 0px',
    });
    if (el) amati.observe(el);
    return () => {
      amati.disconnect();
      setLewat(true);
    };
  }, [jalur]);
  return (
    <a
      href={buildWhatsAppLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${kontak.name} Amartha Interior (tab baru)`}
      className={`${hasWa ? 'wa-pulse bg-wa text-white' : 'bg-accent text-accent-ink'} fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full shadow-lg transition duration-300 hover:brightness-110 sm:right-6 sm:bottom-6 ${lewat ? '' : 'invisible scale-75 opacity-0'}`}
    >
      <ContactIcon className="size-7" />
    </a>
  );
}
