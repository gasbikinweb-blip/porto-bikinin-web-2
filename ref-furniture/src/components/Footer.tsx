import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAddressBook, faBed, faCircleQuestion, faCouch, faDoorClosed, faDoorOpen, faHammer, faHouse, faImages, faKitchenSet, faListCheck, faLocationDot, faMosque, faStar, faStore, faTruck,
} from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { ArrowIcon, InstagramIcon, ThreadsIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { TepiUkir } from './TepiUkir';
import { areas, hrefArea } from '@/data/area';
import { hrefLayanan, layanan } from '@/data/layanan';
import { site, type Category } from '@/data/ref';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const menu = [
  { href: '/', label: 'Beranda', icon: faHouse },
  { href: '/#tentang', label: 'Tentang', icon: faCouch },
  { href: '/proyek', label: 'Proyek', icon: faImages },
  { href: '/proyek#sorotan', label: 'Sorotan', icon: faStar },
  { href: '/#produksi', label: 'Produksi', icon: faHammer },
  { href: '/kontak#proses', label: 'Cara pesan', icon: faListCheck },
  { href: '/kontak#faq', label: 'Tanya jawab', icon: faCircleQuestion },
  { href: '/kontak', label: 'Kontak', icon: faAddressBook },
];
const ikonLayanan: Record<Category, typeof faBed> = { dapur: faKitchenSet, lemari: faDoorClosed, kamar: faBed, keluarga: faCouch, usaha: faStore, pintu: faDoorOpen, lainnya: faMosque };

const wa = buildWhatsAppLink(generalMessage);
const sosial = [
  { href: wa, label: 'WhatsApp', Icon: WhatsAppIcon },
  { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.threads, label: 'Threads', Icon: ThreadsIcon },
];

const head = 'font-display text-[1.35rem]';
const link = 'group relative flex min-h-11 items-center gap-3 py-1 leading-tight text-[#f3ebe0]/80 transition-colors hover:text-white';
const ikon = 'size-4 shrink-0 text-gold';
const kotak = 'grid size-11 shrink-0 place-items-center rounded-lg bg-[#f3ebe0]/8 text-gold';

export function Footer() {
  return (
    <footer className="bg-ink text-[#f3ebe0]">
      <TepiUkir />
      <div className="wrap grid gap-x-5 gap-y-12 sm:gap-x-8 pt-10 pb-14 min-[340px]:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.3fr)] lg:gap-x-12 lg:pt-12">
        <div className="min-[340px]:col-span-2 lg:col-span-1">
          <Logo className="w-40 max-w-full sm:w-52" full />
          <p className="mt-6 max-w-md leading-relaxed text-[#f3ebe0]/80">
            Kitchen set, lemari, kamar, dan interior tempat usaha yang dibuat sesuai ukuran ruang Anda.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {sosial.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-lg bg-[#f3ebe0]/8 transition hover:bg-gold hover:text-ink">
                  <Icon className="size-5" />
                  <span className="sr-only">{label} (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Menu footer">
          <p className={head}>Menu</p>
          <ul className="mt-4">
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={link}>
                  <FontAwesomeIcon icon={m.icon} className={ikon} />
                  <span className="min-w-0">{m.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Yang kami buat">
          <p className={head}>Yang kami buat</p>
          <ul className="mt-4">
            {layanan.map((l) => (
              <li key={l.slug}>
                <Link href={hrefLayanan(l.slug)} className={link}>
                  <FontAwesomeIcon icon={ikonLayanan[l.kat]} className={ikon} />
                  <span className="min-w-0">{l.nama}</span>
                </Link>
              </li>
            ))}
            <li>
              {/* <a> biasa: Link tidak memicu hashchange saat sudah di halaman Proyek */}
              <a href="/proyek#kategori-lainnya" className={link}>
                <FontAwesomeIcon icon={ikonLayanan.lainnya} className={ikon} />
                <span className="min-w-0">Mihrab, panel & lainnya</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="min-[340px]:col-span-2 lg:col-span-1">
          <p className={head}>Hubungi kami</p>
          <ul className="mt-5 grid gap-4 min-[620px]:grid-cols-2 lg:grid-cols-1">
            <li>
              <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>
                <span className={kotak}><WhatsAppIcon className="size-5" /></span>
                <span className="min-w-0">WhatsApp<strong className="block text-lg text-[#f3ebe0]">{siteConfig.waDisplay}</strong></span>
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                <span className={kotak}><InstagramIcon className="size-5" /></span>
                <span className="min-w-0">Instagram<strong className="block [overflow-wrap:anywhere] text-[#f3ebe0]">{site.igHandle}</strong></span>
              </a>
            </li>
            <li>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className={link}>
                <span className={kotak}><FontAwesomeIcon icon={faLocationDot} className="size-5" /></span>
                <span className="min-w-0">Workshop<strong className="block text-[#f3ebe0]">Dadirejo, Bagelen, Purworejo</strong></span>
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 py-1 leading-tight text-[#f3ebe0]/80">
              <span className={kotak}><FontAwesomeIcon icon={faTruck} className="size-5" /></span>
              <span className="min-w-0">Area layanan<strong className="block text-[#f3ebe0]">Jogja, Purworejo & sekitarnya</strong></span>
            </li>
          </ul>
        </div>
      </div>

      <nav aria-label="Area layanan" className="border-t border-[#f3ebe0]/15">
        <div className="wrap flex flex-wrap items-center gap-x-6 py-3">
          <p className="font-display text-[1.15rem]">Proyek per daerah</p>
          <ul className="flex flex-wrap gap-x-6">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={hrefArea(a.slug)} className="inline-flex min-h-11 items-center text-[#f3ebe0]/80 transition-colors hover:text-white">{a.nama}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="border-t border-[#f3ebe0]/15">
        <div className="wrap flex flex-col gap-2 py-5 text-[#f3ebe0]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} REF Furniture</p>
          <a href="#atas" className="inline-flex min-h-11 items-center gap-2 hover:text-white sm:mr-20">
            Kembali ke atas <ArrowIcon className="size-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
