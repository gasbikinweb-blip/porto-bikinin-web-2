// Konten website Amartha Interior. Sumber: caption, foto, video, dan sorotan Instagram @amartha_interior (Okt 2024 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Proyek dengan slug "desain-" tampak berupa visual 3D, jadi diberi label
// "Konsep desain". TODO: minta pemilik mengecek label ini.
import { prosesMedia, proyekMedia, type Media } from './media.generated';
import { bagian } from './bagian';
import { siteConfig } from '@/lib/config';

export const site = {
  name: 'Amartha Interior',
  tagline: 'Custom interior & furniture',
  city: 'Jombang, Jawa Timur',
  address: 'Jl. Raya Gudo No. 1, Jombang',
  hours: 'Senin – Sabtu, 08.00 – 16.00',
  area: 'Surabaya, Malang, Jombang, Kediri, Nganjuk, Madura, dan sekitarnya',
  instagram: siteConfig.instagram,
  igHandle: siteConfig.igHandle,
  maps: 'https://www.google.com/maps/search/?api=1&query=Jl.%20Raya%20Gudo%20No.%201%2C%20Jombang',
  mapsEmbed:
    'https://www.google.com/maps?q=Jl.%20Raya%20Gudo%20No.%201%2C%20Jombang&z=14&hl=id&output=embed',
} as const;

export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/proyek/', label: 'Proyek' },
  { href: '/kerja/', label: 'Cara kerja & kontak' },
] as const;

export type Category = 'dapur' | 'kamar' | 'ruang' | 'usaha' | 'desain';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'dapur', label: 'Kitchen set' },
  { id: 'kamar', label: 'Kamar & wardrobe' },
  { id: 'ruang', label: 'Ruang keluarga & foyer' },
  { id: 'usaha', label: 'Cafe, kantor & usaha' },
  { id: 'desain', label: 'Konsep desain' },
];

type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Baris kecil di kartu: lokasi atau jenis ruang */
  place: string;
  text: string;
  specs: Spec[];
};

const s = (lingkup: string, lokasi: string, extra?: [string, string]): Spec[] => [
  { label: 'Lingkup', value: lingkup },
  ...(lokasi ? [{ label: 'Lokasi', value: lokasi }] : []),
  ...(extra ? [{ label: extra[0], value: extra[1] }] : []),
];

