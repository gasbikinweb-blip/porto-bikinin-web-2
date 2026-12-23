import type { Metadata } from 'next';
import { siteConfig } from './config';

/** Metadata halaman dalam: judul, ringkasan, canonical, dan kartu share */
export function metaHalaman(title: string, description: string, path: string): Metadata {
  const images = [{ url: '/og.jpg', width: 1200, height: 630, type: 'image/jpeg' }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
  };
}
