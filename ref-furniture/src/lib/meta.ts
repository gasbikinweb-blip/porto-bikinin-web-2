import type { Metadata } from 'next';
import { siteConfig } from './config';

/** Metadata satu halaman: judul, deskripsi, canonical, dan pratinjau saat link dibagikan */
export function metaHalaman({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const images = [{ url: '/og.jpg', width: 1200, height: 630, type: 'image/jpeg' }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'id_ID', siteName: siteConfig.name, url: path, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}
