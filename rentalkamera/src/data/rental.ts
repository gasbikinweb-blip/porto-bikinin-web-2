// Isi website Re Rent. Harga, isi paket, dan syarat dari gambar "Daftar Harga Rental Kamera" milik Re Rent.
// Mengganti harga: ubah angka di `items` saja; semua halaman, form booking, dan data Google ikut berubah.

export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/kamera', label: 'Kamera & harga' },
  { href: '/booking', label: 'Booking' },
] as const;

export const durasiJam = [6, 12, 24] as const;
export type Durasi = (typeof durasiJam)[number];
export type Grup = 'bokeh' | 'murah' | 'lensa' | 'tripod';
export type Kamera = '60d' | '600d' | '650d' | '700d' | '550d' | 'xa10';

export const namaKamera: Record<Kamera, string> = {
  '60d': 'Canon 60D',
  '600d': 'Canon 600D',
  '650d': 'Canon 650D',
  '700d': 'Canon 700D',
  '550d': 'Canon 550D',
  xa10: 'Fujifilm X-A10',
};

export type Item = {
  id: string;
  grup: Grup;
  nama: string;
  kamera?: Kamera;
  /** Harga rupiah untuk 6, 12, dan 24 jam */
  harga: readonly [number, number, number];
};

const paket = (grup: 'bokeh' | 'murah', kamera: Kamera, a: number, b: number, c: number): Item => ({
  id: `${grup}-${kamera}`,
  grup,
  kamera,
  nama: `${namaKamera[kamera]} + Lensa ${grup === 'bokeh' ? 'Fix' : 'Kit'}`,
  harga: [a, b, c],
});

export const items: readonly Item[] = [
  paket('bokeh', '60d', 50_000, 60_000, 90_000),
  paket('bokeh', '600d', 40_000, 50_000, 80_000),
  paket('bokeh', '650d', 40_000, 50_000, 80_000),
  paket('bokeh', '700d', 45_000, 55_000, 85_000),
  paket('bokeh', '550d', 40_000, 50_000, 80_000),
  paket('murah', '60d', 45_000, 55_000, 85_000),
  paket('murah', '600d', 35_000, 45_000, 75_000),
  paket('murah', '650d', 35_000, 45_000, 75_000),
  paket('murah', '700d', 40_000, 50_000, 80_000),
  paket('murah', '550d', 35_000, 45_000, 75_000),
  paket('murah', 'xa10', 35_000, 45_000, 75_000),
  { id: 'lensa-kit', grup: 'lensa', nama: 'Lensa Canon 18-55mm', harga: [20_000, 20_000, 25_000] },
  { id: 'lensa-tele', grup: 'lensa', nama: 'Lensa Tele 55-250mm', harga: [25_000, 30_000, 40_000] },
  { id: 'lensa-fix', grup: 'lensa', nama: 'Lensa Fix 50mm Canon STM', harga: [25_000, 25_000, 30_000] },
  { id: 'tripod', grup: 'tripod', nama: 'Tripod Takara 1,5 m', harga: [10_000, 15_000, 20_000] },
];

export const grup: Record<Grup, { nama: string; warna: string; kalimat: string; isi: readonly string[]; cocok?: string }> = {
  bokeh: {
    nama: 'Paket Bokeh',
    warna: 'var(--coral)',
    kalimat: 'Kamera dengan lensa fix 50mm. Bukaannya sampai f/1.8, jadi latar foto blur halus dan wajah lebih menonjol.',
    isi: ['Body kamera', 'Lensa fix', 'Baterai 2 pcs', 'Charger', 'Memori', 'Tas'],
    cocok: 'Portrait, wisuda, OOTD, foto pasangan atau sahabat',
  },
  murah: {
    nama: 'Paket Murah',
    warna: 'var(--teal)',
    kalimat: 'Kamera dengan lensa kit yang bisa zoom. Paling fleksibel untuk dibawa jalan-jalan dan merekam acara.',
    isi: ['Body kamera', 'Lensa kit', 'Baterai 2 pcs', 'Charger', 'Memori', 'Tas'],
    cocok: 'Vlog, liburan, dokumentasi acara, tugas sekolah atau kuliah',
  },
  lensa: {
    nama: 'Lensa saja',
    warna: 'var(--biru)',
    kalimat: 'Sudah punya body Canon? Sewa lensanya saja, atau tambahkan ke paket kamera.',
    isi: ['Lensa', 'Tas'],
  },
  tripod: {
    nama: 'Tripod',
    warna: 'var(--kuning)',
    kalimat: 'Untuk foto bareng, video, dan foto malam dengan shutter lambat.',
    isi: ['Tripod', 'Tas'],
  },
};

