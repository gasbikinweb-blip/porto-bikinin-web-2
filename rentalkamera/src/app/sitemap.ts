import type { MetadataRoute } from 'next';
import { hasil, namaKamera, navLinks } from '@/data/rental';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, siteConfig.url).href;
const gambar: Record<string, string[]> = {
  '/': ['/foto/toko.webp', '/foto/unit-kami.webp', ...hasil.flatMap((h) => h.foto.map(([src]) => src))],
  '/kamera': Object.keys(namaKamera).map((k) => `/unit/${k}.webp`),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((l) => ({ url: url(l.href), ...(gambar[l.href] && { images: gambar[l.href]!.map(url) }) }));
}
