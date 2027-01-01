// Isi halaman /area/<slug>. Proyek dipilih dari lokasi yang tertulis di caption Instagram (lihat ref.ts).
// Tambah daerah baru hanya kalau proyeknya sudah cukup (minimal 3) supaya halamannya tidak kosong.
import type { Faq, FotoRef, Layanan } from './layanan';
import { products, type ProductFull } from './ref';

export type Area = {
  slug: string;
  nama: string;
  title: string;
  description: string;
  h1: string;
  pembuka: string[];
  foto: [FotoRef, FotoRef];
  /** Kata pada lokasi proyek yang termasuk daerah ini; urutannya menentukan urutan proyek */
  lokasi: string[];
  catatan: { judul: string; isi: { nama: string; teks: string }[] };
  /** Penjelasan beberapa proyek di daerah ini; hanya diisi kalau ceritanya cukup */
  contoh?: Layanan['pilihan'];
  faqs: Faq[];
};

const lokasiProyek = (p: ProductFull) => p.specs.find((s) => s.label === 'Lokasi')?.value ?? '';

export function proyekArea(a: Pick<Area, 'lokasi'>): ProductFull[] {
  const urut = (p: ProductFull) => a.lokasi.findIndex((k) => lokasiProyek(p).includes(k));
  return products.filter((p) => urut(p) >= 0).sort((x, y) => urut(x) - urut(y));
}

/** Nama tempat yang tertulis di proyek, tanpa nama daerahnya sendiri dan tanpa pengulangan */
export function tempatArea(a: Pick<Area, 'lokasi' | 'nama'>): string[] {
  const abaikan = new Set([a.nama, 'Yogyakarta', 'Jogja']);
  return [...new Set(proyekArea(a).map((p) => lokasiProyek(p).split(',')[0]!.trim()))].filter((t) => !abaikan.has(t));
}

const n = (lokasi: string[]) => proyekArea({ lokasi }).length;
const diy = ['Yogyakarta', 'Sleman', 'Kulon Progo', 'Bantul', 'Gunungkidul'];
// Desa Sokoagung berada di Kecamatan Bagelen, Purworejo
const pwr = ['Purworejo', 'Sokoagung'];
// Palagan berada di Kabupaten Sleman
const slm = ['Sleman', 'Palagan'];

