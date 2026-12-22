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

export const siteConfig = {
  name: 'REF Furniture',
  description:
    'REF Furniture membuat kitchen set, lemari, kamar set, backdrop TV, dan interior tempat usaha sesuai ukuran ruang. Melayani Jogja, Purworejo, dan sekitarnya.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-ref-furniture.vercel.app',
  waNumber,
  waDisplay: '0857-2881-6703',
  instagram: 'https://www.instagram.com/ref.interiorjogja/',
  threads: 'https://www.threads.com/@ref.interiorjogja',
  // Alamat persis belum ada; caption hanya menyebut "barat bandara YIA, Kulon Progo"
  maps: 'https://www.google.com/maps/search/?api=1&query=Yogyakarta%20International%20Airport%20Kulon%20Progo',
  mapsEmbed: 'https://www.google.com/maps?q=Yogyakarta%20International%20Airport%20Kulon%20Progo&z=12&output=embed',
} as const;
