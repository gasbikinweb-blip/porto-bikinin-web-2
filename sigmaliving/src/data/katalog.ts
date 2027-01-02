// Konten website Sigma Living. Sumber: caption, foto, dan video Instagram @sigmaliving00 (Nov 2021 – Des 2026).
// Tidak ada harga atau testimoni karangan. Nama pemilik rumah sengaja tidak ditulis.
import { posts, type Media } from './media.generated';

export const site = {
  name: 'Sigma Living',
  city: 'Tuban, Jawa Timur',
  instagram: 'https://www.instagram.com/sigmaliving00/',
  igHandle: '@sigmaliving00',
  threads: 'https://www.threads.com/@sigmaliving00',
  // TODO: ganti dengan alamat kantor/workshop setelah dikonfirmasi pemilik
  maps: 'https://www.google.com/maps/search/?api=1&query=Tuban%2C%20Jawa%20Timur',
  mapsEmbed: 'https://www.google.com/maps?q=Tuban%2C%20Jawa%20Timur&z=12&hl=id&output=embed',
} as const;

/** Tiga halaman website */
export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/proyek/', label: 'Proyek' },
  { href: '/cara-kerja/', label: 'Cara kerja & kontak' },
] as const;

export type Category = 'ruang' | 'kamar' | 'dapur' | 'usaha' | 'rumah' | 'luar';
/** jadi = foto/video hasil di lapangan; desain = gambar rancangan 3D */
export type Status = 'jadi' | 'desain';
export const labelStatus: Record<Status, string> = {
  jadi: 'Hasil jadi',
  desain: 'Gambar desain',
};

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'ruang', label: 'Ruang tamu & makan' },
  { id: 'kamar', label: 'Kamar & wardrobe' },
  { id: 'dapur', label: 'Dapur & kamar mandi' },
  { id: 'usaha', label: 'Tempat usaha & publik' },
  { id: 'rumah', label: 'Rumah' },
  { id: 'luar', label: 'Kanopi, atap & taman' },
];

