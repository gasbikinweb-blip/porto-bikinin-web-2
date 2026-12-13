// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari caption Instagram @doanismeubel: 0895 3869 97783
const DEFAULT_WA_NUMBER = '62895386997783';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Doanis Meubel',
  description:
    'Doanis Meubel, interior & custom furniture: sofa, kursi, set meja makan, meja tamu, konsul & credenza stainless. Pilih ukuran, warna, kain, dan marmer sesuai selera. Pesan via WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-doanismeubel.vercel.app',
  waNumber,
  waDisplay: '0895 3869 97783',
} as const;
