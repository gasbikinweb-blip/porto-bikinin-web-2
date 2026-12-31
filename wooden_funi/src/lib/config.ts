// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari caption Instagram @woodenfurni.id, sorotan "INFO WA BARU" (5 Nov 2026): 0858 1574 3987. Nomor lama di caption (0856 0277 8672) terblokir.
const DEFAULT_WA_NUMBER = '6285815743987';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Wooden Furniture',
  description:
    'Furniture jati custom buatan perajin Jepara. Coba ukurannya di ruangan 3D, lihat 100 model set makan, dipan, sofa, dan kabinet, lalu konsultasi lewat WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-wooden-furni.vercel.app',
  waNumber,
  waDisplay: '0858 1574 3987',
  instagram: 'https://www.instagram.com/woodenfurni.id/',
  igHandle: '@woodenfurni.id',
} as const;