export const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`;
export const hargaMulai = (g: Grup, d = 0) => Math.min(...items.filter((i) => i.grup === g).map((i) => i.harga[d] ?? Infinity));

// TODO: minta izin pemotret sebelum website dipakai resmi. Nama dari caption Instagram Re Rent.
export const hasil = [
  { src: '/hasil/xa10-1.webp', alt: 'Kabin kayu di tengah hutan pinus', kamera: 'Fujifilm X-A10', oleh: 'Razi', w: 800, h: 1067 },
  { src: '/hasil/700d-1.webp', alt: 'Orang berjalan di jalan setapak dengan latar bukit', kamera: 'Canon 700D', oleh: 'adit.syahfiar', w: 800, h: 1067 },
  { src: '/hasil/xa10-4.webp', alt: 'Tenda kemah di antara pohon pinus', kamera: 'Fujifilm X-A10', oleh: 'Razi', w: 800, h: 1067 },
  { src: '/hasil/700d-2.webp', alt: 'Siluet ilalang saat matahari terbenam', kamera: 'Canon 700D', oleh: 'adit.syahfiar', w: 800, h: 1067 },
  { src: '/hasil/xa10-3.webp', alt: 'Cahaya pagi masuk lewat jendela kaca ke meja kayu', kamera: 'Fujifilm X-A10', oleh: 'Razi', w: 800, h: 1067 },
  { src: '/hasil/700d-3.webp', alt: 'Lereng hijau dengan sawah terasering', kamera: 'Canon 700D', oleh: 'adit.syahfiar', w: 800, h: 1067 },
  { src: '/hasil/xa10-2.webp', alt: 'Area kemah di hutan pinus dengan cahaya sore', kamera: 'Fujifilm X-A10', oleh: 'Razi', w: 800, h: 1067 },
  { src: '/hasil/700d-5.webp', alt: 'Rumah di bukit berkabut saat langit mendung', kamera: 'Canon 700D', oleh: 'adit.syahfiar', w: 800, h: 1067 },
] as const;

export const syarat = [
  'Bawa identitas asli atas nama penyewa atau pengambil kamera: KTP, SIM, BPJS, KIA, kartu pelajar, STNK, atau KIS.',
  'Minimal 2 identitas, salah satunya wajib KTP atau kartu pelajar.',
  'Isi formulir sewa kamera saat mengambil unit.',
] as const;

export const identitasWajib = ['KTP', 'Kartu pelajar'] as const;
export const identitasLain = ['SIM', 'BPJS', 'KIA', 'STNK', 'KIS', 'KTP', 'Kartu pelajar'] as const;

export const faq = [
  { t: 'Apa beda Paket Bokeh dan Paket Murah?', j: 'Bedanya di lensa. Paket Bokeh memakai lensa fix 50mm untuk latar yang blur halus. Paket Murah memakai lensa kit yang bisa zoom, jadi lebih praktis untuk jalan-jalan dan acara.' },
  { t: 'Apakah unit langsung terkunci setelah saya kirim form?', j: 'Belum. Form ini mengirim detail booking ke WhatsApp admin. Jadwal Anda pasti setelah admin membalas dan mengonfirmasi unitnya tersedia.' },
  { t: 'Kapan sebaiknya booking?', j: 'Paling lambat H-1 lewat WhatsApp. Kalau mendadak, unit sering sudah penuh.' },
  { t: 'Saya baru pertama kali memegang kamera, bisa dibantu?', j: 'Bisa. Tanyakan saja saat mengambil unit, admin akan membantu menjelaskan setting dasarnya.' },
  { t: 'Bisa sewa lebih dari 24 jam?', j: 'Pilih "Lebih dari 1 hari" di form booking dan isi jumlah harinya. Admin akan mengirim total harganya lewat WhatsApp.' },
] as const;