// slug | nama | baris kecil | uraian | pekerjaan | bahan & detail | status | "<kode post>:<nomor foto,...>" (tanpa nomor = semua)
// Foto pertama jadi sampul. Kode INT, RAW, WIP = sorotan Instagram.
const daftar: Record<Category, string> = {
  ruang: `
backdrop-tv-led | Backdrop TV panel kayu dan LED | Ruang tamu | Panel terang dan kisi gelap dibagi garis lampu dari lantai sampai plafon. Kabinet rendahnya menyimpan semua barang di balik pintu dan laci. | Panel dinding, kabinet, dan lampu | Panel motif kayu, LED tidak langsung, engsel dan laci tertutup | jadi | Dc-Tt9NCQ0Y:1,3,4,5,2,6
ruang-makan-cermin | Ruang makan berpanel cermin | Ruang makan | Kisi krem berselang dengan cermin tinggi, diapit panel cokelat tua, membuat ruang makan terasa lebih lebar. | Panel dinding ruang makan | Kisi krem dan cokelat tua, cermin | jadi | DfQsgcXiS1w:1,3,2
meja-kerja-bangku | Meja kerja menyatu dengan bangku | Ruang kerja di rumah | Meja, rak melengkung, lemari, dan bangku berlaci dibuat menyambung di satu dinding. | Furnitur custom | Motif kayu chevron, abu muda, bangku berjok | jadi | De4PPTwCXMe:1,3,2
dinding-musala | Dinding musala lengkung | Musala rumah | Bingkai lengkung dengan kisi putih dan lampu di tepinya, dilengkapi kaligrafi emas dan rak kecil di kedua sisi. | Panel dinding dan rak | Kisi putih, LED, kaligrafi emas | jadi | De4PPTwCXMe:4,5
bangku-merah | Bangku dan rak merah marun | Foyer | Bangku lonjong berlaci dengan jok beludru, senada dengan dua rak dindingnya. | Furnitur custom | Finishing merah marun, jok beludru, panel dan kisi krem | jadi | DfwEquzibdx
ruang-makan-panel-gelap | Ruang makan panel gelap | Ruang makan | Panel cokelat tua mengapit bidang cermin, dengan pilihan bentuk yang berganti di videonya. | Desain interior | Panel cokelat tua, cermin | desain | DblDRo4JiLa
ruang-keluarga-tinggi | Ruang keluarga dua lantai | Ruang keluarga | Dinding TV setinggi plafon berlapis motif marmer dan kayu, dengan rak pajang di sisinya. | Desain interior | Motif marmer, panel kayu, rak pajang | desain | CWVpfo_JVQX CWVpUafpJ0K
ruang-makan-taman | Ruang makan menghadap taman | Ruang makan | Meja kayu panjang di samping pintu kaca lipat, dengan cermin potongan miring di dindingnya. | Desain interior | Panel kayu, cermin, pintu kaca lipat | desain | CWVpdpXpn_P
ruang-bawah-tangga | Ruang makan di bawah tangga | Rumah dengan void | Tangga kayu tanpa penutup membiarkan cahaya void turun sampai ke ruang makan. | Desain interior | Lantai kayu, tangga kayu, taman dalam | desain | RAW:1,2
`,
  kamar: `
kamar-japandi | Kamar tidur japandi | Kamar tidur | Kisi kayu terang, meja rias melayang, dan cermin oval berlampu. Di bawah ranjang ada panggung kayu dengan cahaya lembut. | Furnitur custom satu kamar | Motif kayu terang, abu muda, sandaran berjok, LED | jadi | DgKVs1wiZvr:2,1,3,4
kamar-astronaut | Kamar anak tema astronaut | Kamar anak | Lemari sampai plafon, meja belajar, dan ranjang dalam warna biru tenang dan abu muda. | Desain, bangun, dan interior | Biru dan abu muda, LED, lemari penuh | desain | DcLr5BMCccb INT:2
wardrobe-meja-rias | Wardrobe dengan meja rias | Walk-in closet | Lemari kaca berlampu mengapit lorong menuju meja rias, dengan rak tas di sudut yang melengkung. | Furnitur tanam | Cokelat dan abu, pintu kaca, LED | desain | DcNFM9cCQUH:1,3,2
kamar-marmer-kayu | Kamar tidur marmer dan kayu | Kamar tidur | Belakang ranjang memakai garis marmer dan kayu berselang, menyambung ke lemari dan meja rias. | Desain interior | Motif marmer, panel kayu, lis emas | desain | CWVp3rQpIiM CWVqABIJisH
ruang-kerja-rumah | Ruang kerja pribadi | Ruang kerja | Meja dua muka di depan lemari gantung, dengan warna bata di dindingnya. | Desain interior | Motif marmer, panel kayu, lis emas | desain | CWVp8_hJDI7
`,
  dapur: `
dapur-l-abu | Dapur L abu dan kayu | Dapur | Kabinet sampai plafon, rak piring berlampu, tempat kulkas, dan meja bar kecil dalam satu rangkaian. | Kitchen set custom | Abu krem, motif kayu, meja motif marmer, LED | jadi | DgJdsvBid0o:1,2,3,4,5,6
meja-jendela | Meja dan kabinet di jendela | Pantry | Meja panjang dipasang pas di bawah jendela, dengan kabinet gantung di atasnya. | Furnitur custom | Abu, motif kayu | jadi | De4PPTwCXMe:6
dapur-klasik | Dapur klasik dengan meja bar | Dapur | Pintu kabinet berlis, meja bar untuk dua orang, dan rak gantung di atasnya. | Desain interior | Abu muda, motif marmer, handle emas | desain | Cnsszb-vUVw INT:1
kamar-mandi-travertine | Kamar mandi warna travertine | Kamar mandi | Motif marmer dan kayu dipisah sekat kaca, dengan cahaya di balik cermin. | Desain interior | Motif marmer dan kayu, kaca, LED | desain | Db12YItCWtF:3,4
area-cuci-taman | Area cuci dengan taman kecil | Area cuci | Satu sudut untuk mesin cuci dan tanaman, diterangi cahaya dari atap kaca. | Desain area cuci | Dinding krem, deck kayu, atap kaca | desain | Db4VY1VJ51F
`,
  usaha: `
wallpanel-puskesmas | Panel dinding Puskesmas Jenu | Puskesmas Jenu, Tuban | Kisi cokelat kemerahan dan bidang krem dipisah garis lampu, menyatu dengan plafon bertingkat. | Panel dinding custom | Kisi cokelat kemerahan, panel krem, lis emas, LED | jadi | Dgi-XpGEp-2
powder-room-kafe | Powder room kafe | Yennis Cake & Breven Coffee | Kisi putih, wastafel melayang, dan lampu di celah plafon untuk kamar kecil pengunjung. | Interior kamar kecil | Kisi putih, lantai motif kayu, batu koral | jadi | Dd7yW77iTY6
warkop-barbershop | Barbertopia & Warkop Naik Kelas | Cabang Tuban | Warkop di bawah dan area duduk di balkon, dengan fasad gelap yang menyatukan dua usaha. | Desain dan bangun | Fasad gelap, jendela lengkung, kisi besi | desain | Dd_W1z7iZoR:3,2,1
butik-batik | Butik Sinung Batik | Butik | Rak dinding berlampu, meja pajang di tengah, dan meja kasir berkisi kayu. | Desain interior | Motif kayu gelap, lantai motif marmer, LED | desain | Dc94sDMiQl-
klinik-pratama | Klinik pratama | Klinik | Alur pasien dan kendaraan dipikirkan sejak denah, lalu dibungkus fasad berkisi kayu. | Desain bangunan | Fasad kisi, roster, kaca | desain | DbCStQyiSOW:1,2,4,3
masjid-kerawang | Masjid berfasad kerawang | Masjid | Bidang putih berlubang menyaring cahaya siang, dan menyala dari dalam saat malam. | Desain Sigma Studio | Kerawang putih, roster bata | desain | CgLXWImPBEw CgJq_XFPh4B
bengkel-mobil | Bengkel mobil di Tuban | Bengkel | Area parkir, ruang kerja, dan jalur kendaraan diatur supaya kegiatan bengkel tetap lancar. | Desain bangunan | Fasad abu, atap lebar | desain | RAW:3,4
`,
  rumah: `
rumah-klasik-modern | Rumah klasik modern | Rumah dua lantai | Lis klasik di dinding putih, pagar berukir, dan lampu fasad yang diatur satu per satu. | Desain rumah | Dinding putih berlis, atap gelap, pagar besi | desain | DbPPwTlE_5x:2,1,3,4,5
rumah-terakota | Rumah travertine dan terakota | Rumah dua lantai | Lahan sempit dengan balkon di depan. Warna terakota jadi aksen di antara batu dan dinding putih. | Desain rumah | Travertine, terakota, pagar besi | desain | Db12YItCWtF:1,2
rumah-tropis-700 | Rumah tropis modern 700 m² | Rumah dua lantai | Atap lebar, kisi kayu, dan batu gelap dengan taman di sekelilingnya. | Desain rumah | Marmer, kayu, logam cokelat | desain | RAW:5,6
rumah-joglo | Rumah joglo | Rumah satu lantai | Atap joglo dengan teras lebar dan gerbang besi. | Desain Sigma Studio | Atap joglo, kayu, pagar besi | desain | Cfk2uNOFK8S
rumah-klasik-putih | Rumah klasik putih | Rumah dua lantai | Fasad putih yang simetris, dengan balkon panjang dan kanopi di tengah. | Desain Sigma Studio | Dinding putih berlis, atap gelap | desain | CfikoMBvnwg CfikjpNP_6a
rumah-pilar | Rumah berpilar | Rumah satu lantai | Pilar ganda dan lis bertingkat membentuk teras depan yang megah. | Desain Sigma Studio | Pilar dan lis klasik | desain | CgBwML5OQF8 CgE0mvbvIwv
rumah-kolam-tropis | Rumah dengan kolam tropis | Rumah dua lantai | Jalur kayu, kolam kecil, dan tanaman rapat di sisi rumah. | Desain Sigma Studio | Beton, kayu, roster | desain | Cf-OvAVP3Hp
rumah-atap-miring | Rumah satu lantai atap miring | Rumah satu lantai | Gerbang kayu lipat menutup carport, jadi muka rumah tetap bersih saat ditutup. | Desain Sigma Studio | Dinding putih, gerbang kayu | desain | CnstVW7vPdr
rooftop-gym | Rooftop dengan ruang gym | Lantai atas | Ruang gym dan tempat duduk menghadap teras terbuka dengan taman memanjang. | Desain Sigma Studio | Roster, lantai abu, taman | desain | CWVq2APJDlN CWVqxh0p3DR CWVq0P9pI3c
halaman-belakang | Halaman belakang dengan teras | Halaman | Teras lebar dan pohon bonsai di halaman yang dibiarkan lapang. | Desain rumah | Plafon kayu, marmer, balkon besi | desain | RAW:7
`,
  luar: `
taman-gapura-jawa | Taman Jawa dengan gapura | Taman dan gazebo | Gerbang bermotif gunungan, gazebo berukir, dan taman kecil. Videonya merekam prosesnya sejak dinding pagar belum jadi. | Bangun taman, gerbang, dan gazebo | Besi motif ukir, batu alam, atap sirap | jadi | DaWdKH2vb_y WIP:6,5,1,3
atap-kaca-tempered | Atap kaca tempered | Atap | Kaca lebar dipasang di atas rangka besi, diangkat bersama-sama oleh tim di lokasi. | Rangka dan pemasangan kaca | Rangka besi, kaca tempered | jadi | DafIRggCXFU:1,4,3,2 DcSHIdyJnYh
plafon-pvc-kayu | Plafon PVC motif kayu | Plafon miring | Plafon mengikuti kemiringan atap, dengan cahaya di tepinya. Rangkanya hollow besi, bukan kayu. | Rangka dan pemasangan plafon | Plafon PVC, rangka hollow besi 4x4, lampu tanam | jadi | DaZ7r7gia0a:1,2,4,3 WIP:2
kanopi-monstera | Kanopi motif daun monstera | Kanopi carport | Lembaran besi dipotong motif daun, lalu dirangkai jadi kanopi bertingkat di depan rumah. | Kanopi custom | Besi potongan CNC motif monstera dan tulip | jadi | DfQuUUqpGqD
dinding-wpc | Dinding luar kisi WPC | Dinding luar | Kisi WPC dipasang mengikuti garis atap di bagian depan rumah. | Pemasangan WPC | WPC Duma | jadi | DZmZ4ukibd2:1,2 WIP:4
`,
};

