import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string, number: string = siteConfig.waNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = 'Halo Re Rent, saya mau tanya soal sewa kamera.';
