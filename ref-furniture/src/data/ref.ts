// Isi website REF Furniture. Sumber: foto dan caption Instagram @ref.interiorjogja (Jun 2025 sampai Des 2026).
// Tidak ada harga, testimoni, atau angka karangan. Lokasi dan ukuran hanya ditulis bila ada di caption.
import sumber from '../../scripts/foto.json';

export type Media = { type: 'image' | 'video'; src: string; thumb: string; desain?: boolean };
export type HighlightItem = { type: 'image' | 'video'; src: string; poster: string; audio?: boolean };

export const site = {
  name: 'REF Furniture',
  short: 'REF',
  tagline: 'Furniture & interior custom',
  city: 'Bagelen, Purworejo',
  instagram: 'https://www.instagram.com/ref.interiorjogja/',
  igHandle: '@ref.interiorjogja',
  threads: 'https://www.threads.com/@ref.interiorjogja',
  // Alamat & titik dari Google Bisnis REF Furniture
  maps: 'https://share.google/4j2AyrA2ZdtdfoW8b',
} as const;

export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/proyek', label: 'Proyek' },
  { href: '/kontak', label: 'Cara pesan & kontak' },
] as const;

export type Category = 'dapur' | 'lemari' | 'kamar' | 'keluarga' | 'usaha' | 'pintu' | 'lainnya';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'dapur', label: 'Kitchen set' },
  { id: 'lemari', label: 'Lemari' },
  { id: 'kamar', label: 'Kamar tidur' },
  { id: 'keluarga', label: 'Backdrop TV & partisi' },
  { id: 'usaha', label: 'Tempat usaha' },
  { id: 'pintu', label: 'Pintu' },
  { id: 'lainnya', label: 'Mihrab, panel & lainnya' },
];

export const labelKategori = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<Category | 'semua', string>;

