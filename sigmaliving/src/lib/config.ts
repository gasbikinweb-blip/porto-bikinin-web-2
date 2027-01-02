// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Nomor dari informasi.txt dan caption Instagram @sigmaliving00
const DEFAULT_WA_NUMBER = '6281369352945';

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
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Sigma Living',
  description:
    'Kontraktor dan interior di Tuban, Jawa Timur: bangun dan renovasi, panel dinding, kitchen set, plafon PVC, WPC, kanopi, dan atap kaca. Survei dan konsultasi gratis.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-sigma-living.vercel.app',
  waNumber,
  waDisplay: '0813 6935 2945',
  instagram: 'https://www.instagram.com/sigmaliving00/',
  igHandle: '@sigmaliving00',
} as const;
