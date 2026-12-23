// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* bersifat publik (ikut ke browser).

/** Bersihkan nomor WA ke format internasional tanpa "+" dan spasi. */
function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

// Nomor dari caption Instagram @ref.interiorjogja
const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? '6285728816703');
if (!waNumber) throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');

// Cloudflare Web Analytics, hanya untuk website yang tidak diaktifkan lewat tombol Enable di Cloudflare Pages.
// Kosongkan bila sudah memakai tombol Enable: satu halaman hanya boleh punya satu script analytics.
const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN?.trim() ?? '';
if (cfAnalyticsToken && !/^[a-f0-9]{32}$/i.test(cfAnalyticsToken)) {
  throw new Error('NEXT_PUBLIC_CF_ANALYTICS_TOKEN tidak valid. Isi 32 karakter token dari Cloudflare Web Analytics.');
}

export const siteConfig = {
  name: 'REF Furniture',
  description:
    'REF Furniture membuat kitchen set, lemari, kamar set, backdrop TV, dan interior tempat usaha sesuai ukuran ruang. Melayani Jogja, Purworejo, dan sekitarnya.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-ref-furniture.vercel.app',
  waNumber,
  cfAnalyticsToken,
  waDisplay: '0857-2881-6703',
  instagram: 'https://www.instagram.com/ref.interiorjogja/',
  threads: 'https://www.threads.com/@ref.interiorjogja',
  // Alamat & titik dari Google Bisnis REF Furniture
  maps: 'https://share.google/4j2AyrA2ZdtdfoW8b',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d505901.0957910922!2d109.43473738906249!3d-7.858148400000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7ae767e19de839%3A0x400c428c01e8c864!2sREF%20Furniture!5e0!3m2!1sid!2sid!4v1798001283456!5m2!1sid!2sid',
} as const;
