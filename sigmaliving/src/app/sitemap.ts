import type { MetadataRoute } from 'next';
import { navLinks, proyek } from '@/data/katalog';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, siteConfig.url).href;

// Semua foto proyek didaftarkan di halaman Proyek supaya bisa muncul di Google Gambar
export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((l) => ({
    url: url(l.href),
    ...(l.href === '/proyek/' && {
      images: proyek.flatMap((p) =>
        p.media.filter((m) => m.type === 'image').map((m) => url(m.src)),
      ),
    }),
  }));
}
