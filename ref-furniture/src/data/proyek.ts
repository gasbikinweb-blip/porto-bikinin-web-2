// Isi website REF Furniture. Sumber: foto dan caption Instagram @ref.interiorjogja (Jun 2025 sampai Des 2026).
// Tidak ada harga, testimoni, atau angka karangan. Lokasi dan ukuran hanya ditulis bila ada di caption.
import ukuran from './ukuran-foto.json';

export const kategori = [
  { id: 'dapur', label: 'Dapur' },
  { id: 'lemari', label: 'Lemari' },
  { id: 'kamar', label: 'Kamar tidur' },
  { id: 'keluarga', label: 'Ruang keluarga' },
  { id: 'usaha', label: 'Tempat usaha' },
  { id: 'lainnya', label: 'Pintu & lainnya' },
] as const;
export type Kategori = (typeof kategori)[number]['id'];

type Isi = { slug: keyof typeof ukuran; nama: string; kat: Kategori; teks: string; lokasi?: string; ukuran?: string; desain?: true };
export type Foto = { src: string; kecil: string; w: number; h: number; alt: string; desain: boolean };
export type Proyek = Omit<Isi, 'desain'> & { foto: Foto[] };

const isi: Isi[] = [
  { slug: 'dapur-hitam-rejodani', nama: 'Dapur Hitam Letter L', kat: 'dapur', lokasi: 'Sleman', desain: true, teks: 'Kabinet hitam dari bawah sampai plafon, dipadu meja dan dinding batu bercorak cokelat. Sudutnya tetap terpakai untuk rak.' },
  { slug: 'dapur-japandi-cangkrep', nama: 'Dapur Japandi dengan Mini Bar', kat: 'dapur', lokasi: 'Cangkrep Lor, Purworejo', teks: 'Warna kayu dan putih, dengan mini bar yang memisahkan dapur dari ruang sebelahnya.' },
  { slug: 'kamar-utama-palagan', nama: 'Kamar Utama Villa Palagan', kat: 'kamar', lokasi: 'Palagan, Sleman', desain: true, teks: 'Panel marmer di belakang ranjang, rak lengkung berlampu, dan lemari putih setinggi dinding.' },
  { slug: 'lemari-wonosari', nama: 'Lemari Dinding Penuh', kat: 'lemari', lokasi: 'Wonosari, Gunungkidul', ukuran: '3 x 3 m', teks: 'Dari luar terlihat seperti panel kayu polos. Di dalamnya ada gantungan yang bisa ditarik turun, rak, dan laci.' },
  { slug: 'kedai-es-krim-magelang', nama: 'Kedai Es Krim & Kopi', kat: 'usaha', lokasi: 'Mertoyudan, Magelang', desain: true, teks: 'Meja kasir melengkung, dinding motif wafel, dan tempat duduk biru dalam satu tema.' },
  { slug: 'lemari-bawah-tangga', nama: 'Rak Rahasia Bawah Tangga', kat: 'lemari', teks: 'Saat tertutup jadi rak buku. Saat ditarik ada rak sepatu dan gudang di belakangnya.' },
  { slug: 'dapur-jalan-kaliurang', nama: 'Dapur Krem dengan Island', kat: 'dapur', lokasi: 'Jalan Kaliurang, Yogyakarta', teks: 'Kabinet krem dan kayu tua, lampu di bawah kabinet atas, dan rak piring yang tersembunyi.' },
  { slug: 'backdrop-lemari-kaca', nama: 'Backdrop TV dengan Lemari Kaca', kat: 'keluarga', teks: 'Panel marmer terang diapit lemari kaca berlampu untuk pajangan keluarga.' },
  { slug: 'kamar-hijau-marmer', nama: 'Kamar Hijau dan Marmer', kat: 'kamar', teks: 'Panel kayu, marmer, dan hijau lembut. Meja rias, rak sudut, dan lemari menyatu dalam satu garis.' },
  { slug: 'barbershop-kulon-progo', nama: 'Barbershop Hitam Putih', kat: 'usaha', lokasi: 'Kulon Progo', desain: true, teks: 'Cermin lengkung berlampu, meja kasir marmer, dan lantai kotak hitam putih.' },
  { slug: 'dapur-japandi-ruang-makan', nama: 'Dapur Japandi & Ruang Makan', kat: 'dapur', teks: 'Dapur dan meja makan dalam satu ruang. Kulkas, oven, dan dispenser punya tempatnya sendiri.' },
  { slug: 'meja-rias-cangkrep', nama: 'Meja Rias Berlampu', kat: 'kamar', lokasi: 'Cangkrep, Purworejo', teks: 'Cermin dengan lampu keliling, rak kecil di kiri, dan lemari kaca di kanan.' },
  { slug: 'toko-kacamata-magelang', nama: 'Toko Kacamata', kat: 'usaha', lokasi: 'Magelang', desain: true, teks: 'Meja tengah melengkung, etalase kaca, dan rak dinding berlampu untuk memajang kacamata.' },
  { slug: 'backdrop-batu-alam', nama: 'Backdrop TV Batu Alam', kat: 'keluarga', teks: 'Dinding tekstur batu, panel kayu, dan lampu hangat dari atas.' },
  { slug: 'dapur-abu-marmer', nama: 'Dapur Abu dan Marmer Emas', kat: 'dapur', teks: 'Kabinet abu bertekstur dengan dinding marmer keemasan yang diterangi lampu.' },
  { slug: 'dapur-bawah-tangga', nama: 'Dapur di Samping Tangga', kat: 'dapur', teks: 'Kabinet dua warna yang mengikuti bentuk tangga, lengkap dengan tempat kulkas.' },
  { slug: 'dapur-segaris-sedayu', nama: 'Dapur Segaris', kat: 'dapur', lokasi: 'Sedayu, Bantul', ukuran: 'Panjang 2 m', teks: 'Untuk dapur kecil. Ada rak botol dan laci bertingkat, tanpa memakan tempat.' },
  { slug: 'dapur-panjatan', nama: 'Dapur Putih Banyak Laci', kat: 'dapur', lokasi: 'Panjatan, Kulon Progo', teks: 'Laci bertingkat, rak piring tarik, dan rak khusus untuk penanak nasi.' },
  { slug: 'dapur-sudut-sleman', nama: 'Dapur Sudut Abu dan Kayu', kat: 'dapur', lokasi: 'Sleman', teks: 'Bentuk L yang ringkas dengan rak terbuka di pertemuan dua dinding.' },
  { slug: 'dapur-wonosari', nama: 'Dapur Cokelat Tua', kat: 'dapur', lokasi: 'Wonosari, Gunungkidul', teks: 'Kabinet cokelat tua dan krem dengan meja hitam, termasuk rumah untuk kulkas dan dispenser.' },
  { slug: 'dapur-kayu-abu', nama: 'Dapur Kayu dan Batu Abu', kat: 'dapur', teks: 'Lemari penyimpanan tinggi, tempat kulkas, dan rak piring tarik di bawah meja.' },
  { slug: 'dapur-hijau-pvc', nama: 'Dapur Hijau PVC Board', kat: 'dapur', teks: 'Memakai PVC board yang tahan air, dengan laci bertingkat di sisi kiri.' },
  { slug: 'dapur-mini-pvc', nama: 'Dapur Mini PVC Board', kat: 'dapur', ukuran: 'Panjang 1,8 m', teks: 'PVC board 18 mm dengan meja Toughtop dari Aica. Cocok untuk dapur kecil.' },
  { slug: 'minibar-sleman', nama: 'Mini Bar Abu', kat: 'dapur', lokasi: 'Sleman', teks: 'Meja bar bermotif marmer dengan rak samping, menghadap taman batu di belakang rumah.' },
  { slug: 'lemari-geser-cangkrep', nama: 'Lemari Pintu Geser', kat: 'lemari', lokasi: 'Cangkrep, Purworejo', ukuran: '3,3 x 2,4 m', teks: 'Pintu geser selebar dinding, jadi tidak butuh ruang untuk membuka daun pintu.' },
  { slug: 'lemari-palagan', nama: 'Lemari Putih Tinggi', kat: 'lemari', lokasi: 'Palagan, Yogyakarta', ukuran: '2,5 x 3,5 m', teks: 'Empat pintu dengan kabinet atas, rak lipatan, dan dua area gantungan.' },
  { slug: 'lemari-putih-tiga-pintu', nama: 'Lemari Putih Tiga Pintu', kat: 'lemari', teks: 'Putih dengan sisi kayu dan gagang hitam panjang. Di dalamnya ada gantungan, rak, dan laci.' },
  { slug: 'lemari-sudut-cermin', nama: 'Lemari Sudut dengan Cermin', kat: 'lemari', ukuran: '2 x 2 m', teks: 'Mengisi sudut kamar, dengan cermin tinggi di salah satu pintunya.' },
  { slug: 'lemari-ringkas', nama: 'Lemari Ringkas', kat: 'lemari', teks: 'Ukurannya tidak besar tapi muat banyak, termasuk rak tarik di bagian tengah.' },
  { slug: 'kamar-anak-ungu', nama: 'Kamar Anak Ungu', kat: 'kamar', teks: 'Meja belajar, lemari, dan panel dinding berwarna ungu supaya anak betah belajar.' },
  { slug: 'kamar-anak-biru', nama: 'Kamar Anak Biru', kat: 'kamar', teks: 'Pasangan kamar ungu: kamar kakaknya, dengan susunan serupa dalam warna biru.' },
  { slug: 'kamar-kost-palagan', nama: 'Kamar Kost Siap Huni', kat: 'kamar', lokasi: 'Palagan, Yogyakarta', teks: 'Dikerjakan untuk 4 kamar: dipan, meja, lemari, panel TV, dan dapur kecil.' },
  { slug: 'kamar-purworejo', nama: 'Kamar Abu Berlampu Dinding', kat: 'kamar', lokasi: 'Purworejo', teks: 'Panel abu di belakang ranjang dengan lampu di kedua sisi dan nakas gantung.' },
  { slug: 'backdrop-minimalis', nama: 'Backdrop TV Minimalis', kat: 'keluarga', teks: 'Panel krem bergaris hitam, kisi kayu, dan rak sudut berlampu.' },
  { slug: 'backdrop-rak-pajangan', nama: 'Backdrop TV dengan Rak Pajangan', kat: 'keluarga', teks: 'Rak berlampu di kedua sisi untuk koleksi, dengan panel marmer di tengah.' },
  { slug: 'backdrop-pintu-kamuflase', nama: 'Backdrop TV & Pintu Kamuflase', kat: 'keluarga', lokasi: 'Jalan Kaliurang, Yogyakarta', teks: 'Panel kayu gelap yang menyembunyikan pintu di dalamnya.' },
  { slug: 'partisi-kisi-kayu', nama: 'Partisi Kisi Kayu', kat: 'keluarga', teks: 'Memisahkan ruang tamu tanpa menutup cahaya, dengan rak kecil di sela kisinya.' },
  { slug: 'kantor-desa-sokoagung', nama: 'Kantor Pelayanan Desa Sokoagung', kat: 'usaha', lokasi: 'Desa Sokoagung', teks: 'Backdrop kayu dan marmer, meja pelayanan panjang, dan partisi bermotif potongan laser.' },
  { slug: 'butik-imogiri', nama: 'Butik Baju Pengantin', kat: 'usaha', lokasi: 'Jalan Imogiri Barat, Yogyakarta', teks: 'Rak gantung sepanjang dinding, etalase kaca, dan pintu depan melengkung.' },
  { slug: 'pintu-hpl-garis-hitam', nama: 'Pintu HPL Garis Hitam', kat: 'lainnya', teks: 'Motif kayu dengan garis hitam menyilang dan kusen hitam.' },
  { slug: 'pintu-hpl-gedongkuning', nama: 'Pintu HPL Polos', kat: 'lainnya', lokasi: 'Gedongkuning, Yogyakarta', teks: 'Pintu dan kusen HPL motif kayu terang, dipasang 3 unit.' },
  { slug: 'mihrab-mushola', nama: 'Mihrab Mushola', kat: 'lainnya', teks: 'Panel kayu dengan lengkung mihrab dan rak kecil di kedua sisinya.' },
  { slug: 'kabinet-wastafel', nama: 'Kabinet Wastafel', kat: 'lainnya', teks: 'Kabinet gantung di bawah wastafel, dengan cermin oval berlampu.' },
];

