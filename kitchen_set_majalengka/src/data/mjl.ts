// Konten website Kitchen Set Majalengka. Sumber: caption, foto, dan video Instagram @kitchen_set_majalengka (2023 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan, dan nama pelanggan tidak ditampilkan. Material hanya ditulis bila
// disebut di caption. Proyek dengan slug "desain-" adalah gambar 3D.
import { prosesMedia, proyekMedia, type Media } from './media.generated';
import { siteConfig } from '@/lib/config';

export const site = {
  name: 'Kitchen Set Majalengka',
  city: 'Majalengka, Jawa Barat',
  area: 'Majalengka, Indramayu, Cirebon, dan sekitarnya',
  instagram: siteConfig.instagram,
  igHandle: siteConfig.igHandle,
  tiktok: 'https://www.tiktok.com/@kitchen_set_majalengka',
  maps: 'https://www.google.com/maps/search/?api=1&query=Majalengka%2C%20Jawa%20Barat',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#hasil', label: 'Proses & hasil' },
  { href: '#proses', label: 'Workshop' },
  { href: '#alur', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'dapur' | 'kamar' | 'ruang' | 'desain';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'dapur', label: 'Kitchen set' },
  { id: 'kamar', label: 'Kamar & lemari' },
  { id: 'ruang', label: 'Backdrop TV & partisi' },
  { id: 'desain', label: 'Desain 3D' },
];

type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Baris kecil di kartu: material atau ciri utama */
  place: string;
  text: string;
  specs: Spec[];
};

const PVC = 'PVC, anti rayap, anti air, anti jamur';
const ALU = 'Aluminium, anti rayap, anti air, anti karat';

