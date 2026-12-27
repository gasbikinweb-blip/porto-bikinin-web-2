// 35 produk KMB Furniture. Dibuat oleh scripts/kmb-assets/katalog.py; ubah isinya di katalog.txt, bukan di sini.
// Foto: /produk/<slug>.webp (besar) dan /produk/<slug>-k.webp (kartu).
export type CategorySlug = 'sofa' | 'kursi' | 'meja' | 'lemari' | 'tidur' | 'interior';
export type Category = { slug: CategorySlug; name: string; text: string };
export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  text: string;
  /** Ukuran piksel tiap foto; foto pertama = sampul */
  photos: readonly (readonly [number, number])[];
};

export const categories: readonly Category[] = [
  { slug: 'sofa', name: 'Sofa', text: 'Lurus, selonjor, sudut, sampai cinema.' },
  { slug: 'kursi', name: 'Kursi & Bench', text: 'Teras, makan, dan bench berlaci.' },
  { slug: 'meja', name: 'Meja', text: 'Meja tamu, makan, dan kerja.' },
  { slug: 'lemari', name: 'Lemari & Bufet', text: 'Bufet TV, nakas, rak, kitchen set.' },
  { slug: 'tidur', name: 'Dipan', text: 'Lesehan, berlaci, dan tingkat.' },
  { slug: 'interior', name: 'Cermin & Interior', text: 'Meja rias, cermin, partisi, pintu.' },
];

