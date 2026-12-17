// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// TODO: nomor WhatsApp Beranda Studio belum ada di caption/sorotan Instagram. Isi di sini (atau NEXT_PUBLIC_WA_NUMBER)
// begitu diketahui. Selama kosong, semua tombol kontak membuka DM Instagram @berandastudio.
const DEFAULT_WA_NUMBER = '';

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

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Beranda Studio',
  description:
    'Beranda Studio, studio arsitek & desain interior dari Tasikmalaya: desain rumah, interior, hingga pembangunan. Design follows your character.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-berandastudio.vercel.app',
  waNumber,
  waDisplay: waNumber ? display(waNumber) : null,
  instagram: 'https://www.instagram.com/berandastudio/',
  igHandle: '@berandastudio',
} as const;