const list: Product[] = [
  {
    slug: 'l-house-dapur',
    name: 'L-House, dapur utama',
    category: 'dapur',
    place: 'Kepanjen, Malang',
    text: 'Kitchen set kayu gelap satu dinding penuh dengan backsplash keramik putih. Oven, microwave, kompor tanam, dan rak piring sudah punya tempatnya sendiri. Hasil pasangnya mengikuti gambar 3D yang dibuat di awal.',
    specs: s('Kitchen set custom', 'Kepanjen, Malang', [
      'Material',
      'HPL TH 884 J, keramik putih matte',
    ]),
  },
  {
    slug: 'djavaloka',
    name: 'Djavaloka Bistro Cafe & Resto',
    category: 'usaha',
    place: 'Pamekasan, Madura',
    text: 'Interior cafe dan resto dengan panel kayu hangat, gerbang lengkung, sofa melingkar, dan meja hijau yang mencuri perhatian. Tiap area punya suasana sendiri: focal point, front room, sampai VVIP room dengan bar dan rak toples.',
    specs: s('Interior cafe & resto', 'Pamekasan, Madura', [
      'Detail',
      'Wall panel WPC, sofa lingkaran, meja HPL',
    ]),
  },
  {
    slug: 'ic-house-dapur',
    name: 'Mr. Ic House',
    category: 'dapur',
    place: 'Surabaya',
    text: 'Dapur berbentuk L yang memaksimalkan sudut ruangan. Kabinet atas dibuat mendekati plafon, area memasak dan mencuci dipisah, dan lampu di bawah kabinet membuat meja kerja tetap terang.',
    specs: s('Kitchen set letter L', 'Surabaya', [
      'Detail',
      'Kabinet kulkas, rak piring berlampu, kompor tanam',
    ]),
  },
  {
    slug: 'l-house-kamar',
    name: 'L-House, kamar tidur',
    category: 'kamar',
    place: 'Kepanjen, Malang',
    text: 'Kamar dengan headboard panel dan backdrop TV berambalan lampu. Abu muda dan serat kayu membuat suasananya tenang, sementara meja menerus di bawah TV menambah tempat simpan.',
    specs: s('Headboard, backdrop TV, meja', 'Kepanjen, Malang', [
      'Material',
      'HPL TH 014 D & TH 5032 NT',
    ]),
  },
  {
    slug: 'l-house-wardrobe',
    name: 'L-House, walk-in wardrobe',
    category: 'kamar',
    place: 'Kepanjen, Malang',
    text: 'Ruang kosong diubah menjadi walk-in wardrobe tiga sisi sampai plafon, lengkap dengan meja rias, laci kaca, dan cermin setinggi badan. Pintunya abu-abu dengan bingkai putih dan gagang emas.',
    specs: s('Wardrobe & meja rias custom', 'Kepanjen, Malang', [
      'Material',
      'HPL abu-abu & putih',
    ]),
  },
  {
    slug: 'spica-bakery',
    name: 'Spica Bolen & Bakery',
    category: 'usaha',
    place: 'Nganjuk',
    text: 'Open kitchen dengan area baking di sebelah kasir, sehingga aroma roti ikut menghangatkan ruangan. Etalase kaca, kursi rotan, dan jendela kayu bergaya kolonial memberi kesan vintage yang bersih.',
    specs: s('Etalase, dapur & area duduk', 'Nganjuk', ['Gaya', 'Vintage modern']),
  },
  {
    slug: 'l-house-pantry',
    name: 'L-House, dapur putih & kayu',
    category: 'dapur',
    place: 'Kepanjen, Malang',
    text: 'Dapur lorong dengan dua sisi kabinet: putih untuk area masak, serat kayu untuk penyimpanan, kulkas, dan dispenser. Setiap sudut dapat fungsi tanpa membuat ruang terasa sempit.',
    specs: s('Kitchen set dua sisi', 'Kepanjen, Malang', ['Material', 'HPL serat kayu & putih']),
  },
  {
    slug: 'malang-dapur-kayu',
    name: 'Dapur kayu & teraso',
    category: 'dapur',
    place: 'Malang',
    text: 'Kitchen set serat kayu kemerahan dengan meja island, backsplash teraso, dan kisi-kisi kayu sebagai pembatas. Desainnya dari Bagak Studio, dikerjakan oleh tim kami.',
    specs: s('Kitchen set & island', 'Malang', ['Desain', 'Bagak Studio']),
  },
  {
    slug: 'gdl-ruang-keluarga',
    name: 'GDL Apartment, ruang keluarga',
    category: 'ruang',
    place: 'Surabaya',
    text: 'Ruang keluarga di Grand Dharmahusada Lagoon yang ditata ulang agar lebih rapi dan hangat. Dinding bertekstur beton, rak melayang, dan lampu hangat membuat ruang terbatas tetap terasa lega.',
    specs: s('Backdrop TV, rak & kabinet', 'Surabaya', ['Nuansa', 'Abu-abu hangat, concrete look']),
  },
  {
    slug: 'gdl-dapur',
    name: 'GDL Apartment, dapur & laundry',
    category: 'dapur',
    place: 'Surabaya',
    text: 'Dapur apartemen yang digabung dengan area mencuci. Mesin cuci masuk ke susunan kabinet, dan backsplash marmer gelap dengan lampu hangat jadi aksennya.',
    specs: s('Kitchen set & laundry', 'Surabaya', ['Detail', 'Mesin cuci menyatu dengan kabinet']),
  },
  {
    slug: 'l-house-foyer',
    name: 'L-House, foyer kabinet',
    category: 'ruang',
    place: 'Kepanjen, Malang',
    text: 'Dua sisi lorong masuk diisi kabinet: lemari tinggi di satu sisi dan rak sepatu 3 x 1,1 meter di sisi lain. Putih doff dipadukan panel kayu supaya menyatu dengan dinding.',
    specs: s('Kabinet foyer & rak sepatu', 'Kepanjen, Malang', [
      'Material',
      'WPC cokelat wenge, HPL putih doff',
    ]),
  },
  {
    slug: 'wave-cafe',
    name: 'WAVE+ Cafe',
    category: 'usaha',
    place: 'Surabaya Barat',
    text: 'Furnitur cafe yang dibuat khusus: meja bar, long table, kaki besi, kursi tinggi, bench, dan sofa. Produksinya berjalan dua minggu.',
    specs: s('Furnitur cafe custom', 'Surabaya Barat', [
      'Detail',
      'Meja bar, bench, kursi, kaki besi',
    ]),
  },
  {
    slug: 'mr-t-kediri',
    name: 'Mr. T House, dapur & meja lipat',
    category: 'dapur',
    place: 'Kediri',
    text: 'Dapur kecil yang sebelumnya terbuka kini punya kabinet tertutup di bawah dan di atas meja. Di sisi lain dipasang meja lipat, jadi ruang tetap longgar saat tidak dipakai.',
    specs: s('Kitchen set & meja lipat', 'Kediri', ['Material', 'HPL Taco, siku lipat']),
  },
  {
    slug: 'its-teknik-mesin',
    name: 'Ruang dosen Teknik Mesin ITS',
    category: 'usaha',
    place: 'Surabaya',
    text: 'Meubelair untuk 49 ruang dosen dan 1 pantry: kabinet, meja kerja, ambalan, papan tulis kaca, dan signage ruangan. Dikerjakan bersama Zetindo Raya.',
    specs: s('49 ruang dosen & 1 pantry', 'Kampus ITS Sukolilo, Surabaya', [
      'Kolaborasi',
      'Zetindo Raya',
    ]),
  },
  {
    slug: 'puri-galaxy',
    name: 'Puri Galaxy, dapur & wardrobe',
    category: 'dapur',
    place: 'Surabaya',
    text: 'Kitchen set abu-abu dan serat kayu yang membuat dapur kecil terasa lebih luas, ditambah wardrobe tinggi dan laci di area dekat jendela.',
    specs: s('Kitchen set & wardrobe', 'Puri Galaxy, Surabaya'),
  },
  {
    slug: 'dapur-biru',
    name: 'Dapur biru abu',
    category: 'dapur',
    place: 'Satu dinding',
    text: 'Kabinet biru keabuan bergaya klasik dengan pintu kaca berkisi dan bata putih. Tampil bersih, tersusun rapi, dan tetap maksimal untuk ruang yang sempit.',
    specs: s('Kitchen set satu dinding', '', [
      'Detail',
      'Pintu kaca berlampu, backsplash bata putih',
    ]),
  },
  {
    slug: 'malang-kamar-panel',
    name: 'Kamar panel merah bata',
    category: 'kamar',
    place: 'Malang',
    text: 'Dinding kisi kayu merah bata di atas headboard empuk, dengan lampu tersembunyi dan rak vertikal yang menyala di samping lemari.',
    specs: s('Headboard, wall panel, lemari', 'Malang', ['Desain', 'Bagak Studio']),
  },
  {
    slug: 'backdrop-marmer',
    name: 'Backdrop TV marmer',
    category: 'ruang',
    place: 'Malang',
    text: 'Backdrop TV motif marmer abu diapit kisi-kisi dan lampu tersembunyi. Ruang TV jadi lebih rapi tanpa mengubah banyak hal.',
    specs: s('Backdrop TV', 'Malang'),
  },
  {
    slug: 'mr-r-nganjuk',
    name: 'Kitchen set Mr. R',
    category: 'dapur',
    place: 'Nganjuk',
    text: 'Perpaduan abu muda, cokelat gelap, dan putih untuk suasana dapur yang hangat. Semua kabinet difabrikasi di workshop kami sendiri.',
    specs: s('Kitchen set', 'Nganjuk', ['Material', 'HPL TH 993 NT Summer Land Oak']),
  },
  {
    slug: 'minibar-jombang',
    name: 'Minibar kayu',
    category: 'ruang',
    place: 'Jombang',
    text: 'Minibar berlapis kisi kayu dengan lampu di bawah meja dan rak samping, sekaligus menjadi pembatas area dapur.',
    specs: s('Minibar custom', 'Jombang'),
  },
  {
    slug: 'peterongan-dapur',
    name: 'Kitchen set Mr. A',
    category: 'dapur',
    place: 'Peterongan, Jombang',
    text: 'Dapur sederhana dengan meja tambahan yang menyambung ke samping. Pemilihan warnanya dibantu gambar 3D, lalu dipasang langsung oleh tim kami.',
    specs: s('Kitchen set', 'Mancar, Peterongan', ['Material', 'HPL TH 178 GL & TH 887 IG']),
  },
  {
    slug: 'arus-booth',
    name: 'ARUS The Brand, booth event',
    category: 'usaha',
    place: 'Booth & display',
    text: 'Booth fashion dengan lampu garis, rak gantung, dan meja kasir bersudut lembut. Modern, elegan, dan mengalir mengikuti karakter mereknya.',
    specs: s('Booth & display', ''),
  },
  {
    slug: 'malang-kamar-abu',
    name: 'Kamar abu & putih',
    category: 'kamar',
    place: 'Malang',
    text: 'Meja menerus, lemari cermin, dan lampu tersembunyi dalam paduan abu-abu dan putih. Ruang kecil dimanfaatkan sepenuhnya.',
    specs: s('Lemari, meja, wall panel', 'Malang'),
  },
  {
    slug: 'l-house-mushola',
    name: 'L-House, kabinet mushola & rak buku',
    category: 'ruang',
    place: 'Kepanjen, Malang',
    text: 'Kabinet gantung untuk menyimpan perlengkapan ibadah, dengan palang untuk menggantung, serta rak buku dinding dari serat kayu yang sama.',
    specs: s('Kabinet mushola & rak buku', 'Kepanjen, Malang', ['Material', 'HPL serat kayu']),
  },
  {
    slug: 'mr-t-jombang',
    name: 'Mr. T House, backdrop TV',
    category: 'ruang',
    place: 'Jombang',
    text: 'Dinding polos diberi panel kayu gelap dan ambalan panjang. Garis vertikal halus di satu sisi menjadi detailnya.',
    specs: s('Backdrop TV & ambalan', 'Jombang', ['Material', 'HPL NZ 320 D']),
  },
  {
    slug: 'bojonegoro-kantor',
    name: 'Ruang kerja & resepsionis',
    category: 'usaha',
    place: 'Bojonegoro',
    text: 'Backdrop kisi kayu dengan ambalan berlampu untuk ruang kerja, serta area resepsionis dan ruang temu yang lebih rapi.',
    specs: s('Backdrop & ruang resepsionis', 'Bojonegoro'),
  },
  {
    slug: 'desain-window-seat',
    name: 'A House, window seat',
    category: 'desain',
    place: 'Surabaya',
    text: 'Area dekat jendela menjadi sudut santai dengan bantalan empuk, kabinet laci di bawahnya, dan rak display berlampu di samping.',
    specs: s('Window seat & rak display', 'Surabaya'),
  },
  {
    slug: 'desain-dapur-island',
    name: 'Dapur terbuka dengan island',
    category: 'desain',
    place: 'Malang',
    text: 'Kayu hangat, putih bersih, dan meja island berlampu untuk dapur yang menyatu dengan ruang di sekitarnya.',
    specs: s('Kitchen set & island', 'Malang'),
  },
  {
    slug: 'desain-kamar-panel-kayu',
    name: 'Kamar panel kayu',
    category: 'desain',
    place: 'Malang',
    text: 'Dinding kisi kayu dengan headboard empuk dan rak pajang berlampu yang menyatu dengan lemari.',
    specs: s('Wall panel, headboard, rak', 'Malang'),
  },
  {
    slug: 'desain-kamar-japandi',
    name: 'Kamar minimalis japandi',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Pencahayaan, fungsi, dan estetika dijadikan satu di backdrop kamar. Warnanya tenang dengan garis lampu vertikal.',
    specs: s('Backdrop & headboard', '', ['Gaya', 'Japandi']),
  },
  {
    slug: 'desain-laundry',
    name: 'Laundry semi-outdoor',
    category: 'desain',
    place: 'Area servis',
    text: 'Area mencuci yang terang, bersirkulasi baik, dan menyatu dengan taman, lengkap dengan kabinet atas dan laci.',
    specs: s('Kabinet laundry', ''),
  },
  {
    slug: 'desain-dapur-marmer',
    name: 'Dapur putih & marmer',
    category: 'desain',
    place: 'Kitchen set',
    text: 'Penyimpanan penuh sampai atas, meja island marmer, dan rak gelap berlampu. Semua perlengkapan masak punya tempat.',
    specs: s('Kitchen set & island', ''),
  },
  {
    slug: 'desain-ruang-tv',
    name: 'Ruang keluarga japandi',
    category: 'desain',
    place: 'Surabaya',
    text: 'Perpaduan kesederhanaan, kehangatan, dan ketenangan: warna natural, garis bersih, dan serat kayu di seluruh dinding TV.',
    specs: s('Backdrop TV & kabinet', 'Surabaya', ['Gaya', 'Japandi']),
  },
  {
    slug: 'desain-foyer',
    name: 'Kabinet pintu masuk',
    category: 'desain',
    place: 'Foyer',
    text: 'Lemari, bangku, dan gantungan di area masuk yang menggabungkan penyimpanan dan tampilan dalam satu kesatuan.',
    specs: s('Kabinet foyer & bangku', ''),
  },
  {
    slug: 'desain-kamar-hijau',
    name: 'Kamar kayu & hijau',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Headboard hijau dengan panel kayu dan marmer, ditambah backdrop TV dan rak kaca di sisi seberangnya.',
    specs: s('Headboard & backdrop TV', ''),
  },
  {
    slug: 'desain-kamar-oak',
    name: 'Kamar oak terang',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Serat kayu terang, panel chevron, dan lemari sampai plafon untuk kamar yang ringan dan lapang.',
    specs: s('Wall panel, lemari, meja rias', ''),
  },
  {
    slug: 'desain-kamar-kerja',
    name: 'Kamar dengan meja kerja',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Tata letak kamar yang memberi sirkulasi lega sekaligus ruang untuk bekerja di dekat jendela.',
    specs: s('Tata letak, lemari, meja kerja', ''),
  },
  {
    slug: 'desain-kamar-gelap',
    name: 'Kamar japandi hangat',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Garis bersih, tekstur alami, dan warna hangat yang menyeimbangkan kenyamanan, fungsi, dan tampilan yang awet.',
    specs: s('Wall panel, lemari, meja rias', '', ['Gaya', 'Modern japandi']),
  },
  {
    slug: 'desain-kamar-garis',
    name: 'Kamar abu bergaris',
    category: 'desain',
    place: 'Kamar tidur',
    text: 'Dinding bergaris tegak di belakang tempat tidur, meja rias gantung, dan lemari yang menyatu dengan meja kerja.',
    specs: s('Wall panel, meja rias, lemari', ''),
  },
  {
    slug: 'desain-kamar-mandi',
    name: 'Kamar mandi kecil',
    category: 'desain',
    place: 'Kamar mandi',
    text: 'Warna terang, cermin lebar, dan sekat kaca transparan supaya kamar mandi kecil terasa lapang.',
    specs: s('Kabinet wastafel & cermin', ''),
  },
  {
    slug: 'desain-dapur-bersih',
    name: 'Dapur bersih Bapak FJ',
    category: 'desain',
    place: 'Surabaya',
    text: 'Dapur bersih satu dinding: kabinet atas serat kayu terang, kabinet bawah abu-abu, dan meja makan kecil di depannya.',
    specs: s('Kitchen set & area makan', 'Surabaya'),
  },
];

