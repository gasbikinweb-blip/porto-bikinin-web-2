import type { MetadataRoute } from 'next';
import { areas, hrefArea, proyekArea } from '@/data/area';
import { hrefLayanan, layanan, proyekLayanan } from '@/data/layanan';
import { navLinks, products, type ProductFull } from '@/data/ref';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, siteConfig.url).href;

const gambar = (daftar: ProductFull[]) => daftar.flatMap((p) => p.media.map((m) => url(m.src)));

// Foto proyek ikut didaftarkan di halaman yang menampilkannya supaya bisa muncul di Google Gambar
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navLinks.map((l) => ({ url: url(l.href), ...(l.href === '/proyek' && { images: gambar(products) }) })),
    ...layanan.map((l) => ({ url: url(hrefLayanan(l.slug)), images: gambar(proyekLayanan(l)) })),
    ...areas.map((a) => ({ url: url(hrefArea(a.slug)), images: gambar(proyekArea(a)) })),
  ];
}