// Urutan: slug | kategori | nama | baris kecil | uraian | detail | material (opsional) | lokasi (opsional)
type Baris = [string, Category, string, string, string, string, string?, string?];
const baris: Baris[] = [
  [
    'dapur-frameless',
    'dapur',
    'Dapur frameless dengan island',
    'Gaya frameless',
    'Kabinet abu tanpa gagang yang menonjol, dipadukan panel kayu gelap dan backsplash motif marmer. Meja island di tengah jadi tempat menyiapkan makanan sekaligus duduk.',
    'Island, laci bertingkat, lampu di bawah kabinet',
  ],
  [
    'dapur-graphite',
    'dapur',
    'Dapur graphite bentuk U',
    'Kitchen set PVC',
    'Gradasi abu dari terang ke gelap. Kulkas dua pintu, oven, dan microwave masuk ke kabinet, lalu lampu hangat dipasang di dinding dan kaki kabinet.',
    'Kabinet kulkas, oven tanam, lampu kaki kabinet',
    PVC,
  ],
  [
    'mini-bar-marmer',
    'dapur',
    'Dapur letter L dan mini bar',
    'Kitchen set PVC',
    'Kabinet gelap mengkilap bertemu mini bar motif marmer dengan panel kisi kayu. Rak kaca berlampu di sisi bar bisa dipakai untuk pajangan.',
    'Mini bar, rak kaca berlampu, pintu kaca',
    PVC,
  ],
  [
    'kamar-set-abu',
    'kamar',
    'Kamar set abu lengkap',
    'Dipan, lemari, meja rias',
    'Dipan, headboard, nakas, lemari, dan meja rias dibuat satu tema. Lampu tersembunyi di balik panel dinding membuat kamar terasa tenang di malam hari.',
    'Dipan & headboard, lemari, meja rias, wall panel',
  ],
  [
    'backdrop-marmer-kayu',
    'ruang',
    'Backdrop TV marmer dan kisi kayu',
    'Ruang keluarga',
    'Panel motif marmer di tengah, kisi kayu di sisi kiri, dan rak berlampu di sisi kanan. Kabinet bawahnya menyimpan perangkat supaya ruang tetap rapi.',
    'Panel marmer, kisi kayu, rak berlampu',
  ],
  [
    'american-classic',
    'dapur',
    'Dapur American Classic',
    'Kitchen set PVC',
    'Kabinet putih dengan bingkai klasik, handle hitam, dan rak lengkung berlampu di tengah. Gambar 3D-nya dibuat lebih dulu, hasil pasangnya mengikuti.',
    'Rak lengkung berlampu, laci perabot, sink hitam',
    PVC,
  ],
  [
    'dapur-bawah-tangga',
    'dapur',
    'Dapur di bawah tangga',
    'Kitchen set PVC',
    'Sudut kosong di bawah tangga berubah jadi dapur letter L. Kabinetnya mengikuti kemiringan tangga, jadi tidak ada ruang yang terbuang.',
    'Kabinet mengikuti tangga, laci, lampu bawah kabinet',
    PVC,
  ],
  [
    'wardrobe-classic',
    'kamar',
    'Wardrobe classic modern',
    'Lemari PVC',
    'Lemari putih yang tinggi dengan bingkai klasik dan handle emas, menyambung ke meja rias bercermin lengkung.',
    'Lemari tinggi, meja rias, rak kaca',
    'PVC',
  ],
  [
    'dapur-dark-grey',
    'dapur',
    'Dapur dark grey dua warna',
    'Kitchen set PVC',
    'Kabinet abu tua dipadukan panel motif kayu yang disorot lampu hangat. Kulkas dan microwave punya tempat sendiri di satu sisi.',
    'Kabinet kulkas & microwave, backsplash gelap',
    PVC,
  ],
  [
    'ruang-keluarga-marmer-hitam',
    'ruang',
    'Ruang keluarga marmer hitam',
    'Backdrop TV',
    'Panel motif marmer hitam-emas yang tinggi, diapit kisi kayu dan rak kaca berlampu. Partisi kisi di sisi lain memberi batas tanpa menutup pandangan.',
    'Panel marmer hitam, partisi kisi, rak kaca',
  ],
  [
    'classic-putih-hitam',
    'dapur',
    'Dapur classic putih hitam',
    'Kitchen set PVC',
    'Kabinet putih klasik bertemu meja dan backsplash hitam, dengan keran emas sebagai aksen. Pintu kaca berlampu dipasang di kabinet atas.',
    'Pintu kaca berlampu, laci bumbu, lampu kaki kabinet',
    PVC,
  ],
  [
    'lemari-pink',
    'kamar',
    'Lemari pink dan meja rias',
    'Lemari pakaian',
    'Lemari pink lembut dengan rak pajang berlampu dan meja rias melayang di sampingnya.',
    'Lemari gantung & lipat, rak berlampu, meja rias',
  ],
  [
    'dapur-kabinet-lengkung',
    'dapur',
    'Dapur dengan rak lengkung',
    'Meja cor keramik',
    'Dapur dengan meja cor keramik yang dilengkapi kabinet atas dan bawah. Rak lengkung berlampu di kabinet atas memberi ciri khas.',
    'Kabinet untuk meja cor, rak lengkung berlampu',
  ],
  [
    'partisi-mushola',
    'ruang',
    'Partisi area sholat',
    'Partisi kisi',
    'Area sholat di dalam rumah diberi batas berupa partisi kisi dengan pintu lengkung dan ornamen. Tetap terang dan tidak terasa sempit.',
    'Partisi kisi, pintu lengkung, ornamen potong',
  ],
  [
    'dapur-japandi',
    'dapur',
    'Dapur japandi dengan jendela bar',
    'Gaya japandi',
    'Panel kisi kayu terang dan kabinet abu muda. Bukaan ke ruang sebelah dijadikan meja bar dengan tiga lampu gantung.',
    'Meja bar, kisi kayu, kabinet kulkas & oven',
  ],
  [
    'dapur-abu-kayu',
    'dapur',
    'Dapur abu dan kayu satu dinding',
    'Kitchen set PVC',
    'Satu dinding penuh: kabinet kulkas, rak, kompor, dan sink di bawah jendela. Kabinet atas motif kayu memecah warna abu.',
    'Kabinet kulkas, rak botol tarik, laci',
    PVC,
  ],
  [
    'kamar-3x3',
    'kamar',
    'Kamar set 3x3',
    'Kamar 3 x 3 meter',
    'Kamar mungil yang tetap lengkap: panel motif marmer di dinding, kisi kayu, lemari sampai plafon, dan meja rias di sudutnya.',
    'Wall panel, lemari sampai plafon, meja rias',
  ],
  [
    'backdrop-kisi-walnut',
    'ruang',
    'Backdrop TV kisi gelap',
    'Backdrop TV',
    'Kisi kayu gelap, panel motif batu di belakang TV, dan lemari kaca berlampu untuk koleksi pajangan.',
    'Kisi gelap, kabinet melayang, lemari kaca',
  ],
  [
    'dapur-krem-hitam',
    'dapur',
    'Dapur krem dan hitam',
    'Kitchen set PVC',
    'Kabinet krem dengan backsplash bata hitam. Ada menara kabinet untuk microwave dan rak penanak nasi yang bisa ditarik keluar.',
    'Menara microwave, rak rice cooker tarik',
    PVC,
  ],
  [
    'dapur-aluminium-l',
    'dapur',
    'Dapur aluminium letter L',
    'Kitchen set aluminium',
    'Kitchen set aluminium abu dengan lampu hangat di bawah kabinet dan di kaki kabinet. Bahannya aman untuk area yang sering basah.',
    'Rak tarik, laci, kabinet kaca',
    ALU,
  ],
  [
    'dapur-marmer-abu',
    'dapur',
    'Dapur abu motif marmer',
    'Kitchen set PVC',
    'Kabinet abu dengan meja dan backsplash motif marmer, ditutup meja bar dan rak berlampu di ujungnya.',
    'Meja bar, rak berlampu, rak botol tarik',
    PVC,
  ],
  [
    'lemari-geser-cermin',
    'kamar',
    'Lemari geser bercermin',
    'Lemari pakaian',
    'Pintu geser menghemat ruang, dan cermin di tengahnya membuat kamar terasa lebih luas. Di dalamnya ada laci, rak, dan ruang gantung.',
    'Pintu geser, cermin, laci dalam',
  ],
  [
    'backdrop-kisi-oak',
    'ruang',
    'Backdrop TV kisi kayu terang',
    'Backdrop TV',
    'Kisi kayu terang, panel motif marmer dengan lampu di baliknya, kabinet melayang, dan rak pajang berlampu.',
    'Kisi kayu, panel marmer, rak berlampu',
  ],
  [
    'dapur-maroon',
    'dapur',
    'Dapur maroon',
    'Kitchen set',
    'Kabinet maroon dengan meja motif marmer hitam-emas, senada dengan warna dinding rumahnya.',
    'Letter L, rak bumbu tarik, meja motif marmer',
  ],
  [
    'dapur-aluminium-putih',
    'dapur',
    'Dapur aluminium abu-putih',
    'Kitchen set aluminium',
    'Kabinet aluminium abu dengan lis emas tipis di atas meja motif marmer putih. Sudut letter L dimanfaatkan penuh.',
    'Letter L, lis emas, laci & rak tarik',
    ALU,
  ],
  [
    'kamar-putih-marmer',
    'kamar',
    'Kamar set putih dan pintu marmer',
    'Lemari, meja rias',
    'Lemari putih di sudut, meja rias bercermin lengkung, dan pintu motif marmer dengan bingkai lampu.',
    'Lemari sudut, meja rias, pintu motif marmer',
  ],
  [
    'dapur-mini-bar-kuning',
    'dapur',
    'Kitchen set dan mini bar',
    'Mini bar',
    'Dapur kecil dengan mini bar kisi kayu di depannya. Kabinet kuning muda dan rak berlampu membuatnya terasa hangat.',
    'Mini bar, laci, rak berlampu',
  ],
  [
    'dapur-lorong-putih',
    'dapur',
    'Dapur lorong putih',
    'Kitchen set',
    'Dapur sempit yang memanjang ditata letter L. Kabinet putih yang tinggi, meja motif kayu, dan laci yang bisa ditarik penuh.',
    'Kabinet tinggi, laci bersekat, rak bumbu',
  ],
  [
    'backdrop-rak-tinggi',
    'ruang',
    'Backdrop TV dengan rak tinggi',
    'Backdrop TV',
    'Panel motif marmer setinggi dinding dan rak berlampu yang menjulang di sampingnya, dengan kabinet putih panjang di bawah TV.',
    'Panel marmer, rak tinggi berlampu',
  ],
  [
    'dapur-kayu-jendela',
    'dapur',
    'Dapur kayu di bawah jendela',
    'Kitchen set PVC',
    'Kabinet motif kayu yang tenang, sink dekat jendela, dan lampu tersembunyi di atas kabinet.',
    'Laci bertingkat, rak botol tarik, lampu atas',
    PVC,
  ],
  [
    'dapur-laundry',
    'dapur',
    'Dapur dan laundry jadi satu',
    'Kitchen set PVC',
    'Dapur panjang yang menyatu dengan area cuci. Mesin cuci bertumpuk, rice cooker, dan tabung gas masing-masing punya ruang sendiri.',
    'Ruang mesin cuci, rak rice cooker, laci',
    PVC,
  ],
  [
    'wardrobe-kaca',
    'kamar',
    'Wardrobe pintu kaca',
    'Wardrobe',
    'Lemari letter L dengan pintu kaca berlampu dan handle emas, ditambah lemari pajang kayu gelap di ujungnya.',
    'Pintu kaca, lampu dalam, handle emas',
  ],
  [
    'dapur-classic-mini-bar',
    'dapur',
    'Dapur classic modern dan mini bar',
    'Classic modern',
    'Kabinet putih klasik dengan meja hitam dan sink emas, dipisahkan mini bar serta lemari kaca berlampu.',
    'Mini bar, sink emas, lemari kaca',
  ],
  [
    'backdrop-krem',
    'ruang',
    'Backdrop TV krem',
    'Backdrop TV',
    'Kisi krem, lampu sorot di bagian atas, dan lemari kaca di sisi kiri. Laci bawahnya bisa dibuka penuh.',
    'Kisi krem, lampu sorot, laci',
  ],
  [
    'dapur-abu-glossy',
    'dapur',
    'Dapur abu glossy',
    'Kitchen set',
    'Gelap tapi tidak pekat: kabinet abu mengkilap, backsplash motif marmer gelap, dan pintu kaca berlampu.',
    'Pintu kaca berlampu, kabinet kulkas',
  ],
  [
    'dapur-putih-oranye',
    'dapur',
    'Dapur putih aksen oranye',
    'PVC kombinasi',
    'Kabinet putih dengan dua rak oranye berlampu yang jadi pusat perhatian di atas kompor.',
    'Rak berlampu, laci, rak bumbu tarik',
    PVC,
  ],
  [
    'wardrobe-meja-rias',
    'kamar',
    'Wardrobe dan meja rias kamar anak',
    'Wardrobe',
    'Lemari motif kayu terang, kolom kaca gelap, dan meja rias melayang dengan cermin lengkung berlampu.',
    'Lemari, rak kaca, meja rias',
  ],
  [
    'dapur-putih-lis-lampu',
    'dapur',
    'Dapur putih lis lampu',
    'Kitchen set PVC',
    'Kabinet putih polos dengan garis lampu di atas dan bawah, meja hitam, dan ruang untuk kulkas dua pintu.',
    'Letter L, rak botol tarik, kabinet kulkas',
    PVC,
  ],
  [
    'backdrop-oak-marmer',
    'ruang',
    'Backdrop TV kayu minimalis',
    'Backdrop TV',
    'Panel motif marmer dengan lampu di baliknya, kisi kayu, satu ambalan, dan kabinet bawah yang rendah.',
    'Kisi kayu, ambalan, kabinet rendah',
  ],
  [
    'dapur-mungil',
    'dapur',
    'Dapur mungil dengan meja bar',
    'Dapur kecil',
    'Dapurnya mungil, tapi semua fungsinya terpenuhi: kompor, sink, meja bar, dan rak pajang berlampu.',
    'Meja bar, pintu kaca, rak berlampu',
  ],
  [
    'dapur-kayu-minimalis',
    'dapur',
    'Dapur kayu minimalis',
    'Dapur kecil',
    'Satu dinding kabinet motif kayu dengan lampu hangat. Salah satu pintu atasnya membuka ke atas supaya tidak mengganggu.',
    'Pintu angkat, rak bumbu tarik, laci',
  ],
  [
    'dapur-hijau',
    'dapur',
    'Dapur hijau',
    'Kitchen set',
    'Hijau bukan di kebun saja. Kabinet hijau cerah ini diseimbangkan meja dan bingkai abu.',
    'Kabinet hijau, laci, lampu bawah kabinet',
  ],
  [
    'lemari-krem-rias',
    'kamar',
    'Lemari krem dan meja rias',
    'Lemari pakaian',
    'Lemari krem dengan ceruk meja rias bercermin lengkung, lampu sorot, dan stop kontak di sisinya.',
    'Lemari, meja rias, lampu kaki lemari',
  ],
  [
    'dapur-dark-cabinet',
    'dapur',
    'Dark kitchen cabinet',
    'Kitchen set',
    'Kabinet gelap dengan backsplash bata putih yang disorot lampu. Rak piring dan laci ditarik dari bawah meja.',
    'Rak piring tarik, pintu angkat, sink hitam',
  ],
  [
    'backdrop-ruang-tinggi',
    'ruang',
    'Backdrop TV ruang tinggi',
    'Ruang keluarga',
    'Kisi kayu gelap dan panel polos yang naik mengikuti tinggi ruangan, dengan kabinet melayang di bawahnya.',
    'Kisi tinggi, panel marmer, kabinet melayang',
  ],
  [
    'dapur-grey-cabinet',
    'dapur',
    'Grey kitchen cabinet',
    'Kitchen set',
    'Kabinet abu bentuk U dengan meja gelap, backsplash motif marmer, dan rak atas berlampu di atas bar.',
    'Bentuk U, meja bar, rak berlampu',
  ],
  [
    'lemari-karangampel',
    'kamar',
    'Lemari geser minimalis',
    'Karangampel, Indramayu',
    'Lemari putih pintu geser dengan cermin lebar, dipasang di Karangampel. Bagian dalamnya penuh rak dan laci.',
    'Pintu geser, cermin, rak & laci',
    undefined,
    'Karangampel, Indramayu',
  ],
  [
    'mini-bar-kisi',
    'dapur',
    'Dapur gelap dan mini bar kisi',
    'Mini bar',
    'Mini bar kisi kayu terang di depan kabinet abu tua, dengan rak terbuka yang tinggi di salah satu sisinya.',
    'Mini bar, rak terbuka, kabinet letter L',
  ],
  [
    'dapur-backsplash-motif',
    'dapur',
    'Dapur abu backsplash motif',
    'Kitchen set PVC',
    'Dapur letter L dengan keramik motif geometris, oven berdiri, dan rak tarik di samping kompor.',
    'Letter L, rak tarik, lampu bawah kabinet',
    PVC,
  ],
  [
    'desain-dapur-classic',
    'desain',
    'Desain dapur classic putih',
    'Gambar 3D',
    'Rancangan awal dapur American Classic. Letak kompor, sink, dan rak lengkungnya dilihat dulu di gambar sebelum dibuat.',
    'Kitchen set satu dinding',
  ],
  [
    'desain-dapur-hitam-emas',
    'desain',
    'Desain dapur classic hitam emas',
    'Gambar 3D',
    'Rancangan dapur classic dengan backsplash hitam-emas, dibuat sebelum dapur aslinya dipasang.',
    'Kitchen set satu dinding, pintu kaca',
  ],
  [
    'desain-kamar-anak',
    'desain',
    'Desain kamar anak perempuan',
    'Gambar 3D',
    'Rancangan kamar anak dengan rak pajang, lemari, dan meja rias bernuansa pink lembut.',
    'Lemari, rak pajang, meja rias, dipan',
  ],
  [
    'desain-rumah-classic',
    'desain',
    'Desain rumah classic modern',
    'Gambar 3D',
    'Rancangan tampak depan rumah classic modern lengkap dengan carport, pagar, dan tamannya.',
    'Tampak depan, carport, pagar, taman',
  ],
];

