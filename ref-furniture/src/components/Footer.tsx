import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, pesanUmum } from '@/lib/whatsapp';
import { IkonFoto, IkonInstagram, IkonPeta, IkonThreads, IkonWa } from './icons';
import { Logo } from './Logo';

const luar = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Footer() {
  return (
    <footer className="border-t-[3px] border-nat bg-panel">
      <div className="wadah grid gap-10 py-14 sm:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo className="h-20 w-auto max-w-full" />
          <p className="mt-4 max-w-[34ch] text-redup">Kitchen set, lemari, dan interior custom untuk Jogja, Purworejo, dan sekitarnya.</p>
        </div>
        <ul className="daftar-kaki">
          <li><a href={buildWhatsAppLink(pesanUmum)} {...luar}><IkonWa /> {siteConfig.waDisplay}</a></li>
          <li><a href={siteConfig.instagram} {...luar}><IkonInstagram /> @ref.interiorjogja</a></li>
          <li><a href={siteConfig.threads} {...luar}><IkonThreads /> Threads</a></li>
        </ul>
        <ul className="daftar-kaki">
          <li><Link href="/proyek"><IkonFoto /> Semua proyek</Link></li>
          <li><Link href="/kontak#lokasi"><IkonPeta /> Barat bandara YIA, Kulon Progo</Link></li>
        </ul>
      </div>
    </footer>
  );
}
