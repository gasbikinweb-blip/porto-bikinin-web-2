// Foto produk tambahan yang dikirim langsung oleh pemilik (bukan dari unduhan Instagram).
// Mentahnya di "assets doanismeubel/baru/", versi kompres di public/produk/baru-N/.
import type { Media } from './media.generated';

const img = (n: number): Media[] => [{ type: 'image', src: `/produk/baru-${n}/01.webp`, thumb: `/produk/baru-${n}/01-thumb.webp` }];

export const extraPosts: Record<string, { date: string; link: string; media: Media[] }> = {
  'baru-1': { date: '2026-12-13', link: 'https://www.instagram.com/doanismeubel/', media: img(1) },
  'baru-2': { date: '2026-12-13', link: 'https://www.instagram.com/doanismeubel/', media: img(2) },
  'baru-3': { date: '2026-12-13', link: 'https://www.instagram.com/doanismeubel/', media: img(3) },
};