type Isi = { slug: keyof typeof sumber; nama: string; kat: Category; teks: string; lokasi?: string; ukuran?: string; desain?: true };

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
  { slug: 'pintu-hpl-garis-hitam', nama: 'Pintu HPL Garis Hitam', kat: 'pintu', teks: 'Motif kayu dengan garis hitam menyilang dan kusen hitam.' },
  { slug: 'pintu-hpl-gedongkuning', nama: 'Pintu HPL Polos', kat: 'pintu', lokasi: 'Gedongkuning, Yogyakarta', teks: 'Pintu dan kusen HPL motif kayu terang, dipasang 3 unit.' },
  { slug: 'mihrab-mushola', nama: 'Mihrab Mushola', kat: 'lainnya', teks: 'Panel kayu dengan lengkung mihrab dan rak kecil di kedua sisinya.' },
  { slug: 'kabinet-wastafel', nama: 'Kabinet Wastafel', kat: 'lainnya', teks: 'Kabinet gantung di bawah wastafel, dengan cermin oval berlampu.' },
  // Tambahan dari postingan dan sorotan Instagram (Des 2026)
  { slug: 'pintu-kupu-tarung', nama: 'Pintu Kupu Tarung HPL', kat: 'pintu', teks: 'Dua daun pintu HPL cokelat tua dengan garis logam tipis dan gagang panjang, untuk pintu depan rumah.' },
  { slug: 'pintu-hpl-kebon-agung', nama: 'Sepasang Pintu HPL Cokelat', kat: 'pintu', lokasi: 'Kebon Agung, Sleman', teks: 'Dua pintu motif kayu cokelat dengan gagang hitam, dipasang di dinding semen dan dinding cat.' },
  { slug: 'pintu-kamar-mandi-cokelat', nama: 'Pintu HPL Cokelat Tua', kat: 'pintu', teks: 'Pintu satu daun warna cokelat tua dengan garis logam mendatar.' },
  { slug: 'pintu-hpl-kaca', nama: 'Pintu HPL dengan Kaca', kat: 'pintu', lokasi: 'Yogyakarta', teks: 'Pintu dan kusen HPL dengan kaca kecil di tengahnya, jadi isi ruangan tetap terlihat. Dipasang 3 unit.' },
  { slug: 'pintu-hpl-kusen-aluminium', nama: 'Pintu HPL Kusen Aluminium', kat: 'pintu', teks: 'Motif kayu dengan garis tipis, dipadu kusen aluminium hitam. Dipasang 2 unit.' },
  { slug: 'pintu-geser-partisi', nama: 'Pintu Geser Kayu Gelap', kat: 'pintu', teks: 'Partisi motif kayu gelap dengan pintu geser. Saat ditutup, ruang di belakangnya tidak terlihat dari dapur.' },
  { slug: 'dapur-bagelen', nama: 'Dapur Letter L Cokelat', kat: 'dapur', lokasi: 'Bagelen, Purworejo', teks: 'Kabinet bawah cokelat dengan meja hitam. Ada laci besar, rak botol tarik, dan lemari sudut.' },
  { slug: 'dapur-island-kayu', nama: 'Dapur Abu dan Kayu dengan Island', kat: 'dapur', lokasi: 'Yogyakarta', ukuran: 'Lahan 2 x 3 m', teks: 'Kabinet sampai plafon, kulkas yang masuk ke dalam lemari, dan island berkisi kayu di tengah.' },
  { slug: 'dapur-biru-wates', nama: 'Dapur Biru Tua dan Putih', kat: 'dapur', lokasi: 'Wates, Kulon Progo', teks: 'Biru tua dan putih dengan lampu di bawah kabinet atas dan rak piring berpintu kaca.' },
  { slug: 'dapur-hijau-kulon-progo', nama: 'Dapur Hijau Tua', kat: 'dapur', lokasi: 'Kulon Progo', teks: 'Kabinet hijau tua sepanjang dinding, dinding motif marmer cokelat, dan lemari kaca kecil di atas.' },
  { slug: 'dapur-kayu-jendela', nama: 'Dapur Kayu dengan Jendela Panjang', kat: 'dapur', teks: 'Kabinet kayu dan putih, dengan jendela memanjang tepat di atas meja supaya dapur terang.' },
  { slug: 'dapur-segaris-wedomartani', nama: 'Dapur Segaris Abu Tua', kat: 'dapur', lokasi: 'Wedomartani, Sleman', teks: 'Kabinet abu tua sepanjang satu dinding dengan meja hitam dan lampu di bawah kabinet atas.' },
  { slug: 'dapur-kayu-hitam', nama: 'Dapur Kayu dan Hitam', kat: 'dapur', teks: 'Kabinet kayu sampai plafon dengan lis hitam di tengah, meja hitam, dan rumah untuk kulkas.' },
  { slug: 'dapur-abu-segaris-lampu', nama: 'Dapur Abu Berlampu', kat: 'dapur', teks: 'Kabinet abu dengan dinding bata putih dan lampu hangat di bawah kabinet atas.' },
  { slug: 'dapur-kayu-rak-terbuka', nama: 'Dapur Kayu dengan Rak Terbuka', kat: 'dapur', desain: true, teks: 'Rak terbuka di kiri, kabinet abu di kanan, dan kabinet bawah motif kayu. Gambar desain ada di foto terakhir.' },
  { slug: 'dapur-putih-lis-kayu', nama: 'Dapur Putih Lis Kayu', kat: 'dapur', teks: 'Kabinet putih dibingkai lis kayu kemerahan, dengan meja hitam dan dinding motif marmer.' },
  { slug: 'dapur-lemari-kulkas', nama: 'Dapur dengan Lemari Kulkas', kat: 'dapur', teks: 'Kulkas, dispenser, penanak nasi, dan penggoreng punya raknya sendiri di satu lemari tinggi.' },
  { slug: 'dapur-meja-bar-marmer', nama: 'Dapur dengan Meja Bar', kat: 'dapur', teks: 'Kabinet kayu muda dengan meja yang memanjang ke depan sebagai meja bar.' },
  { slug: 'dapur-motif-tegel', nama: 'Dapur Dinding Motif Tegel', kat: 'dapur', teks: 'Kabinet krem dan kayu dengan dinding motif tegel yang diterangi lampu kuning.' },
  { slug: 'dapur-sudut-kayu-putih', nama: 'Dapur Sudut Kayu', kat: 'dapur', teks: 'Kabinet kayu dengan bagian dalam putih, rak botol tarik, dan rak gantung di sisi kanan.' },
  { slug: 'dapur-kayu-lantai-putih', nama: 'Dapur Letter L Motif Kayu', kat: 'dapur', teks: 'Kabinet atas dan bawah motif kayu mengikuti meja dapur yang sudah ada.' },
  { slug: 'dapur-mini-kulkas', nama: 'Dapur Ringkas dengan Tempat Kulkas', kat: 'dapur', teks: 'Kabinet kayu di atas, abu di bawah, dan rumah kulkas di sampingnya. Pas untuk satu dinding pendek.' },
  { slug: 'dapur-minibar-krem', nama: 'Dapur dengan Mini Bar Krem', kat: 'dapur', teks: 'Mini bar krem dengan meja hitam memisahkan dapur dari ruang di depannya.' },
  { slug: 'dapur-bawah-tangga-kaca', nama: 'Dapur di Bawah Tangga', kat: 'dapur', teks: 'Ruang di bawah tangga dipakai untuk kulkas, dispenser, microwave, dan lemari simpan.' },
  { slug: 'dapur-kabinet-bawah-cokelat', nama: 'Kabinet Bawah Cokelat Tua', kat: 'dapur', teks: 'Kabinet bawah saja, memakai meja dapur yang sudah ada. Pilihan untuk dana yang lebih hemat.' },
  { slug: 'dapur-kabinet-bawah-putih', nama: 'Kabinet Bawah Putih', kat: 'dapur', teks: 'Pintu dan laci putih untuk meja dapur hitam yang sudah ada.' },
  { slug: 'dapur-kabinet-bawah-u', nama: 'Kabinet Bawah Bentuk U', kat: 'dapur', teks: 'Kabinet abu di tiga sisi ruangan, untuk dapur yang butuh meja panjang.' },
  { slug: 'dapur-mini-kayu', nama: 'Dapur Mini Motif Kayu', kat: 'dapur', teks: 'Kabinet bawah motif kayu dengan laci bertingkat dan rak piring tarik.' },
  { slug: 'lemari-minimalis-28', nama: 'Lemari Minimalis Tinggi', kat: 'lemari', ukuran: '1,4 x 2,8 m', teks: 'Pintu krem dengan bingkai cokelat, rak dan gantungan di dalam, serta celah terbuka di sisi kiri.' },
  { slug: 'lemari-geser-cermin', nama: 'Lemari Geser Cermin', kat: 'lemari', teks: 'Untuk kamar sempit: rak lipatan, gantungan, dan laci di balik pintu geser bercermin.' },
  { slug: 'lemari-nitipuran', nama: 'Lemari dengan Cermin Tengah', kat: 'lemari', lokasi: 'Nitipuran, Bantul', ukuran: '2 x 3 m', teks: 'Motif kayu muda sampai plafon, dengan cermin dan tiga laci di bagian tengah.' },
  { slug: 'lemari-meja-rias', nama: 'Lemari dan Meja Rias Menyatu', kat: 'lemari', teks: 'Lemari pintu geser dan meja rias dalam satu susunan, cocok untuk kamar kecil.' },
  { slug: 'lemari-rak-samping', nama: 'Lemari Putih dengan Rak Samping', kat: 'lemari', lokasi: 'Kota Yogyakarta', ukuran: '2 x 2,4 m', teks: 'Pintu putih dengan satu rak terbuka motif kayu di sisi kanan.' },
  { slug: 'lemari-meja-samping', nama: 'Lemari Putih dan Meja Samping', kat: 'lemari', ukuran: '2 x 3,2 m', teks: 'Lemari putih setinggi plafon yang menyambung ke meja kecil di sampingnya.' },
  { slug: 'lemari-lis-emas', nama: 'Lemari Sudut Lis Emas', kat: 'lemari', teks: 'Lemari putih dengan lis emas, menyambung ke meja di sudut kamar.' },
  { slug: 'lemari-plafon-kaca', nama: 'Lemari Penuh dengan Pintu Kaca', kat: 'lemari', teks: 'Motif kayu dari lantai sampai plafon, dengan pintu kaca dan rak terbuka di kedua sisi.' },
  { slug: 'lemari-240', nama: 'Lemari Motif Kayu Polos', kat: 'lemari', ukuran: '2,4 x 2,4 m', teks: 'Tanpa gagang, jadi terlihat rata saat tertutup. Di dalamnya ada gantungan dan rak.' },
  { slug: 'lemari-pleret', nama: 'Lemari Geser Tinggi', kat: 'lemari', lokasi: 'Pleret, Bantul', teks: 'Pintu geser dengan rak, gantungan, dan ruang simpan sampai plafon.' },
  { slug: 'lemari-rak-laci-terbuka', nama: 'Lemari dengan Rak dan Laci Terbuka', kat: 'lemari', teks: 'Empat pintu putih, ditambah rak terbuka dan laci motif kayu di sisi kanan.' },
  { slug: 'lemari-anak-putih', nama: 'Lemari Putih Dua Pintu', kat: 'lemari', teks: 'Sudut membulat, gagang emas kecil, dan satu laci panjang di bawah.' },
  { slug: 'lemari-cermin-klasik', nama: 'Lemari Kayu Cermin Tengah', kat: 'lemari', teks: 'Lemari selebar dinding dengan dua cermin dan tiga laci di tengah.' },
  { slug: 'kamar-villa-kayu', nama: 'Kamar Villa Panel Kayu', kat: 'kamar', teks: 'Panel kayu di belakang ranjang, meja kerja, cermin, dan bangku di bawah jendela.' },
  { slug: 'kamar-villa-jendela', nama: 'Kamar Villa Bangku Jendela', kat: 'kamar', teks: 'Bangku berlaci di sepanjang jendela, lemari bercermin, dan meja kerja di satu sisi.' },
  { slug: 'kamar-paket-palagan', nama: 'Paket Kamar Minimalis', kat: 'kamar', lokasi: 'Palagan, Sleman', ukuran: 'Dipan 160 x 200 cm', teks: 'Dipan berlaci dengan nakas dan lemari kecil. Sandaran ranjangnya berlapis kain.' },
  { slug: 'kamar-kontemporer', nama: 'Kamar Panel dan Rak Berlampu', kat: 'kamar', teks: 'Panel dinding bergaris hitam, rak sudut berlampu, dan nakas motif kayu.' },
  { slug: 'kamar-panel-gelap', nama: 'Kamar Panel Abu dan Kayu Gelap', kat: 'kamar', teks: 'Dinding berpanel abu, aksen kayu gelap, meja rias, dan nakas gantung.' },
  { slug: 'kamar-dinding-lampu', nama: 'Kamar dengan Lampu Dinding', kat: 'kamar', teks: 'Panel kayu dan marmer gelap di belakang ranjang, dengan lampu di plafon dan dinding.' },
  { slug: 'kamar-dua-sandaran', nama: 'Dua Kamar Sandaran Berlampu', kat: 'kamar', teks: 'Dua kamar dengan susunan serupa: dipan, nakas gantung, dan lampu di balik sandaran.' },
  { slug: 'kamar-anak-dipan-tarik', nama: 'Kamar Anak Dipan Tarik', kat: 'kamar', teks: 'Di bawah ranjang ada kasur kedua yang bisa ditarik, menyatu dengan meja belajar.' },
  { slug: 'kamar-kerja-rak-lampu', nama: 'Kamar dengan Rak Lampu Kuning', kat: 'kamar', lokasi: 'Yogyakarta', ukuran: '3 x 3,5 m', teks: 'Lemari putih, rak sudut berlampu, meja kerja, dan panel TV dalam satu kamar.' },
  { slug: 'kamar-kost-19', nama: 'Kamar Kost 19 Unit', kat: 'kamar', lokasi: 'Yogyakarta', teks: 'Dikerjakan untuk 19 kamar kost: dipan, meja, dan lemari dengan warna yang seragam.' },
  { slug: 'meja-rias-kayu-lampu', nama: 'Meja Rias Kayu Berlampu', kat: 'kamar', teks: 'Cermin tinggi dengan lampu keliling, laci di kanan, dan kabinet sampai atas.' },
  { slug: 'backdrop-purworejo', nama: 'Backdrop TV Rak Tinggi', kat: 'keluarga', lokasi: 'Purworejo', teks: 'Panel marmer dan kisi kayu, dengan rak berlampu setinggi dinding di sisi kanan.' },
  { slug: 'backdrop-marmer-lis-emas', nama: 'Backdrop TV Marmer Lis Emas', kat: 'keluarga', teks: 'Marmer putih bergaris emas, rak pajangan berlampu, dan kabinet gantung bersudut lengkung.' },
  { slug: 'backdrop-rak-lampu', nama: 'Backdrop TV Rak Lampu', kat: 'keluarga', teks: 'Panel krem bergaris hitam dengan rak kecil berlampu dan kabinet gantung.' },
  { slug: 'backdrop-dinding-tinggi', nama: 'Backdrop TV Dinding Tinggi', kat: 'keluarga', teks: 'Panel gelap sampai plafon tinggi, marmer di tengah, dan rak berlampu di sisi kanan.' },
  { slug: 'backdrop-marmer-kisi', nama: 'Backdrop TV Marmer dan Kisi', kat: 'keluarga', teks: 'Panel marmer dibingkai kisi kayu, dengan lampu di belakang dan di bawah kabinet.' },
  { slug: 'backdrop-putih-kayu', nama: 'Backdrop TV Putih dan Kayu', kat: 'keluarga', desain: true, teks: 'Lemari kaca, rak gantung, dan panel marmer. Gambar desain ada di foto terakhir.' },
  { slug: 'backdrop-kisi-lampu-bawah', nama: 'Backdrop TV Kabinet Gantung', kat: 'keluarga', teks: 'Kisi kayu di kiri, rak di kanan, dan kabinet gantung dengan lampu di bawahnya.' },
  { slug: 'backdrop-chevron', nama: 'Backdrop TV Motif Tulang Ikan', kat: 'keluarga', teks: 'Marmer di tengah, kisi di kiri, dan panel kayu motif tulang ikan di kanan.' },
  { slug: 'backdrop-kayu-merah', nama: 'Backdrop TV Kayu Merah', kat: 'keluarga', teks: 'Panel kayu kemerahan dengan garis emas di atasnya dan rak tinggi di samping.' },
  { slug: 'backdrop-sudut-ruang', nama: 'Backdrop TV Selebar Ruang', kat: 'keluarga', teks: 'Kabinet memanjang mengikuti sudut ruang keluarga, dengan kisi kayu berlampu.' },
  { slug: 'backdrop-rak-gantung', nama: 'Rak Gantung dan Kabinet TV', kat: 'keluarga', teks: 'Pilihan ringkas: dua rak gantung dan satu kabinet TV motif kayu.' },
  { slug: 'ruang-semi-outdoor-palagan', nama: 'Ruang Keluarga Semi Terbuka', kat: 'keluarga', lokasi: 'Palagan, Yogyakarta', teks: 'Dinding berpanel, plafon kayu, rak, dan bangku kecil di ruang yang menghadap ke luar.' },
  { slug: 'kantor-desa-grabag', nama: 'Meja Pelayanan Kantor Desa', kat: 'usaha', lokasi: 'Grabag, Purworejo', teks: 'Meja resepsionis bersudut lengkung dengan backdrop kayu dan krem.' },
  { slug: 'meja-kafe-kulon-progo', nama: 'Meja Kafe di Pendopo', kat: 'usaha', lokasi: 'Kulon Progo', teks: 'Meja kasir dan etalase bersudut lengkung untuk kafe di bangunan joglo.' },
  { slug: 'rak-toko-parfum', nama: 'Rak Toko Parfum', kat: 'usaha', lokasi: 'Purworejo', teks: 'Rak pajangan berlampu dengan kabinet tertutup di bagian bawah.' },
  { slug: 'resepsionis-lengkung', nama: 'Meja Resepsionis Lengkung', kat: 'usaha', teks: 'Meja kisi kayu dengan marmer putih, panel lengkung di belakangnya, dan ruang tunggu.' },
  { slug: 'toko-roti-sleman', nama: 'Outlet Toko Roti', kat: 'usaha', lokasi: 'Jalan Gito Gati, Sleman', teks: 'Rak pajangan di kedua sisi dan meja kasir di tengah, terlihat jelas dari pintu kaca.' },
  { slug: 'mihrab-marmer', nama: 'Mihrab Marmer Berlampu', kat: 'lainnya', teks: 'Lengkung marmer dengan lampu keliling dan ukiran emas di kedua sisinya.' },
  { slug: 'panel-tangga', nama: 'Panel Dinding Tangga', kat: 'lainnya', teks: 'Dinding tangga dilapis panel krem bergaris hitam dan kisi kayu di bordes.' },
  { slug: 'wall-moulding-ruang-makan', nama: 'Wall Moulding Ruang Makan', kat: 'lainnya', teks: 'Bingkai dinding PVC putih dengan kaca bevel di tengahnya.' },
  { slug: 'wall-moulding-ruang-tamu', nama: 'Wall Moulding Putih', kat: 'lainnya', teks: 'Bingkai dinding putih di sekeliling ruangan, mengikuti posisi jendela.' },
  { slug: 'kabinet-kisi-ruang-musik', nama: 'Kabinet dan Panel Kisi', kat: 'lainnya', teks: 'Kabinet pendek motif kayu dengan panel kisi tinggi di sampingnya.' },
];

