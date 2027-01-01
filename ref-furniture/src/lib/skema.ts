// Data terstruktur (schema.org) untuk halaman layanan dan daerah
import { areas } from '@/data/area';
import type { Faq } from '@/data/layanan';
import { site } from '@/data/ref';
import { siteConfig } from './config';

const url = (path: string) => new URL(path, siteConfig.url).href;

/** Identitas usaha yang sama di semua halaman, supaya Google dan mesin AI mengenalinya sebagai satu usaha */
const usahaLd = {
  '@type': 'FurnitureStore',
  '@id': url('/#usaha'),
  name: siteConfig.name,
  alternateName: ['REF Interior', 'Ref Interior Purworejo'],
  url: url('/'),
  telephone: `+${siteConfig.waNumber}`,
  image: url('/og.jpg'),
  address: { '@type': 'PostalAddress', streetAddress: 'Jl. Pletuk, Dusun I, Dadirejo, Kec. Bagelen', addressLocality: 'Kabupaten Purworejo', addressRegion: 'Jawa Tengah', postalCode: '54174', addressCountry: 'ID' },
  hasMap: site.maps,
  sameAs: [site.instagram, site.threads],
};

export const berandaLd = () => ({
  '@context': 'https://schema.org',
  ...usahaLd,
  description: siteConfig.description,
  areaServed: areas.map((a) => ({ '@type': 'AdministrativeArea', name: a.nama })),
});

export const layananLd = ({ nama, deskripsi, href, foto, area = areas.map((a) => a.nama) }: { nama: string; deskripsi: string; href: string; foto: string; area?: string[] }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: nama,
  description: deskripsi,
  url: url(href),
  image: url(foto),
  areaServed: area.map((name) => ({ '@type': 'AdministrativeArea', name })),
  provider: usahaLd,
});

export const faqLd = (faqs: readonly Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
