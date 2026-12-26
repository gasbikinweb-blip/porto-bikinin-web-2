// Konfigurasi toko. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: Informasi.txt klien & caption Instagram @kmb_furn
const DEFAULT_WA_NUMBER = '6283867533234';

/**
 * Bersihkan nomor WA ke format internasional tanpa "+" dan spasi (contoh: 628123456789).
 * Awalan "0" diubah menjadi "62". Mengembalikan null kalau formatnya tidak valid.
 */
export function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER);
// Gagalkan build kalau nomor salah, supaya tidak ada tombol WA yang rusak di production
if (!waNumber) {
  throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'KMB Furniture',
  tagline: 'Sofa & Furniture Custom Banyuwangi',
  description:
    'KMB Furniture Banyuwangi: sofa, kursi, meja, bufet, lemari, dan dipan yang bisa dibuat sesuai ukuran ruangan, ditambah servis sofa lama. Gratis antar Banyuwangi kota.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-kmb-furniture.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia
  waDisplay: '0838-6753-3234',
  // Nomor kedua dari caption Instagram dan papan nama toko
  waKedua: '6281235651662',
  waKeduaDisplay: '0812-3565-1662',
  instagram: 'https://www.instagram.com/kmb_furn/',
  instagramHandle: '@kmb_furn',
  threads: 'https://www.threads.com/@kmb_furn',
  // Alamat dari caption Instagram. Teks alamat Boyolali di Informasi.txt milik usaha lain, jadi tidak dipakai.
  address:
    'Jl. Ikan Paus, Karangrejo RT 01/RW 03, Banyuwangi, Jawa Timur. Di depan SDN 2 Karangrejo.',
  city: 'Banyuwangi',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Ikan+Paus+Karangrejo+Banyuwangi+SDN+2+Karangrejo',
  // Embed Google Maps dari klien; butuh frame-src https://www.google.com di CSP
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3948.836422373156!2d114.3805!3d-8.2192!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd1452af7d34121%3A0xca3c480e62ada005!2sJl.%20Ikan%20Paus%2C%20Karangrejo%2C%20Kec.%20Banyuwangi%2C%20Kabupaten%20Banyuwangi%2C%20Jawa%20Timur!5e0!3m2!1sen!2sid!4v1798265683866!5m2!1sen!2sid',
} as const;
