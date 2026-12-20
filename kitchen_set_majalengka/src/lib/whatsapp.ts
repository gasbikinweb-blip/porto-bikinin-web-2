import { siteConfig } from './config';

/** Ada nomor WA? Kalau belum, kontak diarahkan ke DM Instagram. */
export const hasWa = !!siteConfig.waNumber;
const igDm = 'https://ig.me/m/kitchen_set_majalengka';

/** Nama saluran kontak untuk teks tombol */
export const kontak = hasWa
  ? { name: 'WhatsApp', display: siteConfig.waDisplay!, label: 'Admin' }
  : { name: 'DM Instagram', display: siteConfig.igHandle, label: 'DM Instagram' };

// Satu-satunya pembuat link kontak; semua tombol memakai fungsi ini.
// DM Instagram tidak bisa diisi otomatis, jadi pesannya disalin dulu oleh WaComposer.
export function buildWhatsAppLink(
  message: string,
  number: string | null = siteConfig.waNumber,
): string {
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : igDm;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin konsultasi soal kitchen set atau interior. Boleh dibantu?`;

/** Link langsung ke modal proyek di halaman utama */
export const produkUrl = (slug: string) => new URL(`/p/${slug}/`, siteConfig.url).href;
