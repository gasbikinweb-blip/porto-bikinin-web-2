import type { MetadataRoute } from 'next';
import { navLinks, products } from '@/data/katalog';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, siteConfig.url).href;

// Semua foto koleksi didaftarkan di halaman Koleksi supaya bisa muncul di Google Gambar
export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((l) => ({
    url: url(l.href),
    ...(l.href === '/koleksi/' && {
      images: products.flatMap((p) =>
        p.media.filter((m) => m.type === 'image').map((m) => url(m.src)),
      ),
    }),
  }));
}
