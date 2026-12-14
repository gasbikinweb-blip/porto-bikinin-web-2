// Konten website Woodperfectin. Sumber: caption, foto, dan video Instagram @woodperfectin (Jan 2024 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Kutipan di deskripsi diambil dari caption Instagram.
// TODO: minta pemilik mengecek nama proyek, kota, dan alamat workshop (belum ada di Instagram).
import { highlights, posts, type Media } from './media.generated';

export const site = {
  name: 'Woodperfectin',
  short: 'Woodperfectin',
  tagline: 'Crafted with Perfection',
  city: 'Surabaya & Madura, Jawa Timur',
  area: 'Surabaya, Madura, Kediri, Jakarta, Kalimantan, Bali, dan kota lainnya',
  instagram: 'https://www.instagram.com/woodperfectin/',
  igHandle: '@woodperfectin',
  threads: 'https://www.threads.com/@woodperfectin',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Proyek' },
  { href: '#produksi', label: 'Workshop' },
  { href: '#sorotan', label: 'Klien' },
  { href: '#proses', label: 'Alur kerja' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'dapur' | 'makan' | 'kamar' | 'lemari' | 'anak' | 'keluarga' | 'komersial' | 'furniture';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'keluarga', label: 'Ruang tamu & keluarga' },
  { id: 'dapur', label: 'Kitchen set' },
  { id: 'kamar', label: 'Kamar tidur' },
  { id: 'lemari', label: 'Wardrobe & lemari' },
  { id: 'makan', label: 'Ruang makan' },
  { id: 'anak', label: 'Kamar anak' },
  { id: 'komersial', label: 'Kafe & ruang ibadah' },
  { id: 'furniture', label: 'Furniture lepas' },
];

type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Ringkasan dari caption Instagram */
  text: string;
  specs: Spec[];
  codes: string[];
};

