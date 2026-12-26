import { getCategory, type Product } from '@/data/products';
import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string, nomor: string = siteConfig.waNumber): string {
  return `https://wa.me/${nomor}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya mau tanya-tanya soal furniture.`;

/** Link share: tampil sebagai kartu bergambar di WhatsApp, lalu membuka produknya di katalog */
export const productUrl = (slug: string) => new URL(`/p/${slug}/`, siteConfig.url).href;

export const productMessage = (p: Product) =>
  [
    `Halo ${siteConfig.name}, saya tertarik dengan produk ini:`,
    `${p.name} (${getCategory(p.category).name})`,
    'Boleh info harga dan ukurannya?',
    '',
    productUrl(p.slug),
  ].join('\n');

export const listMessage = (list: readonly Product[]) =>
  [
    `Halo ${siteConfig.name}, saya menyimpan beberapa produk dari website:`,
    ...list.map((p, i) => `${i + 1}. ${p.name}\n${productUrl(p.slug)}`),
    '',
    'Boleh dibantu harganya?',
  ].join('\n');