export type ProductFull = {
  slug: string;
  name: string;
  category: Category;
  text: string;
  /** Lokasi atau ukuran, tampil di bawah nama kartu */
  note: string;
  specs: { label: string; value: string }[];
  media: Media[];
  link: string;
};

export const products: ProductFull[] = isi.map((p) => {
  const asal = sumber[p.slug];
  // Nama folder sumber: <tanggal>_<kode post>/<nomor> atau sorotan_<nama>_<id>/<nomor>
  const folder = asal[0]?.split('/')[0] ?? '';
  const sorotanId = /^sorotan_.*_(\d+)$/.exec(folder)?.[1];
  const kode = folder.slice(11);
  return {
    slug: p.slug,
    name: p.nama,
    category: p.kat,
    text: p.teks,
    note: p.lokasi ?? p.ukuran ?? '',
    specs: [
      ...(p.lokasi ? [{ label: 'Lokasi', value: p.lokasi }] : []),
      ...(p.ukuran ? [{ label: 'Ukuran', value: p.ukuran }] : []),
      { label: 'Custom', value: 'Ukuran, warna, bahan, dan model' },
    ],
    media: asal.map((_, i) => ({
      type: 'image',
      src: `/foto/${p.slug}-${i + 1}.webp`,
      thumb: `/foto/${p.slug}-${i + 1}-kecil.webp`,
      desain: Boolean(p.desain) && i === asal.length - 1,
    })),
    link: sorotanId ? `https://www.instagram.com/stories/highlights/${sorotanId}/` : kode ? `https://www.instagram.com/p/${kode}/` : site.instagram,
  };
});