export const products: readonly Product[] = [
  {
    slug: 'sofa-hijau-bludru',
    name: 'Sofa Selonjor Hijau',
    category: 'sofa',
    text: 'Sofa corduroy hijau dengan rangka jati dan aksen rotan.',
    photos: [[1083, 1300]],
  },
  {
    slug: 'sofa-navy-kancing',
    name: 'Sofa Navy Kancing',
    category: 'sofa',
    text: 'Bludru navy dengan sandaran berkancing dan bagian selonjor.',
    photos: [
      [1200, 993],
      [1200, 993],
    ],
  },
  {
    slug: 'sofa-l-zaitun-laci',
    name: 'Sofa L Zaitun Berlaci',
    category: 'sofa',
    text: 'Rangka jati dengan aksen rotan dan laci di bawah dudukan.',
    photos: [
      [1080, 895],
      [1080, 895],
    ],
  },
  {
    slug: 'set-sofa-navy-rotan',
    name: 'Set Sofa Navy Meja Rotan',
    category: 'sofa',
    text: 'Dua sofa dan satu kursi navy, dengan meja jati bersisi rotan.',
    photos: [[960, 716]],
  },
  {
    slug: 'sofa-kayu-corduroy',
    name: 'Sofa Kayu 3-2 Corduroy',
    category: 'sofa',
    text: 'Set 3-2 berkain corduroy cokelat muda, lengan kayu gelap.',
    photos: [[1200, 792]],
  },
  {
    slug: 'sofa-salur-cokelat',
    name: 'Set Sofa Salur Cokelat',
    category: 'sofa',
    text: 'Sandaran beralur tegak, satu set dengan kursi tunggal.',
    photos: [
      [960, 704],
      [960, 896],
    ],
  },
  {
    slug: 'sofa-selonjor-navy',
    name: 'Sofa Selonjor Navy',
    category: 'sofa',
    text: 'Sofa navy dengan bagian selonjor dan kaki kayu.',
    photos: [[960, 935]],
  },
  {
    slug: 'sofa-sudut-bata',
    name: 'Sofa Sudut Bata',
    category: 'sofa',
    text: 'Sofa sudut warna bata dengan kaki kayu dan empat bantal.',
    photos: [[1200, 993]],
  },
  {
    slug: 'sofa-selonjor-krem',
    name: 'Sofa Selonjor Krem',
    category: 'sofa',
    text: 'Sofa L dengan bagian selonjor, dipasangkan meja tamu berlaci rotan.',
    photos: [[1200, 993]],
  },
  {
    slug: 'sofa-jati-tiga-laci',
    name: 'Sofa Jati Tiga Laci',
    category: 'sofa',
    text: 'Rangka jati dengan tiga laci di bawah dudukan.',
    photos: [
      [1200, 993],
      [1200, 993],
    ],
  },
  {
    slug: 'set-sofa-krem-meja-bulat',
    name: 'Set Sofa Krem dan Stool',
    category: 'sofa',
    text: 'Sofa panjang, kursi tunggal, dan stool, mengelilingi meja bulat.',
    photos: [[1200, 993]],
  },
  {
    slug: 'sofa-bed-abu',
    name: 'Sofa Bed Abu Kebiruan',
    category: 'sofa',
    text: 'Sofa tanpa lengan dengan jok berkancing dan dua bantal.',
    photos: [[960, 999]],
  },
  {
    slug: 'sofa-cinema',
    name: 'Sofa Cinema',
    category: 'sofa',
    text: 'Sofa bioskop merah bersusun dengan tempat gelas di lengan.',
    photos: [[1200, 993]],
  },
  {
    slug: 'kursi-teras-hitam',
    name: 'Set Kursi Teras Hitam',
    category: 'kursi',
    text: 'Jati dan rotan hitam doff, dengan meja bulat bersirip.',
    photos: [
      [1080, 895],
      [1080, 895],
      [1080, 895],
    ],
  },
  {
    slug: 'kursi-makan-bludru',
    name: 'Kursi Makan Bludru Biru',
    category: 'kursi',
    text: 'Kursi makan berjok bludru biru, pesanan empat buah.',
    photos: [[1200, 1120]],
  },
  {
    slug: 'kursi-teras-single',
    name: 'Kursi Teras Tunggal Jati',
    category: 'kursi',
    text: 'Kursi santai jati dengan dudukan dan sandaran empuk.',
    photos: [[1200, 993]],
  },
  {
    slug: 'kursi-makan-lengkung',
    name: 'Kursi Makan Sandaran Lengkung',
    category: 'kursi',
    text: 'Kursi makan jati dengan sandaran yang memeluk punggung.',
    photos: [[1080, 895]],
  },
  {
    slug: 'meja-makan-oval-salur',
    name: 'Meja Makan Oval Kaki Salur',
    category: 'meja',
    text: 'Meja oval berkaki salur dengan empat kursi berjok.',
    photos: [
      [1200, 993],
      [1200, 993],
    ],
  },
  {
    slug: 'meja-tamu-marmer',
    name: 'Meja Tamu Bulat Motif Marmer',
    category: 'meja',
    text: 'Dua meja bulat beda tinggi dengan permukaan motif marmer.',
    photos: [
      [1080, 895],
      [1080, 895],
      [1080, 895],
    ],
  },
  {
    slug: 'meja-makan-enam-kursi',
    name: 'Set Meja Makan Enam Kursi',
    category: 'meja',
    text: 'Meja makan jati dengan enam kursi bersandaran rotan.',
    photos: [
      [1080, 895],
      [1080, 895],
      [1080, 895],
    ],
  },
  {
    slug: 'meja-salur-bulat',
    name: 'Meja Bulat Salur Bertumpuk',
    category: 'meja',
    text: 'Sepasang meja bulat, salah satunya berlaci dengan sisi bersalur.',
    photos: [
      [1200, 993],
      [1080, 633],
    ],
  },
  {
    slug: 'bufet-rotan-oval',
    name: 'Bufet Rotan Laci Putih',
    category: 'lemari',
    text: 'Badan jati, pintu rotan oval, dan tiga laci putih.',
    photos: [
      [960, 1024],
      [960, 1024],
      [960, 1127],
    ],
  },
  {
    slug: 'bufet-retro-bulat',
    name: 'Bufet Retro Rotan Bulat',
    category: 'lemari',
    text: 'Bufet TV bersudut lengkung dengan jendela rotan bulat.',
    photos: [[1200, 993]],
  },
  {
    slug: 'kitchen-set',
    name: 'Kitchen Set',
    category: 'lemari',
    text: 'Kabinet atas dan bawah untuk dapur kecil bentuk L.',
    photos: [[960, 1280]],
  },
  {
    slug: 'backdrop-tv',
    name: 'Backdrop TV',
    category: 'lemari',
    text: 'Panel kayu dan rak pajangan dengan lampu tersembunyi.',
    photos: [[1200, 993]],
  },
  {
    slug: 'bufet-retro-rotan',
    name: 'Bufet Jati Retro Rotan',
    category: 'lemari',
    text: 'Cocok untuk meja TV atau bufet ruang tamu.',
    photos: [[1080, 895]],
  },
  {
    slug: 'lemari-dinding',
    name: 'Lemari Dinding dan PVC Salur',
    category: 'lemari',
    text: 'Lemari setinggi dinding dengan panel salur di sisinya.',
    photos: [[978, 1300]],
  },
  {
    slug: 'almari-rotan-3-pintu',
    name: 'Almari Rotan 3 Pintu',
    category: 'lemari',
    text: 'Ukuran 125 x 52 x 190 cm, dengan pintu berpanel rotan.',
    photos: [[1200, 880]],
  },
  {
    slug: 'bufet-minimalis-200',
    name: 'Bufet Jati Minimalis',
    category: 'lemari',
    text: 'Kayu jati ukuran 200 x 50 x 80 cm.',
    photos: [
      [1200, 640],
      [1200, 433],
    ],
  },
  {
    slug: 'dipan-jok-laci',
    name: 'Dipan Jok dan Dua Laci',
    category: 'tidur',
    text: 'Sandaran berjok merah tua dengan dua laci di kaki dipan.',
    photos: [[1080, 894]],
  },
  {
    slug: 'dipan-hitam-laci',
    name: 'Dipan Sandaran Kayu Berlaci',
    category: 'tidur',
    text: 'Warna gelap dengan laci di sisi samping.',
    photos: [[1200, 993]],
  },
  {
    slug: 'dipan-lesehan-sirap',
    name: 'Dipan Lesehan Full Sirap',
    category: 'tidur',
    text: 'Alasnya penuh papan sirap, rendah dan kokoh.',
    photos: [
      [1080, 895],
      [1080, 895],
    ],
  },
  {
    slug: 'cermin-lampu',
    name: 'Cermin Lampu dan Meja Gantung',
    category: 'interior',
    text: 'Cermin berlampu dengan meja gantung bermuka rotan.',
    photos: [[1080, 895]],
  },
  {
    slug: 'set-rias-cermin-abstrak',
    name: 'Set Rias Cermin Abstrak',
    category: 'interior',
    text: 'Cermin berbentuk bebas, meja gantung berlaci, dan stool.',
    photos: [[1080, 895]],
  },
  {
    slug: 'standing-mirror',
    name: 'Standing Mirror Abstrak',
    category: 'interior',
    text: 'Cermin berdiri berlekuk, ada warna kayu dan krem.',
    photos: [[1080, 895]],
  },
];

export const fotoProduk = (slug: string, i = 0, kecil = false) =>
  `/produk/${slug}${i ? `-${i + 1}` : ''}${kecil ? '-k' : ''}.webp`;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