export type ProductFull = Product & {
  media: Media[];
  link: string;
  date: string;
  /** Proyek induk, untuk pekerjaan bagian */
  induk?: { slug: string; name: string };
};
const proyek: ProductFull[] = list.map((p) => {
  const m = proyekMedia[p.slug];
  if (!m) throw new Error(`Media proyek "${p.slug}" belum ada. Jalankan npm run assets.`);
  return { ...p, ...m };
});
const detail: ProductFull[] = bagian.map((b) => {
  const p = proyek.find((x) => x.slug === b.dari);
  if (!p) throw new Error(`Proyek induk "${b.dari}" untuk "${b.slug}" tidak ada`);
  const lokasi = p.specs.find((x) => x.label === 'Lokasi')?.value ?? '';
  const ambil = b.foto.map((n) => {
    const m = p.media[n - 1];
    if (!m) throw new Error(`Foto ${b.dari} #${n} tidak ada`);
    return m;
  });
  return {
    slug: b.slug,
    name: b.name,
    category: b.category,
    place: p.name.replace(/, .*/, ''),
    text: b.text,
    specs: s(b.lingkup, lokasi, b.extra),
    media: [
      { type: 'image', src: `/bagian/${b.slug}.webp`, thumb: `/bagian/${b.slug}-thumb.webp` },
      ...ambil,
    ],
    link: p.link,
    date: p.date,
    induk: { slug: p.slug, name: p.name },
  };
});