type Spec = { label: string; value: string };
export type Proyek = {
  slug: string;
  name: string;
  category: Category;
  /** Baris kecil di kartu */
  place: string;
  text: string;
  status: Status;
  specs: Spec[];
  media: Media[];
  link: string;
};

/** "<kode>:<nomor,...> <kode>" menjadi daftar foto & video */
function ambil(sumber: string) {
  return sumber.split(/\s+/).map((x) => {
    const [kode, nomor] = x.split(':');
    const post = posts[kode!];
    if (!post) throw new Error(`Post ${kode} tidak ada`);
    const media = nomor
      ? nomor.split(',').map((n) => {
          const m = post.media[Number(n) - 1];
          if (!m) throw new Error(`Foto ${kode}:${n} tidak ada`);
          return m;
        })
      : post.media;
    return { link: post.link, media };
  });
}

const semua = (Object.entries(daftar) as [Category, string][]).map(([category, teks]) =>
  teks
    .trim()
    .split('\n')
    .map((baris): Proyek => {
      const k = baris.split('|').map((x) => x.trim());
      if (k.length !== 8) throw new Error(`Baris proyek tidak lengkap: ${k[0]}`);
      const [slug, name, place, text, kerja, bahan, status, sumber] = k as [
        string,
        string,
        string,
        string,
        string,
        string,
        Status,
        string,
      ];
      const kiriman = ambil(sumber);
      const media = kiriman.flatMap((p) => p.media);
      return {
        slug,
        name,
        category,
        place,
        text,
        status,
        specs: [
          { label: 'Pekerjaan', value: kerja },
          { label: 'Bahan & detail', value: bahan },
          { label: 'Yang tampil', value: labelStatus[status] },
        ],
        media: [
          ...media.filter((m) => m.type === 'image'),
          ...media.filter((m) => m.type === 'video'),
        ],
        link: kiriman[0]!.link,
      };
    }),
);

