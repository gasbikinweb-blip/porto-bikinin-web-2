// Konfigurasi situs. Semua nilai NEXT_PUBLIC_* bersifat publik (ikut ke browser).

/** Bersihkan nomor WA ke format internasional tanpa "+" dan spasi. */
function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? '6281341293090');
if (!waNumber) throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');

// Cloudflare Web Analytics, hanya untuk website yang tidak diaktifkan lewat tombol Enable di Cloudflare Pages.
const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN?.trim() ?? '';
if (cfAnalyticsToken && !/^[a-f0-9]{32}$/i.test(cfAnalyticsToken)) {
  throw new Error('NEXT_PUBLIC_CF_ANALYTICS_TOKEN tidak valid. Isi 32 karakter token dari Cloudflare Web Analytics.');
}

export const siteConfig = {
  name: 'Re Rent Rental Kamera',
  description:
    'Sewa kamera Canon dan Fujifilm di Kulon Progo mulai Rp35.000 per 6 jam, lengkap dengan lensa, 2 baterai, charger, memori, dan tas. Booking lewat WhatsApp.',
  // TODO: ganti dengan domain asli
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-rentalkamera-kulonprogo.vercel.app',
  waNumber,
  cfAnalyticsToken,
  waDisplay: '0813-4129-3090',
  instagram: 'https://www.instagram.com/rentalkamera.kulonprogo/',
  igHandle: '@rentalkamera.kulonprogo',
  alamat: 'Nobon Cell, pojok perempatan Nagung, Bendungan, Kulon Progo',
  // Titik dari Google Maps "Nobon Cell Rental Kamera"
  rute: 'https://www.google.com/maps/dir/?api=1&destination=Nobon+Cell+Rental+Kamera,+Kulon+Progo',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.99873564461!2d110.1528235!3d-7.895199400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7afd70d73a3469%3A0x373bc51d1ac10c74!2sNobon%20Cell%20Rental%20Kamera!5e0!3m2!1sid!2sid!4v1798037360875!5m2!1sid!2sid',
} as const;