/** 100 pekerjaan: proyek utuh diselingi detailnya; konsep desain di akhir */
export const products: ProductFull[] = (() => {
  const utuh = proyek.filter((p) => p.category !== 'desain');
  const hasil: ProductFull[] = utuh.slice(0, 12);
  const antre = [utuh.slice(12), detail];
  const langkah = Math.floor(detail.length / Math.max(1, antre[0]!.length));
  // Detail diambil berselang supaya foto dari proyek yang sama tidak berdempetan
  const acak = detail.map((_, i) => detail[(i * 23) % detail.length]!);
  antre[0]!.forEach((p, i) => hasil.push(p, ...acak.slice(i * langkah, (i + 1) * langkah)));
  hasil.push(...acak.slice(antre[0]!.length * langkah));
  return [...hasil, ...proyek.filter((p) => p.category === 'desain')];
})();

/** Foto ke-n dari sebuah proyek */
export const foto = (slug: string, n = 1) => {
  const m = proyekMedia[slug]?.media[n - 1];
  if (!m) throw new Error(`Foto ${slug} #${n} tidak ada`);
  return m;
};

/** Geser sebelum/sesudah: potongan slide asli dari Instagram */
export const banding = [
  {
    slug: 'l-house',
    proyek: 'l-house-dapur',
    name: 'Dapur L-House',
    a: 'Gambar 3D',
    b: 'Hasil jadi',
    text: 'Gambar 3D di awal dan dapur yang akhirnya terpasang di Kepanjen, Malang.',
  },
  {
    slug: 'wardrobe',
    proyek: 'l-house-wardrobe',
    name: 'Walk-in wardrobe',
    a: 'Sebelum',
    b: 'Sesudah',
    text: 'Ruang kosong menjadi wardrobe tiga sisi sampai plafon.',
  },
  {
    slug: 'dapur-kediri',
    proyek: 'mr-t-kediri',
    name: 'Dapur kecil, Kediri',
    a: 'Sebelum',
    b: 'Sesudah',
    text: 'Kolong dapur yang terbuka kini tertutup kabinet dan laci.',
  },
  {
    slug: 'meja-lipat',
    proyek: 'mr-t-kediri',
    name: 'Meja lipat, Kediri',
    a: 'Sebelum',
    b: 'Sesudah',
    text: 'Sisi meja yang penuh barang berubah menjadi meja lipat yang hemat tempat.',
  },
  {
    slug: 'backdrop',
    proyek: 'mr-t-jombang',
    name: 'Backdrop TV, Jombang',
    a: 'Sebelum',
    b: 'Sesudah',
    text: 'Dinding polos mendapat panel kayu gelap dan ambalan panjang.',
  },
] as const;

