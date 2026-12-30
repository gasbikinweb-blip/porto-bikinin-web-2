// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari caption Instagram @amartha_interior tahun 2026: 0856-0478-7989 (caption 2024 memakai 0858-8888-3337).
// Bila dikosongkan, semua tombol kontak otomatis membuka DM Instagram.
const DEFAULT_WA_NUMBER = '6285604787989';

/** Bersihkan nomor WA ke format internasional tanpa "+" dan spasi. Awalan "0" diubah menjadi "62". */
export function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const rawWa = (process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER).trim();
const waNumber = rawWa ? normalizeWaNumber(rawWa) : null;
// Nomor diisi tapi salah format: gagalkan build supaya tidak ada tombol WA yang rusak di production
if (rawWa && !waNumber) {
  throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');
}

/** 6281234567890 -> 0812 3456 7890 */
const display = (n: string) => `0${n.slice(2)}`.replace(/^(\d{4})(\d{4})(\d+)$/, '$1 $2 $3');

// ===== WATERMARK KENALIN WEB =====
// true = tampil di seluruh layar, false = hilang. Setelah diubah: commit lalu push.
const WATERMARK: boolean = false;

export const siteConfig = {
  watermark: WATERMARK,
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Amartha Interior',
  description:
    'Amartha Interior membuat kitchen set, wardrobe, backdrop TV, dan interior cafe custom di workshop sendiri di Jombang. Melayani Surabaya, Malang, Kediri, dan Jawa Timur.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-amarthainterior.vercel.app',
  waNumber,
  waDisplay: waNumber ? display(waNumber) : null,
  instagram: 'https://www.instagram.com/amartha_interior/',
  igHandle: '@amartha_interior',
  email: 'amarthabuild@gmail.com',
} as const;