/** Hasil jadi di depan; di dalamnya berselang-seling antar kategori */
export const proyek: Proyek[] = semua
  .flatMap((isi) => isi.map((p, i) => ({ p, posisi: (i + 0.5) / isi.length })))
  .sort(
    (a, b) =>
      Number(a.p.status === 'desain') - Number(b.p.status === 'desain') || a.posisi - b.posisi,
  )
  .map((x) => x.p);

export const cariProyek = (slug: string) => {
  const p = proyek.find((x) => x.slug === slug);
  if (!p) throw new Error(`Proyek ${slug} tidak ada`);
  return p;
};
/** Foto ke-n dari sebuah proyek */
export const foto = (slug: string, n = 1) => cariProyek(slug).media[n - 1]!;

const cerita = (
  slug: string,
  name: string,
  title: string,
  text: string,
  points: string[],
  sumber: string,
) => ({
  slug,
  name,
  title,
  text,
  points,
  items: ambil(sumber)
    .flatMap((p) => p.media)
    .map((m) => ({ ...m, poster: m.type === 'video' ? m.thumb : m.src })),
});

/** Galeri proses di lapangan dan workshop */
export const workshop = [
  cerita(
    'taman',
    'Bangun taman',
    'Dari dinding polos sampai taman jadi',
    'Batu alam ditempel satu per satu, lalu gapura, pagar besi, dan gazebo menyusul.',
    ['Pasang batu alam', 'Gapura dan gerbang besi', 'Gazebo dan tanaman'],
    'WIP:1,3,5,6 DaWdKH2vb_y',
  ),
  cerita(
    'besi',
    'Las & besi',
    'Rangka dan motifnya dibuat di workshop sendiri',
    'Besi dipotong, dirakit, dan dilas sebelum dibawa ke lokasi.',
    ['Rangka besi dilas di workshop', 'Panel motif daun untuk kanopi'],
    'DcCudqdpU6W DafIRggCXFU:2 DfQuUUqpGqD',
  ),
  cerita(
    'kaca',
    'Atap kaca',
    'Kaca lebar diangkat bersama',
    'Rangka besi disiapkan lebih dulu, lalu kaca tempered dinaikkan dan dipasang di tempatnya.',
    ['Rangka besi', 'Kaca tempered lebar'],
    'DcSHIdyJnYh DafIRggCXFU:1,3,4',
  ),
  cerita(
    'plafon',
    'Plafon & WPC',
    'Rangkanya hollow besi, bukan kayu',
    'Rangka dipasang dulu mengikuti bentuk atap, baru ditutup plafon PVC. Di luar, kisi WPC dipasang dengan cara serupa.',
    ['Rangka hollow besi 4x4', 'Plafon PVC motif kayu', 'Kisi WPC untuk dinding luar'],
    'WIP:2 DaZ7r7gia0a:3,4,1 DZmZ4ukibd2:2,1',
  ),
];