const story = (slug: string, name: string, title: string, text: string, points: string[]) => ({
  slug,
  name,
  title,
  text,
  points,
  items: prosesMedia[slug] ?? [],
});

/** Galeri proses: workshop, produksi, pemasangan (dari sorotan Instagram) */
export const workshop = [
  story(
    'workshop',
    'Workshop',
    'Furnitur dibuat di workshop sendiri',
    `Workshop kami ada di ${site.address}. Karena difabrikasi sendiri, kualitas hasilnya lebih terkontrol.`,
    ['Pemotongan dan perakitan kabinet', 'Pelapisan HPL', `Buka ${site.hours}`],
  ),
  story(
    'produksi',
    'Produksi',
    'Dari lembaran kayu sampai pengecekan',
    'Material masuk, dipotong, dirakit, lalu dicek, termasuk rel laci, sebelum dikirim ke lokasi.',
    ['Material masuk & pemotongan', 'Perakitan modul', 'Pengecekan laci'],
  ),
  story(
    'pemasangan',
    'Kirim & pasang',
    'Dipasang oleh tim kami di lokasi',
    'Modul dikirim dari workshop dan disetel langsung oleh tim kami supaya presisi dan sesuai gambar.',
    ['Pengiriman dari workshop', 'Penyetelan di lokasi', 'Rumah, cafe, sampai kantor'],
  ),
].filter((w) => w.items.length);