export const jumlahFoto = products.reduce((n, p) => n + p.media.length, 0);

/** Foto proyek untuk galeri; urutan foto mulai dari 1 */
const foto = (slug: Isi['slug'], ...urutan: number[]): HighlightItem[] =>
  urutan.map((n) => ({ type: 'image', src: `/foto/${slug}-${n}.webp`, poster: `/foto/${slug}-${n}-kecil.webp` }));
const video = (n: string): HighlightItem => ({ type: 'video', src: `/workshop/${n}.mp4`, poster: `/workshop/${n}.webp` });

type Story = { slug: string; name: string; title: string; text: string; points: string[]; items: HighlightItem[] };

export const workshop: Story[] = [
  {
    slug: 'workshop',
    name: 'Workshop',
    title: 'Dirakit di workshop kami sendiri',
    text: 'Kabinet, lemari, dan panel dirakit di workshop sebelah barat bandara YIA sebelum dibawa ke lokasi pemasangan.',
    points: ['Rangka dan kabinet dirakit di workshop', 'Dilapisi HPL sesuai warna pilihan', 'Dibawa dan dipasang di tempat Anda'],
    items: [video('14'), { type: 'image', src: '/workshop/papan.webp', poster: '/workshop/papan.webp' }, video('09'), video('11'), video('06')],
  },
  {
    slug: 'isi-dapur',
    name: 'Isi kitchen set',
    title: 'Isi kitchen set bebas diminta',
    text: 'Fitur di dalam kitchen set bisa Anda pilih sesuai kebutuhan, tanpa tambahan biaya.',
    points: ['Laci sendok, rak piring, dan rak botol', 'Rak gas dan rak bumbu yang bisa ditarik', 'Laci bawah wastafel dan rak alat listrik'],
    items: [...foto('dapur-hitam-rejodani', 3), ...foto('dapur-panjatan', 2, 3), ...foto('dapur-hitam-rejodani', 4), ...foto('dapur-segaris-sedayu', 3), ...foto('dapur-kayu-abu', 3), ...foto('dapur-hijau-pvc', 2)],
  },
];

