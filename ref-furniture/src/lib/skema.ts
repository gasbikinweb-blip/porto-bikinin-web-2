// Data terstruktur (schema.org) untuk halaman layanan dan daerah
import { areas } from '@/data/area';
import type { Faq } from '@/data/layanan';
import { siteConfig } from './config';

const url = (path: string) => new URL(path, siteConfig.url).href;

export const layananLd = ({ nama, deskripsi, href, foto, area = areas.map((a) => a.nama) }: { nama: string; deskripsi: string; href: string; foto: string; area?: string[] }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: nama,
  description: deskripsi,
  url: url(href),
  image: url(foto),
  areaServed: area.map((name) => ({ '@type': 'AdministrativeArea', name })),
  provider: { '@type': 'FurnitureStore', name: siteConfig.name, url: url('/'), telephone: `+${siteConfig.waNumber}` },
});

export const faqLd = (faqs: readonly Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