export const layanan = [
  {
    icon: 'dapur',
    title: 'Kitchen set',
    text: 'Dapur lorong, letter L, sampai island. Kompor tanam, kulkas, dan rak piring direncanakan sejak gambar.',
    img: foto('ic-house-dapur').thumb,
  },
  {
    icon: 'kamar',
    title: 'Kamar & wardrobe',
    text: 'Headboard, lemari, meja rias, hingga walk-in wardrobe yang mengikuti ukuran ruang.',
    img: foto('l-house-wardrobe').thumb,
  },
  {
    icon: 'ruang',
    title: 'Backdrop & kabinet',
    text: 'Backdrop TV, rak sepatu, minibar, kabinet mushola, dan penyimpanan lain untuk rumah.',
    img: foto('minibar-jombang').thumb,
  },
  {
    icon: 'usaha',
    title: 'Cafe, kantor & usaha',
    text: 'Interior dan furnitur cafe, bakery, klinik, ruang kerja, hingga booth event.',
    img: foto('djavaloka', 3).thumb,
  },
] as const;

/** Alasan memilih (semua dari caption pemilik) */
export const prinsip = [
  {
    title: 'Workshop sendiri',
    text: 'Furnitur difabrikasi sendiri di Jombang, jadi kualitas dan anggaran lebih terkontrol.',
  },
  {
    title: 'Lihat 3D lebih dulu',
    text: 'Bingung memilih HPL? Kami siapkan gambar 3D supaya hasilnya mudah dibayangkan.',
  },
  {
    title: 'Survey gratis',
    text: 'Jadwalkan survey bersama tim Amartha sebelum desain dan produksi dimulai.',
  },
  {
    title: 'Dipasang ahlinya',
    text: 'Penyetelan di lokasi dikerjakan tim kami agar presisi dan sesuai gambar.',
  },
] as const;

