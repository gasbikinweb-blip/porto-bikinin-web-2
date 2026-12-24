// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari caption Instagram @de.livingfurniture: 0858 7900 4798
const DEFAULT_WA_NUMBER = '6285879004798';

/** Bersihkan nomor WA ke format internasional tanpa "+" dan spasi. Awalan "0" diubah menjadi "62". */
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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'De Living Furniture',
  description:
    'Furniture jati custom dari Jepara. Susun sendiri meja TV, bufet, nakas, atau lemari dalam 3D, lihat 100 model lain, lalu konsultasi gratis lewat WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-de-livingfurniture.vercel.app',
  waNumber,
  waDisplay: '0858 7900 4798',
  instagram: 'https://www.instagram.com/de.livingfurniture/',
  igHandle: '@de.livingfurniture',
} as const;