const list: Product[] = baris.map(
  ([slug, category, name, place, text, detail, material, lokasi]) => ({
    slug,
    category,
    name,
    place,
    text,
    specs: [
      { label: 'Detail', value: detail },
      ...(material ? [{ label: 'Material', value: material }] : []),
      ...(lokasi ? [{ label: 'Lokasi', value: lokasi }] : []),
    ],
  }),
);

export type ProductFull = Product & { media: Media[]; link: string; date: string };
export const products: ProductFull[] = list.map((x) => {
  const m = proyekMedia[x.slug];
  if (!m) throw new Error(`Media proyek "${x.slug}" belum ada. Jalankan npm run assets.`);
  return { ...x, ...m };
});

/** Foto ke-n dari sebuah proyek */
export const foto = (slug: string, n = 1) => {
  const m = proyekMedia[slug]?.media[n - 1];
  if (!m) throw new Error(`Foto ${slug} #${n} tidak ada`);
  return m;
};

/** Geser gambar 3D / saat dipasang dengan hasil jadinya (slug = slug proyek) */
export const banding = [
  {
    slug: 'american-classic',
    name: 'Dapur American Classic',
    a: 'Gambar 3D',
    b: 'Hasil jadi',
    text: 'Rancangan di awal dan dapur yang akhirnya terpasang.',
  },
  {
    slug: 'classic-putih-hitam',
    name: 'Dapur classic putih hitam',
    a: 'Gambar 3D',
    b: 'Hasil jadi',
    text: 'Bentuk klasiknya tetap, backsplash-nya menjadi hitam polos.',
  },
  {
    slug: 'backdrop-marmer-kayu',
    name: 'Backdrop TV marmer dan kisi kayu',
    a: 'Saat dipasang',
    b: 'Hasil jadi',
    text: 'Dari penyetelan panel sampai lampunya menyala.',
  },
  {
    slug: 'lemari-geser-cermin',
    name: 'Lemari geser bercermin',
    a: 'Saat dipasang',
    b: 'Hasil jadi',
    text: 'Rangka, rak, dan laci dipasang dulu, baru pintu gesernya.',
  },
  {
    slug: 'dapur-abu-kayu',
    name: 'Dapur abu dan kayu',
    a: 'Saat dipasang',
    b: 'Hasil jadi',
    text: 'Dinding yang sama, saat dikerjakan dan setelah selesai.',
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

/** Galeri proses dari postingan Instagram */
export const workshop = [
  story(
    'workshop',
    'Workshop',
    'Dibuat di workshop sendiri',
    'Gambar kerja di meja, alat di dinding, dan rangka yang dirakit satu per satu sebelum dibawa ke rumah Anda.',
    ['Gambar kerja jadi acuan ukuran', 'Perakitan rangka dan kabinet', 'Kitchen set dan lemari'],
  ),
  story(
    'pemasangan',
    'Pemasangan',
    'Dipasang oleh tim kami',
    'Kabinet, panel, dan partisi disetel langsung di lokasi, dari rumah sampai kantor.',
    ['Penyetelan kabinet dan panel', 'Pemasangan lampu', 'Rumah dan ruang kantor'],
  ),
  story(
    'detail',
    'Detail & material',
    'Detail yang membuat beda',
    'Kaca bevel, wall moulding PVC, lemari display, dan bahan PVC yang tahan air untuk kitchen set.',
    ['Kaca bevel untuk wall moulding', 'Wall moulding PVC', 'PVC anti rayap, air, dan jamur'],
  ),
].filter((w) => w.items.length);

export const layanan = [
  {
    icon: 'dapur',
    title: 'Kitchen set',
    text: 'Satu dinding, letter L, bentuk U, sampai mini bar. Bisa juga untuk meja cor yang sudah ada.',
    img: foto('dapur-marmer-abu').thumb,
  },
  {
    icon: 'kamar',
    title: 'Kamar set & lemari',
    text: 'Lemari pakaian, wardrobe, meja rias, dipan, dan wall panel dalam satu tema.',
    img: foto('kamar-set-abu', 2).thumb,
  },
  {
    icon: 'ruang',
    title: 'Backdrop & meja TV',
    text: 'Panel motif marmer, kisi kayu, kabinet melayang, dan rak berlampu untuk ruang keluarga.',
    img: foto('backdrop-krem', 2).thumb,
  },
  {
    icon: 'partisi',
    title: 'Partisi & moulding',
    text: 'Sekat ruangan, area sholat, wall moulding PVC, dan kaca bevel.',
    img: foto('partisi-mushola').thumb,
  },
] as const;

export const prinsip = [
  {
    title: 'Bahan tahan lembap',
    text: 'Pilihan PVC dan aluminium yang anti rayap, anti air, dan anti jamur.',
  },
  {
    title: 'Ada gambarnya dulu',
    text: 'Rancangan 3D membantu Anda melihat bentuk dan warnanya sebelum dibuat.',
  },
  {
    title: 'Mengikuti ruang',
    text: 'Dapur mungil, kamar 3x3, sampai kolong tangga dibuat sesuai ukurannya.',
  },
  {
    title: 'Dipasang tim sendiri',
    text: 'Dari perakitan sampai penyetelan di rumah Anda, dikerjakan tim kami.',
  },
] as const;

export const steps = [
  {
    title: 'Kirim foto ruangan',
    text: 'Ceritakan kebutuhan Anda, sertakan foto dan ukuran ruang bila ada.',
  },
  {
    title: 'Rancangan & bahan',
    text: 'Bentuk, warna, dan bahan dibahas bersama, dibantu gambar rancangannya.',
  },
  {
    title: 'Dibuat di workshop',
    text: 'Rangka, kabinet, dan panel dirakit sesuai gambar kerja.',
  },
  {
    title: 'Dipasang di rumah',
    text: 'Tim kami memasang dan menyetel semuanya sampai siap dipakai.',
  },
] as const;

export const faqs = [
  {
    q: 'Pilih kitchen set PVC atau aluminium?',
    a: 'Keduanya anti rayap, anti air, dan anti jamur. Pilihannya tergantung model, kondisi dapur, dan anggaran. Kirim foto dapur Anda, nanti kami bantu pilihkan.',
  },
  {
    q: 'Dapur saya kecil, apakah bisa?',
    a: 'Bisa. Kami pernah mengerjakan dapur mungil, dapur lorong, sampai dapur di bawah tangga.',
  },
  {
    q: 'Meja dapur saya sudah dicor. Apakah bisa dipasangi kabinet?',
    a: 'Bisa. Kabinet atas dan pintu kabinet bawah dapat dipasang pada meja cor, contohnya proyek "Dapur dengan rak lengkung".',
  },
  {
    q: 'Bisakah melihat gambarnya dulu?',
    a: 'Sampaikan dari awal ya. Beberapa proyek kami dimulai dari gambar 3D, contohnya ada di bagian Proses & hasil.',
  },
  {
    q: 'Melayani daerah mana saja?',
    a: `Kami melayani ${site.area}. Untuk daerah lain, silakan tanyakan dulu.`,
  },
  {
    q: 'Berapa biaya dan lama pengerjaannya?',
    a: 'Tergantung ukuran, bahan, dan modelnya. Kirim foto serta ukuran ruangan Anda supaya bisa kami hitung.',
  },
  {
    q: 'Selain kitchen set, bisa buat apa lagi?',
    a: 'Lemari pakaian, kamar set, meja rias, backdrop dan meja TV, partisi, wall moulding, sampai lemari display toko.',
  },
] as const;
