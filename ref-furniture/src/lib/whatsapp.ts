import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const pesanUmum = `Halo ${siteConfig.name}, saya mau konsultasi interior.\nYang mau dibuat:\nUkuran ruang:\nLokasi:`;