export const steps = [
  {
    title: 'Konsultasi gratis',
    text: 'Ceritakan ruang, kebutuhan, dan gaya yang Anda suka lewat WhatsApp. Punya denah? Kirim sekalian.',
  },
  { title: 'Survey lokasi', text: 'Tim kami datang untuk mengukur dan melihat kondisi ruang.' },
  {
    title: 'Desain 3D & material',
    text: 'Anda melihat gambar 3D dan memilih warna HPL sebelum produksi.',
  },
  { title: 'Produksi', text: 'Semua modul dibuat dan dicek di workshop kami di Jombang.' },
  { title: 'Kirim & pasang', text: 'Furnitur dikirim lalu dipasang tim kami sampai siap dipakai.' },
] as const;

export const faqs = [
  {
    q: 'Apakah konsultasi dan survey berbayar?',
    a: 'Konsultasi dan survey gratis. Kirim pesan lewat WhatsApp untuk menjadwalkannya. Untuk lokasi yang jauh, tanyakan dulu ke admin.',
  },
  {
    q: 'Melayani daerah mana saja?',
    a: `Proyek kami tersebar di ${site.area}. Di luar itu, silakan tanyakan dulu.`,
  },
  {
    q: 'Bisakah saya melihat desainnya sebelum dibuat?',
    a: 'Bisa. Kami menyiapkan gambar 3D supaya Anda bisa membayangkan hasilnya dan memilih warna sebelum produksi.',
  },
  {
    q: 'Kenapa warna HPL bisa tampak beda dari katalog?',
    a: 'Salah satu faktornya pencahayaan. Cahaya redup dan terang membuat warna yang sama terlihat berbeda, jadi pilih warna dengan mempertimbangkan cahaya di ruangan Anda.',
  },
  {
    q: 'Berapa biaya dan lama pengerjaannya?',
    a: 'Tergantung ukuran, material, dan jumlah ruang. Kirim foto atau ukuran ruangan Anda, nanti kami bantu hitung perkiraannya.',
  },
  {
    q: 'Apakah mengerjakan tempat usaha?',
    a: 'Ya. Kami pernah mengerjakan cafe dan resto, bakery, klinik, ruang dosen, kantor, dan booth event.',
  },
  {
    q: 'Bolehkah datang ke workshop?',
    a: `Alamatnya ${site.address}, buka ${site.hours}. Sebaiknya kabari dulu lewat WhatsApp.`,
  },
] as const;