export const areas: Area[] = [
  {
    slug: 'jogja',
    nama: 'Jogja',
    title: 'Interior & Kitchen Set Jogja, Custom Ukuran | REF Furniture',
    description: `Kitchen set, lemari, kamar set, backdrop TV, dan interior toko di Jogja. Lihat ${n(diy)} proyek kami di Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul.`,
    h1: 'Kitchen set & interior custom di Jogja',
    pembuka: [
      `Sebagian besar proyek kami yang lokasinya tercatat ada di Jogja: ${n(diy)} pekerjaan, tersebar dari Kota Yogyakarta sampai Wonosari.`,
      'Isinya beragam. Ada dapur dengan island di lahan 2 x 3 m, 19 kamar kost yang dikerjakan seragam, backdrop TV dengan pintu tersembunyi di Jalan Kaliurang, dan butik baju pengantin di Jalan Imogiri Barat.',
    ],
    foto: [{ slug: 'dapur-island-kayu', n: 1 }, { slug: 'butik-imogiri', n: 1 }],
    lokasi: diy,
    catatan: {
      judul: 'Pesan dari Jogja, bagaimana prosesnya?',
      isi: [
        { nama: 'Survei ke lokasi', teks: 'Setelah ngobrol lewat WhatsApp, kami datang untuk mengukur. Survei dan konsultasinya gratis.' },
        { nama: 'Dirakit di workshop', teks: 'Kabinet dibuat di workshop kami di sebelah barat bandara YIA, jadi rumah Anda tidak menjadi tempat potong dan rakit.' },
        { nama: 'Dipasang di tempat Anda', teks: 'Kabinet yang sudah jadi dibawa ke Jogja, lalu dipasang dan dirapikan di lokasi.' },
      ],
    },
    faqs: [
      { q: 'Workshop-nya di mana? Apakah jauh dari Jogja?', a: 'Workshop kami di Dadirejo, Bagelen, Purworejo, di sebelah barat bandara YIA Kulon Progo. Survei dan pemasangan dilakukan di lokasi Anda.' },
      { q: 'Apakah survei ke Jogja berbayar?', a: 'Tidak. Konsultasi, survei lokasi, dan desain 3D gratis.' },
      { q: 'Apakah mengerjakan kost dan tempat usaha di Jogja?', a: 'Ya. Contohnya 19 kamar kost di Yogyakarta, butik di Jalan Imogiri Barat, dan toko roti di Jalan Gito Gati.' },
    ],
  },
  {
    slug: 'purworejo',
    nama: 'Purworejo',
    title: 'Kitchen Set Purworejo & Interior Custom | REF Furniture',
    description: `Kitchen set, lemari, kamar set, dan backdrop TV di Purworejo, dibuat di workshop sendiri di Bagelen. Lihat ${n(pwr)} proyek kami di Cangkrep, Bagelen, dan Grabag.`,
    h1: 'Kitchen set & interior custom di Purworejo',
    pembuka: [
      'REF Furniture adalah jasa pembuatan kitchen set dan interior custom di Purworejo. Workshop kami ada di Dadirejo, Kecamatan Bagelen. Di sanalah kabinet, lemari, dan panel dirakit.',
      'Di Cangkrep saja kami sudah mengerjakan dapur japandi dengan mini bar, lemari pintu geser, dan meja rias berlampu. Selain rumah, ada juga meja pelayanan untuk kantor desa di Sokoagung dan Grabag.',
    ],
    foto: [{ slug: 'dapur-japandi-cangkrep', n: 2 }, { slug: 'kantor-desa-sokoagung', n: 1 }],
    lokasi: pwr,
    catatan: {
      judul: 'Dekat, jadi lebih mudah',
      isi: [
        { nama: 'Bisa datang ke workshop', teks: 'Alamatnya Jl. Pletuk, Dusun I, Dadirejo, Kec. Bagelen. Kabari dulu lewat WhatsApp supaya ada yang menemani.' },
        { nama: 'Lihat bahannya langsung', teks: 'Motif HPL sering terlihat berbeda di layar HP. Minta ditunjukkan contohnya saat survei atau di workshop.' },
        { nama: 'Rumah, toko, sampai kantor desa', teks: 'Dari satu meja rias sampai backdrop dan meja pelayanan, semuanya dibuat sesuai ukuran ruang.' },
      ],
    },
    contoh: {
      judul: 'Contoh pekerjaan kami di Purworejo',
      isi: [
        { slug: 'dapur-bagelen', n: 1, nama: 'Kitchen set di Bagelen', teks: 'Dapur letter L dengan kabinet bawah cokelat dan meja hitam. Isinya laci besar, rak botol tarik, dan lemari sudut supaya pojok dapur tetap terpakai.' },
        { slug: 'lemari-geser-cangkrep', n: 1, nama: 'Lemari geser di Cangkrep', teks: 'Ukurannya 3,3 x 2,4 m, selebar dinding. Pintunya digeser, jadi tidak butuh ruang kosong di depan lemari.' },
        { slug: 'backdrop-purworejo', n: 1, nama: 'Backdrop TV', teks: 'Panel motif marmer dipadukan dengan kisi kayu. Di sisi kanan ada rak berlampu setinggi dinding untuk pajangan.' },
        { slug: 'rak-toko-parfum', n: 1, nama: 'Interior toko parfum', teks: 'Rak pajangannya berlampu, dan kabinet tertutup di bagian bawah dipakai untuk menyimpan stok.' },
      ],
    },
    faqs: [
      { q: 'Di mana pesan kitchen set di Purworejo?', a: 'Bisa di REF Furniture. Workshop kami di Dadirejo, Kecamatan Bagelen, Purworejo. Kirim foto dan ukuran dapur lewat WhatsApp 0857-2881-6703, lalu kami bantu survei dan desain 3D secara gratis.' },
      { q: 'Berapa harga kitchen set di Purworejo?', a: 'Tergantung panjang dapur, bahan, dan isi kabinetnya. Kirim ukuran dan foto dapur lewat WhatsApp untuk minta perkiraan.' },
      { q: 'Bahan kitchen set-nya apa?', a: 'Antara lain multiplek dan PVC board dengan lapisan HPL. PVC board tahan air, jadi cocok untuk kabinet bawah dan area wastafel.' },
      { q: 'Alamat workshop REF Furniture di Purworejo di mana?', a: 'Jl. Pletuk, Dusun I, Dadirejo, Kecamatan Bagelen, Kabupaten Purworejo 54174, di sebelah barat bandara YIA. Petunjuk arahnya ada di halaman Kontak.' },
      { q: 'Kecamatan mana saja yang dilayani?', a: 'Seluruh Purworejo bisa ditanyakan. Proyek kami yang lokasinya tercatat ada di Cangkrep, Bagelen, dan Grabag.' },
      { q: 'Apakah melayani kantor desa dan instansi di Purworejo?', a: 'Ya. Kami membuat backdrop dan meja pelayanan Kantor Desa Sokoagung, serta meja resepsionis kantor desa di Grabag.' },
    ],
  },
  {
    slug: 'sleman',
    nama: 'Sleman',
    title: 'Kitchen Set & Interior Sleman, Custom | REF Furniture',
    description: `Kitchen set, lemari, kamar set, dan interior custom di Sleman. Lihat ${n(slm)} proyek kami di Palagan, Wedomartani, Kebon Agung, dan sekitarnya. Survei gratis.`,
    h1: 'Kitchen set & interior custom di Sleman',
    pembuka: [
      `Dari ${n(slm)} proyek kami di Sleman, yang terbanyak ada di kawasan Palagan: villa, rumah tinggal, dan kamar kost.`,
      'Untuk dapur ada beberapa bentuk yang bisa dibandingkan: letter L hitam sampai plafon, dapur sudut abu dan kayu, dapur segaris di Wedomartani, dan mini bar yang menghadap taman.',
    ],
    foto: [{ slug: 'dapur-hitam-rejodani', n: 1 }, { slug: 'kamar-utama-palagan', n: 1 }],
    lokasi: slm,
    catatan: {
      judul: 'Yang sering dikerjakan di Sleman',
      isi: [
        { nama: 'Villa dan kost', teks: 'Beberapa kamar dikerjakan sekaligus dengan susunan yang sama, seperti 4 kamar kost di Palagan yang lengkap dengan dapur kecil.' },
        { nama: 'Dapur rumah tinggal', teks: 'Empat dapur Sleman di halaman ini ukurannya berbeda semua. Pilih yang paling mirip dengan dapur Anda sebagai titik awal.' },
        { nama: 'Pintu dan toko', teks: 'Ada sepasang pintu HPL di Kebon Agung dan satu outlet toko roti di Jalan Gito Gati.' },
      ],
    },
    faqs: [
      { q: 'Apakah bisa survei ke Sleman?', a: 'Bisa, dan gratis. Kirim lokasi serta foto ruangannya lewat WhatsApp, lalu kita atur waktunya.' },
      { q: 'Saya punya villa di Sleman, apakah bisa satu paket?', a: 'Bisa. Di Palagan kami pernah mengerjakan kamar utama villa, paket kamar minimalis, lemari, dan ruang keluarga semi terbuka.' },
      { q: 'Dapur saya hanya satu sisi, ada contohnya?', a: 'Ada. Lihat dapur segaris abu tua di Wedomartani di daftar proyek halaman ini.' },
    ],
  },
  {
    slug: 'kulon-progo',
    nama: 'Kulon Progo',
    title: 'Kitchen Set Kulon Progo & Wates, Custom | REF Furniture',
    description: `Kitchen set dan interior custom di Kulon Progo. Workshop kami di sebelah barat bandara YIA. Lihat ${n(['Kulon Progo'])} proyek di Wates, Panjatan, dan sekitarnya. Survei gratis.`,
    h1: 'Kitchen set & interior custom di Kulon Progo',
    pembuka: [
      'Workshop kami bersebelahan dengan Kulon Progo, tepat di sebelah barat bandara YIA. Untuk rumah di Wates, Panjatan, atau Temon, kami termasuk tetangga.',
      'Tiga dapur di halaman ini punya warna yang berbeda jauh: biru tua dan putih di Wates, putih polos penuh laci di Panjatan, dan hijau tua dengan dinding motif marmer cokelat.',
    ],
    foto: [{ slug: 'dapur-hijau-kulon-progo', n: 1 }, { slug: 'meja-kafe-kulon-progo', n: 1 }],
    lokasi: ['Kulon Progo'],
    catatan: {
      judul: 'Untuk rumah dan usaha di sekitar YIA',
      isi: [
        { nama: 'Dekat dengan workshop', teks: 'Anda bisa melihat contoh bahan dan proses produksinya. Kabari dulu lewat WhatsApp sebelum datang.' },
        { nama: 'Usaha yang baru buka', teks: 'Kami pernah mengerjakan barbershop hitam putih dan meja kafe di dalam bangunan joglo.' },
        { nama: 'Dapur dengan warna berani', teks: 'Biru tua dan hijau tua tetap nyaman dilihat kalau diimbangi meja terang dan lampu di bawah kabinet.' },
      ],
    },
    contoh: {
      judul: 'Contoh pekerjaan kami di Kulon Progo',
      isi: [
        { slug: 'dapur-biru-wates', n: 1, nama: 'Kitchen set di Wates', teks: 'Kabinetnya biru tua dan putih, dengan lampu di bawah kabinet atas supaya meja kerja terang. Rak piringnya memakai pintu kaca.' },
        { slug: 'dapur-panjatan', n: 1, nama: 'Kitchen set di Panjatan', teks: 'Dapur putih yang mengutamakan tempat simpan: laci bertingkat, rak piring tarik, dan rak khusus penanak nasi.' },
        { slug: 'barbershop-kulon-progo', n: 1, nama: 'Interior barbershop', teks: 'Cermin lengkung berlampu, meja kasir motif marmer, dan lantai kotak hitam putih dalam satu tema.' },
        { slug: 'meja-kafe-kulon-progo', n: 1, nama: 'Meja kasir kafe', teks: 'Meja kasir dan etalase bersudut lengkung, dibuat untuk kafe yang memakai bangunan joglo.' },
      ],
    },
    faqs: [
      { q: 'Di mana pesan kitchen set di Kulon Progo?', a: 'Bisa di REF Furniture. Workshop kami di sebelah barat bandara YIA, dan kami sudah mengerjakan dapur di Wates dan Panjatan. Konsultasi, survei, dan desain 3D gratis lewat WhatsApp 0857-2881-6703.' },
      { q: 'Berapa harga kitchen set di Kulon Progo?', a: 'Tergantung panjang dapur, bahan, dan isi kabinetnya. Kirim ukuran dan foto dapur lewat WhatsApp untuk minta perkiraan.' },
      { q: 'Apakah workshop-nya di Kulon Progo?', a: 'Tepatnya di Dadirejo, Bagelen, Purworejo, berbatasan dengan Kulon Progo di sebelah barat bandara YIA.' },
      { q: 'Apakah pernah mengerjakan kafe di Kulon Progo?', a: 'Pernah. Kami membuat meja kasir dan etalase bersudut lengkung untuk kafe di pendopo joglo.' },
      { q: 'Rak piring dan penanak nasi bisa dimasukkan ke kabinet?', a: 'Bisa. Dapur di Panjatan punya rak piring tarik dan rak khusus penanak nasi.' },
    ],
  },
  {
    slug: 'bantul',
    nama: 'Bantul',
    title: 'Kitchen Set & Lemari Custom Bantul | REF Furniture',
    description: 'Kitchen set, lemari, dan interior custom di Bantul, termasuk untuk ruang kecil. Lihat proyek kami di Sedayu, Pleret, dan Nitipuran. Konsultasi dan survei gratis.',
    h1: 'Kitchen set & lemari custom di Bantul',
    pembuka: [
      'Tiga proyek kami di Bantul punya kesamaan: ruangnya tidak besar, tapi semua sudutnya terpakai.',
      'Dapur di Sedayu panjangnya hanya 2 meter dan tetap punya rak botol serta laci bertingkat. Lemari di Nitipuran berukuran 2 x 3 m sampai plafon dengan cermin di tengah. Lemari di Pleret memakai pintu geser supaya tidak memakan tempat.',
    ],
    foto: [{ slug: 'dapur-segaris-sedayu', n: 1 }, { slug: 'lemari-nitipuran', n: 1 }],
    lokasi: ['Bantul'],
    catatan: {
      judul: 'Kalau ruangnya terbatas',
      isi: [
        { nama: 'Pakai tinggi dinding', teks: 'Kabinet sampai plafon menambah tempat simpan tanpa mengurangi lantai.' },
        { nama: 'Pilih pintu geser', teks: 'Lemari tetap bisa dibuka penuh walau jaraknya dekat dengan ranjang.' },
        { nama: 'Satu garis sudah cukup', teks: 'Dapur 2 meter masih muat kompor, wastafel, laci, dan rak botol kalau susunannya diatur dari awal.' },
      ],
    },
    faqs: [
      { q: 'Apakah melayani semua kecamatan di Bantul?', a: 'Kami melayani Jogja dan sekitarnya, termasuk Bantul. Proyek yang tercatat ada di Sedayu, Pleret, dan Nitipuran. Kirim lokasi Anda lewat WhatsApp untuk memastikan.' },
      { q: 'Apakah bisa untuk rumah subsidi atau rumah kecil?', a: 'Bisa. Semua dibuat sesuai ukuran, jadi dapur 2 meter atau kamar sempit pun bisa dirancang.' },
      { q: 'Bagaimana kalau saya belum tahu ukurannya?', a: 'Kirim foto ruangnya dulu. Pengukuran yang tepat dilakukan saat survei, dan surveinya gratis.' },
    ],
  },
];

export const hrefArea = (slug: string) => `/area/${slug}`;