export const sorotan: Story[] = [
  {
    slug: 'desain-3d',
    name: 'Desain 3D',
    title: 'Dari gambar desain ke hasil jadi',
    text: 'Desain 3D dibuatkan gratis, jadi Anda bisa menilai warna dan susunannya sebelum produksi. Setiap gambar desain diikuti foto hasil jadinya.',
    points: ['Desain 3D gratis', 'Warna dan bahan bisa diganti sebelum dibuat'],
    items: [...foto('dapur-hitam-rejodani', 5, 1), ...foto('kamar-utama-palagan', 5, 1), ...foto('barbershop-kulon-progo', 4, 1), ...foto('toko-kacamata-magelang', 3, 1), ...foto('kedai-es-krim-magelang', 3, 1)],
  },
  {
    slug: 'dapur-kecil',
    name: 'Dapur kecil',
    title: 'Dapur kecil tetap lega',
    text: 'Dapur segaris sepanjang 1,8 sampai 2 meter dan dapur sudut untuk ruang terbatas.',
    points: ['Ukuran mengikuti ruang yang ada', 'PVC board tahan air untuk area basah'],
    items: [...foto('dapur-segaris-sedayu', 1, 2), ...foto('dapur-mini-pvc', 1, 2), ...foto('dapur-sudut-sleman', 1, 2)],
  },
  {
    slug: 'kamar-anak',
    name: 'Kamar anak',
    title: 'Kamar kakak dan adik, serasi beda warna',
    text: 'Dua kamar dengan susunan serupa: meja belajar, lemari, dan panel dinding, satu ungu dan satu biru.',
    points: ['Meja belajar dan lemari jadi satu susunan', 'Warna sesuai kesukaan anak'],
    items: [...foto('kamar-anak-biru', 1), ...foto('kamar-anak-ungu', 1, 2), ...foto('kamar-anak-biru', 2)],
  },
  {
    slug: 'bawah-tangga',
    name: 'Bawah tangga',
    title: 'Bawah tangga jadi berguna',
    text: 'Rak buku yang menyembunyikan rak sepatu dan gudang, serta dapur yang mengikuti bentuk tangga.',
    points: ['Memakai ruang yang biasanya kosong', 'Dibuat mengikuti kemiringan tangga'],
    items: [...foto('lemari-bawah-tangga', 1, 2), ...foto('dapur-bawah-tangga', 2, 1)],
  },
];

