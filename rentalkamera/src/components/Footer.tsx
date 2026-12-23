import Link from 'next/link';
import { Logo } from './Iris';
import { InstagramIcon, PinIcon, WhatsAppIcon } from './icons';
import { grup, hargaMulai, rupiah, type Grup } from '@/data/rental';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const kontak = [
  { href: buildWhatsAppLink(generalMessage), label: 'WhatsApp', isi: siteConfig.waDisplay, Icon: WhatsAppIcon },
  { href: siteConfig.instagram, label: 'Instagram', isi: siteConfig.igHandle, Icon: InstagramIcon },
  { href: siteConfig.rute, label: 'Lokasi', isi: siteConfig.alamat, Icon: PinIcon },
];
const sewa = (['bokeh', 'murah', 'lensa', 'tripod'] satisfies Grup[]).map((g) => ({ href: `/kamera#${g}`, label: grup[g].nama, harga: `mulai ${rupiah(hargaMulai(g))}` }));
const info = [
  { href: '/kamera', label: 'Daftar harga' },
  { href: '/kamera#unduh', label: 'Unduh daftar harga' },
  { href: '/booking', label: 'Form booking' },
  { href: '/booking#syarat', label: 'Syarat sewa' },
  { href: '/booking#lokasi', label: 'Lokasi pengambilan' },
  { href: '/booking#faq', label: 'Pertanyaan umum' },
];
const pita = ['bg-teal', 'bg-[var(--cyan)]', 'bg-[var(--biru)]', 'bg-[var(--ungu)]', 'bg-coral', 'bg-kuning'];

const judul = 'font-display mb-4 text-[1.1rem]';

export function Footer() {
  return (
    <footer className="bg-ink text-[#e9f3f4] [--badan:#d5e6ea] [--lubang-logo:var(--ink)]">
      <div aria-hidden="true" className="grid h-2 grid-cols-6">
        {pita.map((c) => <span key={c} className={c} />)}
      </div>
      <div className="wrap grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1.35fr)] xl:gap-x-14">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm leading-relaxed text-[#e9f3f4]/80">
            Re Rent menyewakan kamera Canon dan Fujifilm, lensa, serta tripod di Kulon Progo. Setiap paket kamera sudah termasuk lensa, dua baterai, charger, kartu memori, dan tas.
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-[#e9f3f4]/80">Untuk wisuda, liburan, acara keluarga, sampai membuat konten, tanpa perlu membeli kamera sendiri.</p>
          <Link href="/booking" className="tombol tombol-utama mt-6">Booking kamera</Link>
        </div>
        <nav aria-labelledby="footer-sewa">
          <h2 id="footer-sewa" className={judul}>Pilihan sewa</h2>
          <ul>
            {sewa.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group block py-2 leading-snug">
                  <span className="block font-semibold underline-offset-4 group-hover:underline">{l.label}</span>
                  <span className="block text-[#e9f3f4]/75 tabular-nums">{l.harga}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-info">
          <h2 id="footer-info" className={judul}>Informasi</h2>
          <ul>
            {info.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center underline-offset-4 hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
        <h2 className={judul}>Hubungi kami</h2>
        <ul className="grid gap-3">
          {kontak.map(({ href, label, isi, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-start gap-4 py-1">
                <Icon className="mt-0.5 size-6 shrink-0 text-coral" />
                <span className="min-w-0 leading-snug">
                  <span className="block text-[#e9f3f4]/75">{label}</span>
                  <span className="block font-semibold underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">{isi}</span>
                  <span className="sr-only"> (tab baru)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap grid gap-x-14 gap-y-3 py-7 leading-relaxed text-[#e9f3f4]/75 lg:grid-cols-[minmax(0,1.6fr)_auto]">
          <p className="max-w-3xl">Harga berlaku untuk durasi 6, 12, dan 24 jam. Jadwal sewa dinyatakan pasti setelah admin mengonfirmasi ketersediaan unit melalui WhatsApp.</p>
          <p>© {new Date().getFullYear()} {siteConfig.name}, Kulon Progo.</p>
        </div>
      </div>
    </footer>
  );
}
