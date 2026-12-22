// Isi website REF Furniture. Sumber: foto dan caption Instagram @ref.interiorjogja (Jun 2025 sampai Des 2026).
// Tidak ada harga, testimoni, atau angka karangan. Lokasi dan ukuran hanya ditulis bila ada di caption.
import sumber from '../../scripts/foto.json';

export type Media = { type: 'image' | 'video'; src: string; thumb: string; desain?: boolean };
export type HighlightItem = { type: 'image' | 'video'; src: string; poster: string; audio?: boolean };

export const site = {
  name: 'REF Furniture',
  short: 'REF',
  tagline: 'Furniture & interior custom',
  city: 'Kulon Progo, Yogyakarta',
  instagram: 'https://www.instagram.com/ref.interiorjogja/',
  igHandle: '@ref.interiorjogja',
  threads: 'https://www.threads.com/@ref.interiorjogja',
  // Alamat persis belum ada; caption hanya menyebut "barat bandara YIA, Kulon Progo"
  maps: 'https://www.google.com/maps/search/?api=1&query=Yogyakarta%20International%20Airport%20Kulon%20Progo',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Proyek' },
  { href: '#produksi', label: 'Produksi' },
  { href: '#sorotan', label: 'Sorotan' },
  { href: '#proses', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'dapur' | 'lemari' | 'kamar' | 'keluarga' | 'usaha' | 'lainnya';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'dapur', label: 'Kitchen set' },
  { id: 'lemari', label: 'Lemari' },
  { id: 'kamar', label: 'Kamar tidur' },
  { id: 'keluarga', label: 'Backdrop TV & partisi' },
  { id: 'usaha', label: 'Tempat usaha' },
  { id: 'lainnya', label: 'Pintu & lainnya' },
];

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
  { slug: 'pintu-hpl-garis-hitam', nama: 'Pintu HPL Garis Hitam', kat: 'lainnya', teks: 'Motif kayu dengan garis hitam menyilang dan kusen hitam.' },
  { slug: 'pintu-hpl-gedongkuning', nama: 'Pintu HPL Polos', kat: 'lainnya', lokasi: 'Gedongkuning, Yogyakarta', teks: 'Pintu dan kusen HPL motif kayu terang, dipasang 3 unit.' },
  { slug: 'mihrab-mushola', nama: 'Mihrab Mushola', kat: 'lainnya', teks: 'Panel kayu dengan lengkung mihrab dan rak kecil di kedua sisinya.' },
  { slug: 'kabinet-wastafel', nama: 'Kabinet Wastafel', kat: 'lainnya', teks: 'Kabinet gantung di bawah wastafel, dengan cermin oval berlampu.' },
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
  // Nama folder sumber: <tanggal>_<kode post Instagram>/<nomor foto>
  const kode = asal[0]?.split('/')[0]?.slice(11);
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
    link: kode ? `https://www.instagram.com/p/${kode}/` : site.instagram,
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
    title: 'Dirakit di workshop kami di Kulon Progo',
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
  { title: 'Produksi', text: 'Kabinet dirakit di workshop kami di Kulon Progo.' },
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