export const layanan = [
  {
    href: '/proyek/#kategori-rumah',
    slug: 'rumah-klasik-modern',
    title: 'Bangun & renovasi',
    text: 'Rumah, klinik, sampai tempat usaha, mulai dari gambar.',
  },
  {
    href: '/proyek/#kategori-ruang',
    slug: 'wardrobe-meja-rias',
    title: 'Interior & furnitur custom',
    text: 'Panel dinding, backdrop TV, kitchen set, wardrobe, dan kamar.',
  },
  {
    href: '/proyek/#kategori-luar',
    slug: 'kanopi-monstera',
    title: 'Kanopi & kaca',
    text: 'Rangka besi, motif potongan, dan atap kaca tempered.',
  },
  {
    href: '/proyek/#proyek-plafon-pvc-kayu',
    slug: 'plafon-pvc-kayu',
    title: 'Plafon & WPC',
    text: 'Plafon PVC dan kisi WPC.',
  },
] as const;

export const steps = [
  { title: 'Cerita dulu', text: 'Kirim foto ruang atau lahan, lokasi, dan keinginan Anda.' },
  {
    title: 'Survei',
    text: 'Tim datang untuk melihat dan mengukur. Survei dan konsultasinya gratis.',
  },
  {
    title: 'Desain',
    text: 'Ruang atau bangunannya digambar dulu, termasuk bahan dan pencahayaan.',
  },
  {
    title: 'Dikerjakan',
    text: 'Bangunan, besi, plafon, dan furnitur dikerjakan tim Sigma Living.',
  },
  { title: 'Jadi', text: 'Dari 0 sampai selesai lewat satu tim.' },
] as const;

export const faqs = [
  {
    q: 'Apa saja yang dikerjakan Sigma Living?',
    a: 'Bangun dan renovasi, desain interior, furnitur custom, panel dinding, kitchen set, plafon PVC, WPC, kanopi, atap kaca tempered, sampai taman.',
  },
  {
    q: 'Apakah survei dan konsultasinya berbayar?',
    a: 'Gratis. Kirim lokasi dan kebutuhan Anda lewat WhatsApp untuk mengatur jadwalnya.',
  },
  {
    q: 'Bisa mengerjakan di luar Tuban?',
    a: 'Kami berada di Tuban. Untuk Bojonegoro, Lamongan, atau kota lain, kirim lokasinya dulu supaya bisa kami pastikan.',
  },
  {
    q: 'Bisa hanya satu bagian, misalnya plafon atau kitchen set?',
    a: 'Bisa. Pekerjaan kami ada yang satu dinding panel saja, ada juga yang dari desain sampai bangunan jadi.',
  },
  {
    q: 'Apa beda "Hasil jadi" dan "Gambar desain"?',
    a: 'Hasil jadi adalah foto atau video di lokasi. Gambar desain adalah rancangan 3D yang dibuat sebelum dikerjakan.',
  },
  {
    q: 'Berapa biaya dan lama pengerjaannya?',
    a: 'Tergantung ukuran, bahan, dan kondisi lokasi. Kirim foto dan ukurannya lewat WhatsApp untuk mendapat penawaran.',
  },
] as const;