export const usaha = [
  { icon: 'home', title: 'Rumah & villa', text: 'Kitchen set, lemari, kamar, dan backdrop TV untuk hunian.' },
  { icon: 'cafe', title: 'Kafe & toko', text: 'Kedai, butik, barbershop, dan toko kacamata dalam satu konsep.' },
  { icon: 'hotel', title: 'Kamar kost', text: 'Dipan, lemari, meja, dan dapur kecil untuk beberapa kamar sekaligus.' },
  { icon: 'desain', title: 'Kantor', text: 'Meja pelayanan, backdrop, dan partisi untuk ruang publik.' },
] as const;

export const steps = [
  { title: 'Kirim referensi', text: 'Pilih proyek di website atau kirim foto model yang Anda suka.' },
  { title: 'Konsultasi & survei', text: 'Bahas ukuran dan kebutuhan lewat WhatsApp. Konsultasi dan survei gratis.' },
  { title: 'Desain 3D', text: 'Lihat gambarnya dulu, lalu pilih warna, bahan, dan isinya.' },
  { title: 'Produksi', text: 'Kabinet dirakit di workshop kami di Bagelen, Purworejo.' },
  { title: 'Pemasangan', text: 'Dibawa dan dipasang di rumah atau tempat usaha Anda.' },
] as const;

export const faqs = [
  { q: 'Apakah ukuran dan modelnya bisa custom?', a: 'Bisa. Ukuran, warna, bahan, dan isi kabinet mengikuti ruang dan kebutuhan Anda.' },
  { q: 'Apakah konsultasi dan desainnya berbayar?', a: 'Tidak. Konsultasi, survei lokasi, dan desain 3D gratis.' },
  { q: 'Apakah bisa untuk dapur kecil?', a: 'Bisa. Kami pernah membuat dapur segaris sepanjang 1,8 m dan 2 m.' },
  { q: 'Bahan apa yang dipakai?', a: 'Antara lain multiplek dan PVC board dengan lapisan HPL. PVC board tahan air, cocok untuk area dapur yang basah.' },
  { q: 'Melayani daerah mana saja?', a: 'Jogja, Purworejo, dan sekitarnya. Beberapa proyek kami juga ada di Magelang.' },
  { q: 'Berapa harganya?', a: 'Tergantung ukuran, bahan, dan isinya. Kirim ukuran ruang lewat WhatsApp untuk minta perkiraan.' },
] as const;
