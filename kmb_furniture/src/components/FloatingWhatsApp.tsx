'use client';

// Tombol WA mengambang. Di Beranda baru muncul setelah panggung 3D lewat, karena di sana sudah ada tombolnya.
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';

export function FloatingWhatsApp() {
  const path = usePathname();
  const [diPanggung, setDiPanggung] = useState(path === '/');
  useEffect(() => {
    const el = document.getElementById('beranda');
    const io = new IntersectionObserver(([e]) => setDiPanggung(!!e?.isIntersecting));
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      setDiPanggung(false);
    };
  }, [path]);
  return (
    <a
      href={buildWhatsAppLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp (membuka tab baru)"
      className={`fixed right-4 bottom-4 z-20 grid size-14 place-items-center rounded-full bg-[#1c8f4a] text-white shadow-lg transition duration-300 hover:scale-105 sm:right-6 sm:bottom-6 ${diPanggung ? 'invisible translate-y-4 opacity-0' : ''}`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
