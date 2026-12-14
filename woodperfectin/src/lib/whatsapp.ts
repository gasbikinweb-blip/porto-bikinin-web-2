import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string, number: string = siteConfig.waNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin bertanya konsultasi interior/furniture custom. Boleh dibantu?`;

/** Link langsung ke modal karya di halaman utama */
export const produkUrl = (slug: string) => new URL(`/#produk-${slug}`, siteConfig.url).href;