export const proyek: Proyek[] = isi.map(({ desain, ...p }) => {
  const semua = ukuran[p.slug];
  return {
    ...p,
    foto: semua.map(([w = 1200, h = 1500], i) => {
      const gambarDesain = Boolean(desain) && i === semua.length - 1;
      const src = `/foto/${p.slug}-${i + 1}`;
      const alt = gambarDesain ? `Gambar desain 3D ${p.nama}` : `${p.nama}${p.lokasi ? ` di ${p.lokasi}` : ''}, foto ${i + 1}`;
      return { src: `${src}.webp`, kecil: `${src}-kecil.webp`, w, h, alt, desain: gambarDesain };
    }),
  };
});

export function cari(slug: string): Proyek {
  const p = proyek.find((x) => x.slug === slug);
  if (!p) throw new Error(`Proyek tidak ditemukan: ${slug}`);
  return p;
}

export const jumlahFoto = proyek.reduce((n, p) => n + p.foto.length, 0);

/** Dari caption: fitur kitchen set yang bisa diminta */
export const fiturDapur = [
  'Laci dan rak sendok',
  'Rak piring',
  'Rak gas yang bisa ditarik',
  'Rak botol',
  'Laci di bawah wastafel',
  'Rak penanak nasi dan alat listrik',
  'Rak ambalan',
  'Rak bumbu',
  'Rak wajan tarik',
];