const list: Product[] = [
  {"slug": "kitchen-set-putih-klasik", "name": "Kitchen Set Putih Klasik", "category": "dapur", "text": "Kitchen set putih dengan panel klasik, kabinet atas berpintu kaca, dan meja marmer, dikerjakan menyatu dengan dinding dapur.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C2UJA0zPYSM", "C2iGk9EPzhh", "C2iI0Fevy2W", "C2nY9vDycZU", "C2uVkuKv86C", "C2uaePlPqwB"]},
  {"slug": "kitchen-set-modern", "name": "Kitchen Set Modern Minimalis", "category": "dapur", "text": "Dapur bersih modern dengan kabinet putih, island, dan area pantry.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco/HPL"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DBp7RKhS9dU", "DBvPLfIS8EB", "DBzdSipMuSf"]},
  {"slug": "kitchen-set-custom", "name": "Kitchen Set Custom, Kediri", "category": "dapur", "text": "Proses pemasangan kitchen set di Kediri, dari pengukuran sampai kabinet terpasang rapi.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DXLpGW_kRo9", "DXOvFRUCVlk", "DX02scbRMI_", "DbVJ6ExpDpj"]},
  {"slug": "dapur-banjarmasin", "name": "Dapur Impian, Banjarmasin", "category": "dapur", "text": "\"Dapur impian tidak tercipta dalam sepekan.\" Proses pengerjaan kitchen set untuk klien di Banjarmasin.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DbS7aNeknRR"]},
  {"slug": "kitchen-set-premium", "name": "Kitchen Set & Lemari Pantry", "category": "dapur", "text": "Kitchen set setinggi plafon dengan lemari pantry, rak kaca berlampu, dan finishing putih bersih.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["Ddd264OJLFe", "DddWhTwiWmd", "Df4fENRHygN", "Df9I-tSoDdi"]},
  {"slug": "ruang-makan-elegan", "name": "Ruang Makan Elegan", "category": "makan", "text": "Set ruang makan dengan kursi berjok, lampu gantung kristal, dan panel dinding klasik.", "specs": [{"label": "Material", "value": "Kayu, jok kain & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C2nYUVuSEkg", "C43s8K0y9tj", "DAT1zOqz8oR", "DBi9lDnSy3K"]},
  {"slug": "ruang-makan-modern", "name": "Ruang Makan Modern", "category": "makan", "text": "\"Setiap detail dipilih untuk menghadirkan pengalaman bersantap yang lebih tenang dan elegan.\"", "specs": [{"label": "Material", "value": "Kayu, jok kain & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DLzr9dTyY6E", "DRLiFPwgZNr", "DRQnT9jgRmo", "DR1bx6sETFb", "DY5ZJvqz-KX", "DdT5hyiJtrY"]},
  {"slug": "kamar-tidur-klasik", "name": "Kamar Tidur Klasik Mewah", "category": "kamar", "text": "Kamar tidur bernuansa klasik: headboard tinggi berjok, panel dinding, drop ceiling, dan lampu kristal.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C2hiWgjvzef", "C2hsWnDvk34", "C2kRgKvPgWi", "C2kRpoCvJ4r", "C2kZoV1PkF7", "C2ukkFavYqR", "C4yKycdPS22"]},
  {"slug": "kamar-klien-madura", "name": "Kamar Tidur Klien Madura", "category": "kamar", "text": "Kamar tidur dengan backdrop emas, wardrobe kaca, dan meja rias untuk klien di Madura.", "specs": [{"label": "Material", "value": "Kayu, kaca & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C422-YyPsPZ", "C4-iAQnvjA3", "C4-mTLxv72e", "C48oi4CvsvM", "C7UCVtIvhEu"]},
  {"slug": "kamar-kalimantan", "name": "Kamar Tidur Klien Kalimantan", "category": "kamar", "text": "Kamar tidur cantik dan minimalis untuk klien di Kalimantan Timur.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C7zbLl3y5V0", "C8AOXIsy1wK", "C8Wq2s1SOd-", "C8YrZE8y12z"]},
  {"slug": "kamar-klasik-kediri", "name": "Kamar Klasik, Kediri", "category": "kamar", "text": "\"Sentuhan klasik berpadu dengan kemewahan yang elegan.\" Kamar tidur untuk klien di Kediri.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DR6Cy1Siccd", "DR_U150EsiJ", "DR_exROEkEq", "DSFudWfCRhj"]},
  {"slug": "kamar-tidur-modern", "name": "Kamar Tidur Modern", "category": "kamar", "text": "\"Desain lembut, pencahayaan hangat, dan detail elegan\": kamar untuk beristirahat dengan nyaman.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DXrXhCmCbrF", "DQtJ2KoEaZd", "DQ3DLepCdBq", "DQ5l3SuiQ9R", "DQ8IXMZiZ3d", "DQ-tUccCWHY", "DfriovFn9PC", "Dfwt98PnxWD"]},
  {"slug": "wardrobe-walk-in", "name": "Wardrobe & Walk-in Closet", "category": "lemari", "text": "Wardrobe custom finishing duco yang halus dan solid. Rak, laci, hingga tinggi gantungan menyesuaikan kebutuhan.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C4vFtkEvDvP", "C77PUqjSWGc", "C8FzwhCSjz4", "DAVdwd8SzU_", "DDMnd1SSNTh", "DKeXxvQppkm", "DP76g-SERno"]},
  {"slug": "lemari-pajang", "name": "Lemari Pajang, Backdrop & Panel Dinding", "category": "lemari", "text": "Lemari pajang berpintu kaca dengan lampu LED, rak buku, backdrop TV, dan panel dinding berlampu yang menyatu dengan ruangan.", "specs": [{"label": "Material", "value": "Multipleks, kaca & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DAVd98JSvM4", "DJXEZUjzCCh", "DJXEhAPTAqX", "DKHjQuIpAy9", "DKr2ty4pdA8", "DOi6tcYibPZ", "DQduZqKEe5H", "DQj1BtdgWRO", "DQqtQxPEX_8", "DQrc38YiX5o", "DQwIVByiVli", "DfzYJ1gH5Ih"]},
  {"slug": "kamar-anak", "name": "Kamar Anak Ceria", "category": "anak", "text": "\"Setiap anak mempunyai dunia imajinasinya masing-masing.\" Kamar anak yang nyaman, ceria, dan penuh warna.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco/HPL"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DOYnijTiYKY", "DQgWzPuEWX6", "DX8z18fRYev"]},
  {"slug": "ruang-tamu-klasik", "name": "Ruang Tamu Klasik", "category": "keluarga", "text": "Ruang tamu dengan sofa berjok, karpet, dan panel dinding klasik bernuansa krem keemasan.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["C2kRW4MvUJv", "C3Qp3D0Sf2n", "C4n0h08P3tR", "C4n1D8RvK9u", "C4vCheyPPnA", "C43wBk3Syri", "C7U81PUSQap", "C8AOtpyyjY3"]},
  {"slug": "ruang-keluarga-modern", "name": "Ruang Keluarga Modern", "category": "keluarga", "text": "\"Kehangatan dan kemewahan berpadu.\" Ruang keluarga dan dapur yang menyatu, bersih dan hangat.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DBekhVsTKoL", "DBftvdXytb0", "DFuuUQby0dY", "DGc6arJSxEm", "DGfXSTCSmph", "DKR3-kVJZdL", "DKcQbtlJJRM", "DKuDNgGp00C", "DKwd7yJJfHf", "DR38OeZketr", "DR3f3DnCY91"]},
  {"slug": "rumah-jakarta", "name": "Hunian Klien Jakarta", "category": "keluarga", "text": "\"Tempat terbaik untuk pulang.\" Interior rumah klien di Jakarta, dari konsep hingga jadi.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DLzw9L7SUPR", "DXtyidviZhr", "DbNzxIJpEsB", "Df0iRHWo29f"]},
  {"slug": "rumah-residensial", "name": "Interior Rumah Residensial", "category": "keluarga", "text": "\"Setiap rumah memiliki cerita. Setiap ruang memiliki karakter.\" Dari konsultasi hingga pengerjaan.", "specs": [{"label": "Material", "value": "Kayu, jok & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DdGwSkPpUwm", "DdRN9hypvYa"]},
  {"slug": "interior-kafe", "name": "Interior Kafe", "category": "komersial", "text": "\"Transformasi sempurna!\" Proyek interior kafe dengan hasil yang elegan dan nyaman.", "specs": [{"label": "Material", "value": "Kayu, HPL & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DF_ANxfTOUm", "DF_AsYyzXNN"]},
  {"slug": "ruang-ibadah", "name": "Ruang Ibadah & Musala", "category": "komersial", "text": "Ruang ibadah dan musala rumah yang teduh dan tenang: lengkungan arsitektur, motif geometris, dan palet warna hangat.", "specs": [{"label": "Material", "value": "Kayu & finishing duco"}, {"label": "Ukuran & desain", "value": "Custom sesuai ruangan"}], "codes": ["DbNq5gXiUQH", "DRI9x72CQPP", "DRTM4wMgeTS"]},
  {"slug": "credenza-duco", "name": "Credenza Duco Putih", "category": "furniture", "text": "\"Putihnya elegan, desainnya modern, fungsinya maksimal.\" Credenza untuk ruang tamu atau ruang makan.", "specs": [{"label": "Material", "value": "Multipleks, finishing duco"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DP0lD8YERmJ"]},
  {"slug": "buffet-oval", "name": "Buffet Oval List Emas", "category": "furniture", "text": "Buffet oval minimalis dengan detail list emas yang menambah karakter tanpa berlebihan.", "specs": [{"label": "Material", "value": "Multipleks, duco & list emas"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DP5V8LPEWOJ"]},
  {"slug": "kursi-makan", "name": "Kursi Makan Modern", "category": "furniture", "text": "Kursi makan berdesain bersih dan minimalis dengan kenyamanan optimal.", "specs": [{"label": "Material", "value": "Rangka kayu & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DQbD5M0kdSy", "DRdqyURiYVN", "DRyqo8dkSjd"]},
  {"slug": "sofa-single", "name": "Sofa Single", "category": "furniture", "text": "Sofa single yang memadukan desain premium dan kenyamanan, untuk sudut baca atau kamar.", "specs": [{"label": "Material", "value": "Rangka kayu & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DRgE68CgT8t", "DRgtLfLEcOR", "DSWh2XNEdLJ"]},
  {"slug": "sofa-minimalis", "name": "Sofa Minimalis", "category": "furniture", "text": "Sofa berdesain kompak, simpel namun berkarakter, pas untuk ruang tamu maupun ruang keluarga.", "specs": [{"label": "Material", "value": "Rangka kayu & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DQTnB9MkTah", "DRbAi9FCRhj", "DSZaMf3EWJU", "DSjjJUskbf6"]},
  {"slug": "kursi-bar", "name": "Kursi Bar", "category": "furniture", "text": "Kursi bar modern berdesain elegan dan nyaman untuk meja bar, pantry, atau kafe.", "specs": [{"label": "Material", "value": "Rangka & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DRitcysCTQz", "DSb58azkfUf"]},
  {"slug": "kursi-kerja", "name": "Kursi Kerja", "category": "furniture", "text": "Kursi custom untuk kenyamanan kerja maupun belajar setiap hari.", "specs": [{"label": "Material", "value": "Rangka & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DReIYxJERFm"]},
  {"slug": "pouf-stool", "name": "Pouf, Stool & Sofa Kacang", "category": "furniture", "text": "Pouf untuk meja rias, sofa stool, dan sofa kacang untuk bersantai.", "specs": [{"label": "Material", "value": "Busa & kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DRjcsbeEXgw", "DSR0uf9EQa8", "DSagbDQkg9S", "DfKCF9ko2Y6"]},
  {"slug": "meja-unik", "name": "Meja Tamu & Konsol", "category": "furniture", "text": "\"Unik dalam bentuk, harmonis dalam fungsi.\" Meja tamu, meja samping, dan meja konsol.", "specs": [{"label": "Material", "value": "Kayu, marmer & finishing duco"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DSmasVkEf-c", "DfHhaYFpFP-", "DfjtRbjIJju"]},
  {"slug": "divan-dipan", "name": "Divan & Dipan Minimalis", "category": "furniture", "text": "Divan glamor dan dipan minimalis modern yang menjadikan kamar tidur lebih berkelas.", "specs": [{"label": "Material", "value": "Rangka kayu & jok kain"}, {"label": "Ukuran & warna", "value": "Bisa custom"}], "codes": ["DSHQ1rTkf1j", "Dg60roZAhBN"]}
];

const hideMedia = new Set<string>();
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c));
if (rest.length) {
  list.push({ slug: 'karya-lainnya', name: 'Karya Lainnya', category: 'furniture', text: 'Karya lain Woodperfectin.', specs: [{ label: 'Ukuran & desain', value: 'Custom' }], codes: rest });
}

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.filter((m) => !hideMedia.has(m.src)).map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

// Penjelasan tiap sorotan Instagram. Sorotan bernama akun adalah dokumentasi proyek klien yang di-tag di Instagram
// (bukan testimoni). Kalimat umum, tanpa angka atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  { slug: 'workshop', name: 'Workshop', title: 'Dikerjakan di workshop sendiri', text: 'Rangka, panel, dan finishing dikerjakan tukang Woodperfectin di workshop sebelum dirakit di lokasi.', points: ['Dikerjakan tukang sendiri', 'Finishing duco & HPL'] },
  { slug: 'sorotan', name: 'Di lokasi', title: 'Pemasangan di rumah klien', text: 'Cuplikan pemasangan dan hasil akhir di rumah klien, dari kabinet terpasang sampai ruangan siap dipakai.', points: ['Dipasang langsung oleh tim', 'Dirapikan sampai siap pakai'] },
  { slug: 'owner-imd-glow', name: '@owner_imd_glow', title: 'Kamar tidur, Madura', text: 'Dokumentasi proyek kamar tidur untuk klien di Madura, dari progres sampai hampir selesai.', points: ['Kamar tidur & wardrobe', 'Madura'] },
  { slug: 'zil-hb', name: '@zil_hb', title: 'Interior rumah, Kediri', text: 'Dokumentasi pengerjaan interior rumah klien di Kediri, termasuk kitchen set dan pemasangannya.', points: ['Kitchen set & interior', 'Kediri'] },
  { slug: 'nadhaa', name: '@_nadhaa', title: 'Dekorasi rumah, Jakarta', text: 'Dari konsep hingga menjadi kenyataan: dekorasi rumah klien di Jakarta.', points: ['Dekorasi rumah', 'Jakarta'] },
  { slug: 'puybrahmantya', name: '@puybrahmantya', title: 'Proyek klien', text: 'Cuplikan hasil pengerjaan untuk klien yang di-tag di Instagram Woodperfectin.', points: ['Interior custom'] },
  { slug: 'anwar-bab', name: '@anwar_bab', title: 'Proyek klien', text: 'Foto hasil pengerjaan untuk klien yang di-tag di Instagram Woodperfectin.', points: ['Interior custom'] },
  { slug: 'ollashopingdepo', name: '@ollashopingdepo', title: 'Proyek klien', text: 'Foto hasil pengerjaan untuk klien yang di-tag di Instagram Woodperfectin.', points: ['Interior custom'] },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });

/** Galeri workshop & pemasangan */
export const workshop = ['workshop', 'sorotan'].map((k) => stories.find((x) => x.slug === k)!).map(withItems).filter((s) => s.items.length);

/** Sorotan proyek klien */
export const sorotan = stories
  .filter((st) => !['workshop', 'sorotan'].includes(st.slug))
  .map(withItems)
  .filter((st) => st.items.length);

export const usaha = [
  { icon: 'home', title: 'Rumah tinggal', text: 'Kitchen set, kamar tidur, wardrobe, hingga ruang keluarga.' },
  { icon: 'cafe', title: 'Kafe & usaha', text: 'Interior kafe, meja bar, dan furniture untuk ruang usaha.' },
  { icon: 'hotel', title: 'Ruang ibadah', text: 'Musala dan ruang ibadah yang teduh dan tenang.' },
  { icon: 'desain', title: 'Desain sendiri', text: 'Kirim foto atau referensi Pinterest, kami wujudkan.' },
] as const;

export const steps = [
  { title: 'Konsultasi gratis', text: 'Ceritakan ruangan dan kebutuhan Anda lewat WhatsApp, boleh sambil kirim foto atau referensi.' },
  { title: 'Ukur & desain', text: 'Ukuran ruangan, konsep, material, dan warna finishing disepakati bersama.' },
  { title: 'Produksi', text: 'Dikerjakan tukang Woodperfectin di workshop sendiri.' },
  { title: 'Pemasangan', text: 'Tim datang memasang di lokasi sampai rapi.' },
  { title: 'Siap ditempati', text: 'Ruangan dicek bersama dan siap dipakai.' },
] as const;

export const faqs = [
  { q: 'Apakah konsultasinya benar-benar gratis?', a: 'Ya, konsultasi gratis lewat WhatsApp. Tanya-tanya dulu tidak apa-apa, tidak harus langsung pesan.' },
  { q: 'Bisa custom ukuran, desain, dan warna?', a: 'Bisa. Semua interior dikerjakan custom mengikuti ukuran ruangan dan selera Anda. Kirim foto ruangan atau referensi desain.' },
  { q: 'Melayani daerah mana saja?', a: 'Proyek kami ada di Surabaya, Madura, Kediri, Jakarta, Kalimantan, hingga Bali. Untuk kota lain, silakan tanyakan lewat WhatsApp.' },
  { q: 'Apa saja yang bisa dikerjakan?', a: 'Kitchen set, wardrobe, kamar tidur, kamar anak, backdrop TV, lemari pajang, ruang makan, interior kafe, ruang ibadah, serta furniture lepas seperti sofa, kursi, dan meja.' },
  { q: 'Berapa biaya dan lama pengerjaan?', a: 'Tergantung ukuran, desain, dan material. Hubungi kami lewat WhatsApp untuk penawaran sesuai kebutuhan Anda.' },
  { q: 'Material dan finishing apa yang dipakai?', a: 'Disesuaikan dengan desain, misalnya finishing duco yang halus dan solid, HPL, kaca, marmer, dan jok kain. Pilihan dibahas saat konsultasi.' },
] as const;
