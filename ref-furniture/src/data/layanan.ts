// Isi halaman /layanan/<slug>. Contohnya diambil dari proyek di ref.ts; tidak ada harga, garansi, atau angka karangan.
import { products, type Category, type ProductFull } from './ref';

export type Faq = { q: string; a: string };
/** Foto proyek: slug di ref.ts dan urutan fotonya (mulai dari 1) */
export type FotoRef = { slug: string; n: number };
export type Denah = 'segaris' | 'L' | 'U' | 'island';

export type Layanan = {
  slug: string;
  kat: Category;
  nama: string;
  ringkas: string;
  title: string;
  description: string;
  h1: string;
  pembuka: string[];
  foto: [FotoRef, FotoRef];
  pilihan: { judul: string; isi: (FotoRef & { nama: string; teks: string; denah?: Denah })[] };
  siapkan: { judul: string; isi: { nama: string; teks: string }[] };
  faqs: Faq[];
  pesan: string;
};

export const proyekLayanan = (l: Pick<Layanan, 'kat'>): ProductFull[] => products.filter((p) => p.category === l.kat);
const jumlah = (kat: Category) => products.filter((p) => p.category === kat).length;

export const layanan: Layanan[] = [
  {
    slug: 'kitchen-set',
    kat: 'dapur',
    nama: 'Kitchen set',
    ringkas: 'Segaris, letter L, bentuk U, sampai dapur dengan island dan mini bar.',
    title: 'Kitchen Set Jogja & Purworejo Custom | REF Furniture',
    description: `Kitchen set custom di Jogja, Purworejo, dan sekitarnya, dibuat sesuai ukuran dapur. Lihat ${jumlah('dapur')} contoh dapur. Konsultasi, survei, dan desain 3D gratis.`,
    h1: 'Kitchen set custom di Jogja & Purworejo',
    pembuka: [
      'Dapur jarang punya ukuran yang sama. Ada yang cuma muat satu garis, ada yang menempel ke tangga, ada juga yang cukup lega untuk island. Karena itu kitchen set kami dibuat dari ukuran dapur Anda, bukan dari ukuran jadi.',
      'Susunannya digambar 3D dulu. Setelah warna, bahan, dan isinya cocok, kabinet dirakit di workshop kami di Bagelen, Purworejo, lalu dipasang di rumah Anda.',
    ],
    foto: [{ slug: 'dapur-japandi-cangkrep', n: 1 }, { slug: 'dapur-biru-wates', n: 1 }],
    pilihan: {
      judul: 'Pilih bentuk yang pas dengan dapurnya',
      isi: [
        { slug: 'dapur-segaris-sedayu', n: 1, denah: 'segaris', nama: 'Segaris', teks: 'Semua menempel di satu dinding, cocok untuk dapur sempit atau memanjang. Contohnya dapur 2 meter di Sedayu, Bantul, yang tetap punya rak botol dan laci bertingkat.' },
        { slug: 'dapur-sudut-sleman', n: 1, denah: 'L', nama: 'Letter L', teks: 'Memakai dua dinding, jadi kompor dan wastafel bisa dipisah. Sudutnya tetap terpakai, misalnya untuk rak terbuka seperti dapur di Sleman ini.' },
        { slug: 'dapur-kabinet-bawah-u', n: 1, denah: 'U', nama: 'Bentuk U', teks: 'Tiga sisi ruangan menjadi meja kerja. Pas untuk yang sering masak banyak dan butuh tempat menyiapkan bahan.' },
        { slug: 'dapur-island-kayu', n: 1, denah: 'island', nama: 'Island & mini bar', teks: 'Meja tambahan di tengah atau di tepi dapur, bisa sekaligus jadi pembatas dengan ruang makan. Dapur di Yogyakarta ini memakai lahan 2 x 3 m.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu dicek sebelum pesan kitchen set',
      isi: [
        { nama: 'Panjang tiap dinding', teks: 'Ukur dinding yang akan dipakai dan tinggi sampai plafon. Perkiraan kasar cukup, nanti diukur ulang saat survei.' },
        { nama: 'Titik air, gas, dan listrik', teks: 'Foto posisi keran, pembuangan, tabung gas, dan stopkontak. Letak wastafel dan kompor biasanya mengikuti titik ini.' },
        { nama: 'Ukuran kulkas dan alat lain', teks: 'Catat lebar dan tinggi kulkas, dispenser, microwave, atau oven yang ingin dimasukkan ke kabinet.' },
        { nama: 'Meja dapur lama', teks: 'Kalau meja cor atau keramiknya masih bagus, bisa dibuatkan kabinet bawah saja supaya lebih hemat.' },
      ],
    },
    faqs: [
      { q: 'Kitchen set yang tahan air pakai bahan apa?', a: 'PVC board. Bahannya tahan air, jadi cocok untuk kabinet bawah dan area wastafel. Permukaannya dilapisi HPL, sehingga pilihan warnanya tetap banyak.' },
      { q: 'Bisa pesan kabinet bawahnya saja?', a: 'Bisa. Beberapa proyek kami hanya berupa kabinet bawah, memakai meja dapur yang sudah ada. Pilihan ini lebih hemat.' },
      { q: 'Isi kabinetnya bisa minta apa saja?', a: 'Laci sendok, rak piring, rak botol, rak bumbu, rak gas, dan laci bawah wastafel. Fitur ini bebas Anda minta tanpa tambahan biaya.' },
      { q: 'Dapur saya cuma 2 meter, apakah bisa?', a: 'Bisa. Kami pernah membuat dapur segaris sepanjang 1,8 m dan 2 m, lengkap dengan laci.' },
      { q: 'Berapa harga kitchen set?', a: 'Tergantung panjang, bahan, dan isinya. Kirim ukuran dan foto dapur lewat WhatsApp untuk minta perkiraan. Konsultasi, survei, dan desain 3D gratis.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin pesan kitchen set. Boleh dibantu perkiraan dan desainnya?',
  },
  {
    slug: 'lemari',
    kat: 'lemari',
    nama: 'Lemari custom',
    ringkas: 'Pintu ayun, pintu geser, lemari sudut, dan rak di bawah tangga.',
    title: 'Lemari Custom Jogja & Purworejo, Sampai Plafon | REF Furniture',
    description: `Lemari pakaian custom di Jogja, Purworejo, dan sekitarnya: pintu geser, lemari sudut, lemari sampai plafon, dan rak bawah tangga. ${jumlah('lemari')} contoh proyek.`,
    h1: 'Lemari custom yang pas sampai plafon',
    pembuka: [
      'Lemari jadi sering menyisakan celah di atas dan di samping, yang akhirnya penuh debu. Lemari custom dibuat selebar dinding dan setinggi plafon, sehingga celah itu berubah jadi tempat simpan.',
      'Isinya juga Anda yang atur: lebih banyak gantungan, lebih banyak rak lipatan, atau laci. Bisa menyambung dengan meja rias dan cermin.',
    ],
    foto: [{ slug: 'lemari-palagan', n: 1 }, { slug: 'lemari-nitipuran', n: 1 }],
    pilihan: {
      judul: 'Model lemari yang pernah kami buat',
      isi: [
        { slug: 'lemari-wonosari', n: 1, nama: 'Selebar dinding', teks: 'Saat tertutup terlihat seperti panel kayu polos. Lemari 3 x 3 m di Wonosari ini punya gantungan yang bisa ditarik turun, rak, dan laci di dalamnya.' },
        { slug: 'lemari-geser-cangkrep', n: 1, nama: 'Pintu geser', teks: 'Daun pintunya tidak membuka ke depan, jadi cocok kalau jarak lemari dan ranjang sempit. Contohnya lemari 3,3 x 2,4 m di Cangkrep, Purworejo.' },
        { slug: 'lemari-meja-rias', n: 1, nama: 'Menyatu dengan meja rias', teks: 'Lemari, cermin, dan meja dalam satu susunan. Kamar kecil jadi tidak perlu banyak perabot terpisah.' },
        { slug: 'lemari-bawah-tangga', n: 1, nama: 'Bawah tangga', teks: 'Mengikuti kemiringan tangga. Yang ini tampak seperti rak buku, padahal di belakangnya ada rak sepatu dan gudang.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu dicek sebelum pesan lemari',
      isi: [
        { nama: 'Lebar dinding dan tinggi plafon', teks: 'Ukur di dua titik kalau dindingnya terlihat miring. Sebutkan juga kalau ada lis plafon atau balok.' },
        { nama: 'Jarak ke ranjang', teks: 'Dari sini ketahuan apakah pintu ayun masih nyaman dibuka atau lebih baik pintu geser.' },
        { nama: 'Isi lemari sekarang', teks: 'Lebih banyak baju gantung, baju lipat, atau tas? Pembagian rak dan gantungan mengikuti kebiasaan Anda.' },
        { nama: 'Stopkontak dan saklar', teks: 'Kalau ada di dinding yang akan tertutup lemari, beri tahu kami supaya letaknya ikut dipikirkan.' },
      ],
    },
    faqs: [
      { q: 'Lebih bagus pintu geser atau pintu ayun?', a: 'Pintu geser cocok untuk kamar sempit karena tidak butuh ruang di depannya. Pintu ayun membuat seluruh isi lemari terlihat sekaligus saat dibuka. Kirim ukuran kamarnya, nanti kami bantu pilih.' },
      { q: 'Bisa dipasang cermin?', a: 'Bisa, di pintu ayun, pintu geser, atau di bagian tengah lemari. Contohnya ada di kumpulan proyek di halaman ini.' },
      { q: 'Apakah lemarinya bisa sampai plafon?', a: 'Bisa. Kabinet atas biasanya dipakai untuk koper, selimut, atau barang yang jarang diambil.' },
      { q: 'Bahan lemarinya apa?', a: 'Antara lain multiplek dan PVC board dengan lapisan HPL. Motifnya bisa kayu, putih, krem, atau abu.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin pesan lemari custom. Boleh dibantu perkiraan dan desainnya?',
  },
  {
    slug: 'kamar-set',
    kat: 'kamar',
    nama: 'Kamar set',
    ringkas: 'Kamar utama, kamar anak, meja rias, dan kamar kost beberapa unit.',
    title: 'Kamar Set Custom Jogja & Purworejo | REF Furniture',
    description: `Kamar set custom di Jogja, Purworejo, dan sekitarnya: dipan, sandaran, panel dinding, meja rias, dan lemari. Untuk rumah, villa, dan kost. ${jumlah('kamar')} contoh proyek.`,
    h1: 'Kamar set custom untuk rumah, villa & kost',
    pembuka: [
      'Dipan, nakas, panel dinding, meja, dan lemari yang dibeli satu per satu sering beda warna dan beda tinggi. Kalau dirancang bersama, semuanya segaris dan ruang geraknya masih ada.',
      'Kami mengerjakan satu kamar utama, sepasang kamar anak, sampai 19 kamar kost dengan warna yang seragam.',
    ],
    foto: [{ slug: 'kamar-purworejo', n: 1 }, { slug: 'meja-rias-cangkrep', n: 1 }],
    pilihan: {
      judul: 'Kamar siapa yang mau dibuat?',
      isi: [
        { slug: 'kamar-utama-palagan', n: 1, nama: 'Kamar utama', teks: 'Panel di belakang ranjang, nakas, rak berlampu, dan lemari tinggi. Kamar villa di Palagan, Sleman, ini memakai panel motif marmer.' },
        { slug: 'kamar-anak-ungu', n: 1, nama: 'Kamar anak', teks: 'Meja belajar, lemari, dan panel dinding dalam warna kesukaan anak. Bisa dibuat sepasang untuk kakak dan adik.' },
        { slug: 'kamar-kost-palagan', n: 1, nama: 'Kamar kost', teks: 'Dipan, meja, lemari, panel TV, dan dapur kecil untuk beberapa kamar sekaligus. Kami pernah mengerjakan 4 dan 19 kamar.' },
        { slug: 'meja-rias-kayu-lampu', n: 1, nama: 'Meja rias saja', teks: 'Tidak harus satu kamar penuh. Meja rias dengan cermin berlampu dan laci juga bisa dipesan sendiri.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu dicek sebelum pesan kamar set',
      isi: [
        { nama: 'Ukuran kasur', teks: 'Kasur 120, 160, atau 180? Dipan dan sandaran mengikuti kasur yang sudah Anda punya.' },
        { nama: 'Letak pintu dan jendela', teks: 'Foto kamar dari dua sudut sudah cukup untuk melihat dinding mana yang bisa dipakai.' },
        { nama: 'Posisi AC dan stopkontak', teks: 'Panel dinding, lampu, dan nakas disusun supaya stopkontak tetap mudah dijangkau.' },
        { nama: 'Jumlah kamar', teks: 'Untuk kost atau villa, sebutkan jumlah unit dan apakah semua kamar berukuran sama.' },
      ],
    },
    faqs: [
      { q: 'Apakah melayani isi kamar kost?', a: 'Ya. Kami pernah mengerjakan 19 kamar kost di Yogyakarta dan 4 kamar di Palagan: dipan, meja, dan lemari dengan warna yang seragam.' },
      { q: 'Kamar saya sempit, apa yang bisa dibuat?', a: 'Dipan berlaci, meja rias yang menyambung ke lemari, dan lemari pintu geser membantu menghemat tempat. Untuk kamar anak, ada juga dipan dengan kasur kedua yang bisa ditarik.' },
      { q: 'Apakah harus satu kamar penuh?', a: 'Tidak. Kami juga pernah membuat meja rias saja. Sebutkan bagian yang Anda butuhkan saat konsultasi.' },
      { q: 'Apakah kasurnya termasuk?', a: 'Tanyakan lewat WhatsApp saat konsultasi, supaya jelas apa saja yang masuk dalam pesanan Anda.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin membuat kamar set. Boleh dibantu perkiraan dan desainnya?',
  },
  {
    slug: 'backdrop-tv',
    kat: 'keluarga',
    nama: 'Backdrop TV & partisi',
    ringkas: 'Panel marmer, kisi kayu, rak berlampu, dan penyekat ruang.',
    title: 'Backdrop TV & Partisi Jogja, Purworejo | REF Furniture',
    description: `Backdrop TV dan partisi ruangan custom di Jogja, Purworejo, dan sekitarnya: panel marmer, kisi kayu, rak berlampu, dan kabinet gantung. ${jumlah('keluarga')} contoh proyek.`,
    h1: 'Backdrop TV & partisi untuk ruang keluarga',
    pembuka: [
      'Dinding TV adalah bagian rumah yang paling sering dilihat, dan paling sering berantakan karena kabel. Backdrop merapikan keduanya: layar punya latar, kabel masuk ke dalam panel, dan ada tempat untuk pajangan.',
      'Ukurannya bebas, dari dua rak gantung dan satu kabinet kecil sampai panel yang menutup dinding tinggi.',
    ],
    foto: [{ slug: 'backdrop-purworejo', n: 1 }, { slug: 'partisi-kisi-kayu', n: 1 }],
    pilihan: {
      judul: 'Gaya yang bisa dipadukan',
      isi: [
        { slug: 'backdrop-marmer-lis-emas', n: 1, nama: 'Motif marmer', teks: 'Membuat dinding terlihat terang dan rapi. Di sini marmer putih dipadu garis emas dan kabinet gantung bersudut lengkung.' },
        { slug: 'backdrop-minimalis', n: 1, nama: 'Panel polos dan kisi kayu', teks: 'Lebih tenang dan mudah dipadukan dengan sofa apa saja. Kisi kayu di samping memberi kesan hangat.' },
        { slug: 'backdrop-rak-pajangan', n: 1, nama: 'Dengan rak pajangan', teks: 'Rak berlampu di kiri dan kanan untuk piala, foto, atau koleksi. Cocok untuk dinding yang lebar.' },
        { slug: 'partisi-kisi-kayu', n: 1, nama: 'Partisi ruangan', teks: 'Memisahkan ruang tamu dan ruang keluarga tanpa menutup cahaya. Bisa diberi rak kecil di sela kisinya.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu dicek sebelum pesan backdrop TV',
      isi: [
        { nama: 'Ukuran TV', teks: 'Sebutkan ukuran layar yang sekarang, dan kalau ada rencana ganti yang lebih besar.' },
        { nama: 'Lebar dan tinggi dinding', teks: 'Dinding tinggi atau ruang dengan mezanin bisa dipanel sampai atas, seperti salah satu proyek di halaman ini.' },
        { nama: 'Stopkontak dan kabel antena', teks: 'Foto letaknya, supaya jalur kabel bisa disembunyikan di balik panel.' },
        { nama: 'Barang yang mau dipajang', teks: 'Speaker, koleksi, atau buku menentukan jumlah dan kedalaman raknya.' },
      ],
    },
    faqs: [
      { q: 'Apakah kabel TV bisa disembunyikan?', a: 'Umumnya bisa, dengan melewatkan kabel di belakang panel menuju kabinet bawah. Letak stopkontak dicek dulu saat survei.' },
      { q: 'Bisa menyembunyikan pintu di dalam backdrop?', a: 'Bisa. Kami pernah membuat backdrop dengan pintu kamuflase di Jalan Kaliurang, Yogyakarta, yang menyatu dengan panel kayunya.' },
      { q: 'Bisa dipasang lampu?', a: 'Bisa. Lampunya dipasang di rak, di balik panel, atau di bawah kabinet gantung. Contohnya terlihat di sebagian besar proyek di halaman ini.' },
      { q: 'Dindingnya kecil, apakah masih cocok?', a: 'Masih. Pilihan ringkasnya berupa dua rak gantung dan satu kabinet TV.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin membuat backdrop TV / partisi. Boleh dibantu perkiraan dan desainnya?',
  },
  {
    slug: 'interior-usaha',
    kat: 'usaha',
    nama: 'Interior toko, kafe & kantor',
    ringkas: 'Meja kasir, etalase, rak pajangan, dan meja pelayanan.',
    title: 'Interior Toko, Kafe & Kantor Jogja, Purworejo | REF Furniture',
    description: `Interior toko, kafe, barbershop, dan kantor di Jogja, Purworejo, dan Magelang. Meja kasir, etalase, rak pajangan, sampai backdrop. ${jumlah('usaha')} contoh proyek.`,
    h1: 'Interior toko, kafe & kantor yang siap dipakai',
    pembuka: [
      'Tempat usaha punya kebutuhan yang berbeda dari rumah: pembeli harus mudah melihat barang, kasir harus mudah bergerak, dan orang harus langsung ingat tempatnya.',
      'Kami pernah mengerjakan kedai es krim, barbershop, butik baju pengantin, toko kacamata, toko roti, sampai kantor pelayanan desa.',
    ],
    foto: [{ slug: 'kedai-es-krim-magelang', n: 1 }, { slug: 'barbershop-kulon-progo', n: 1 }],
    pilihan: {
      judul: 'Contoh per jenis usaha',
      isi: [
        { slug: 'meja-kafe-kulon-progo', n: 1, nama: 'Kafe & kedai', teks: 'Meja kasir, etalase, dan tempat duduk. Untuk kafe di pendopo joglo di Kulon Progo ini, mejanya dibuat bersudut lengkung.' },
        { slug: 'toko-kacamata-magelang', n: 1, nama: 'Toko & butik', teks: 'Rak dinding berlampu, etalase kaca, dan rak gantung. Barang jadi mudah dilihat dari pintu masuk.' },
        { slug: 'barbershop-kulon-progo', n: 2, nama: 'Barbershop & salon', teks: 'Cermin berlampu, meja alat, dan meja kasir dalam satu tema warna.' },
        { slug: 'kantor-desa-sokoagung', n: 1, nama: 'Kantor & pelayanan', teks: 'Meja pelayanan panjang, backdrop bertuliskan nama kantor, dan partisi bermotif potongan laser.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu disiapkan untuk interior usaha',
      isi: [
        { nama: 'Ukuran ruang dan foto', teks: 'Sertakan pintu masuk, jendela, dan tiang. Denah sederhana di kertas juga cukup.' },
        { nama: 'Barang dan alat', teks: 'Daftar mesin kopi, kulkas, komputer kasir, atau jumlah barang yang dipajang.' },
        { nama: 'Logo dan warna usaha', teks: 'Kirim filenya kalau sudah ada, supaya desain 3D langsung memakai identitas usaha Anda.' },
        { nama: 'Rencana tanggal buka', teks: 'Sampaikan sejak awal, supaya jadwal produksi dan pemasangan bisa dibicarakan dari sekarang.' },
      ],
    },
    faqs: [
      { q: 'Apakah bisa mengerjakan satu ruangan penuh?', a: 'Bisa. Kedai es krim di Mertoyudan, Magelang, kami kerjakan dalam satu tema: meja kasir, dinding, dan tempat duduk.' },
      { q: 'Bisa lihat desainnya dulu?', a: 'Bisa. Desain 3D dibuatkan gratis. Di halaman Proyek ada beberapa gambar desain yang bisa dibandingkan dengan hasil jadinya.' },
      { q: 'Apakah melayani kantor desa atau instansi?', a: 'Ya. Kami pernah membuat meja pelayanan dan backdrop untuk Kantor Desa Sokoagung dan kantor desa di Grabag, Purworejo.' },
      { q: 'Toko saya sedang buka, apakah bisa dikerjakan?', a: 'Kabinet dan rak dirakit di workshop kami, jadi yang dilakukan di tempat Anda terutama pemasangannya. Jadwalnya bisa dibicarakan lewat WhatsApp.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin membuat interior tempat usaha. Boleh dibantu perkiraan dan desainnya?',
  },
  {
    slug: 'pintu-hpl',
    kat: 'pintu',
    nama: 'Pintu HPL',
    ringkas: 'Pintu kamar, pintu kupu tarung, pintu geser, dan kusennya.',
    title: 'Pintu HPL Jogja & Purworejo, Plus Kusen | REF Furniture',
    description: `Pintu HPL custom di Jogja, Purworejo, dan sekitarnya: pintu kamar, kupu tarung, pintu berkaca, dan pintu geser, bisa sekalian kusennya. ${jumlah('pintu')} contoh proyek.`,
    h1: 'Pintu HPL custom, bisa sekalian kusennya',
    pembuka: [
      'Pintu HPL adalah pintu yang permukaannya dilapisi lembaran bermotif. Pilihan warna dan motifnya banyak, jadi pintu bisa dibuat senada dengan lemari dan panel di ruangan yang sama.',
      'Bisa dipesan satu daun untuk kamar, dua daun untuk pintu depan, atau beberapa unit sekaligus untuk satu rumah.',
    ],
    foto: [{ slug: 'pintu-hpl-garis-hitam', n: 1 }, { slug: 'pintu-hpl-gedongkuning', n: 1 }],
    pilihan: {
      judul: 'Jenis pintu yang pernah kami pasang',
      isi: [
        { slug: 'pintu-hpl-kebon-agung', n: 1, nama: 'Pintu kamar', teks: 'Satu daun, polos atau dengan garis. Sepasang pintu motif kayu cokelat ini dipasang di Kebon Agung, Sleman.' },
        { slug: 'pintu-kupu-tarung', n: 1, nama: 'Kupu tarung', teks: 'Dua daun yang membuka dari tengah, biasanya untuk pintu depan. Garis logam tipis membuatnya tidak terlalu polos.' },
        { slug: 'pintu-hpl-kaca', n: 1, nama: 'Dengan kaca', teks: 'Kaca kecil di tengah membuat isi ruangan tetap terlihat. Cocok untuk ruang praktik, kelas, atau kantor.' },
        { slug: 'pintu-geser-partisi', n: 1, nama: 'Pintu geser', teks: 'Menyatu dengan partisi, untuk menutup area di dekat dapur tanpa memakan tempat.' },
      ],
    },
    siapkan: {
      judul: 'Yang perlu dicek sebelum pesan pintu',
      isi: [
        { nama: 'Lebar dan tinggi lubang', teks: 'Ukur bagian dalam kusen kalau kusennya dipakai lagi, atau lubang dinding kalau kusennya baru.' },
        { nama: 'Kusen lama atau baru', teks: 'Sebutkan apakah kusennya ikut diganti. Pintu dan kusen HPL bisa dibuat dengan motif yang sama.' },
        { nama: 'Arah bukaan', teks: 'Membuka ke dalam atau ke luar, engsel di kiri atau kanan. Foto pintu lama sudah membantu.' },
        { nama: 'Letak pintu', teks: 'Sebutkan kalau pintunya untuk kamar mandi atau terkena hujan, supaya bahannya disesuaikan.' },
      ],
    },
    faqs: [
      { q: 'Apa kelebihan pintu HPL dibanding pintu kayu biasa?', a: 'Motif dan warnanya banyak, permukaannya sudah jadi sehingga tidak perlu dicat atau dipelitur, dan mudah dibuat senada dengan furniture lain.' },
      { q: 'Apakah kusennya sekalian?', a: 'Bisa sekalian. Kami pernah memasang 3 unit pintu lengkap dengan kusen HPL di Gedongkuning, Yogyakarta. Pintu juga bisa dipadukan dengan kusen aluminium.' },
      { q: 'Bisa pesan satu pintu saja?', a: 'Silakan kirim ukuran dan lokasinya lewat WhatsApp, nanti kami kabari kemungkinan dan perkiraannya.' },
      { q: 'Cocok untuk kamar mandi?', a: 'Sebutkan dari awal kalau pintunya untuk area basah, supaya kami bisa menyarankan bahan yang sesuai.' },
    ],
    pesan: 'Halo REF Furniture, saya ingin pesan pintu HPL. Boleh dibantu perkiraannya?',
  },
];

export const hrefLayanan = (slug: string) => `/layanan/${slug}`;
