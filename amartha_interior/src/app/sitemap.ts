import type { MetadataRoute } from 'next';
import { navLinks, products } from '@/data/amartha';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, siteConfig.url).href;

// Foto proyek didaftarkan di halaman Proyek supaya bisa muncul di Google Gambar
export default function sitemap(): MetadataRoute.Sitemap {
  const foto = new Set(
    products.flatMap((p) => p.media.filter((m) => m.type === 'image').map((m) => url(m.src))),
  );
  return navLinks.map((l) => ({
    url: url(l.href),
    ...(l.href === '/proyek/' && { images: [...foto] }),
  }));
}
