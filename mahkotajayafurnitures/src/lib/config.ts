// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari INFORMASI.txt & caption terbaru Instagram @mahkotajayafurnitures: 0823-2723-7369
const DEFAULT_WA_NUMBER = '6282327237369';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Mahkota Jaya Furniture',
  description:
    'Mahkota Jaya Furniture, Jepara: furniture custom stainless steel gold & silver, top marmer import, dan kayu jati. Meja makan, kursi, sofa, set kamar, meja konsol, bufet. Pesan via WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-mahkotajayafurnitures.vercel.app',
  waNumber,
  waDisplay: '0823-2723-7369',
} as const;
