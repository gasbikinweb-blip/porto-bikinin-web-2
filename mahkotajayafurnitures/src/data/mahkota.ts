// Konten website Mahkota Jaya Furniture. Sumber: caption, foto, dan video Instagram @mahkotajayafurnitures (Sep – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Postingan katalog berharga (DerfD99H_5q) sengaja tidak ditampilkan.
// TODO: minta pemilik mengecek nama produk.
import { highlights, posts, type Media } from './media.generated';

export const site = {
  name: 'Mahkota Jaya Furniture',
  short: 'Mahkota Jaya',
  tagline: 'Furniture stainless & jati custom',
  city: 'Jepara, Jawa Tengah',
  address: 'Jl. Bawu – Batealit RT 31/06, Jepara, Jawa Tengah',
  instagram: 'https://www.instagram.com/mahkotajayafurnitures/',
  igHandle: '@mahkotajayafurnitures',
  threads: 'https://www.threads.com/@mahkotajayafurnitures',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bawu%20Batealit%20Jepara',
  mapsEmbed: 'https://www.google.com/maps?q=Bawu,+Batealit,+Jepara,+Jawa+Tengah&output=embed',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#material', label: 'Material' },
  { href: '#sorotan', label: 'Sorotan' },
  { href: '#proses', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'makan' | 'kursi' | 'sofa' | 'kamar' | 'konsol' | 'bufet';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'makan', label: 'Meja makan' },
  { id: 'kursi', label: 'Kursi' },
  { id: 'sofa', label: 'Sofa & kursi santai' },
  { id: 'kamar', label: 'Set kamar' },
  { id: 'konsol', label: 'Konsol & meja tamu' },
  { id: 'bufet', label: 'Bufet & meja TV' },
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
  {"slug": "meja-makan-stainless-marmer", "name": "Set Meja Makan Stainless Gold Top Marmer", "category": "makan", "text": "Meja makan mewah berbahan stainless steel gold & silver dengan top marmer import, lengkap kursi berjok. Menambah keceriaan saat berkumpul bersama keluarga.", "specs": [{"label": "Material", "value": "Stainless steel gold/silver & marmer import"}, {"label": "Ukuran, warna & kain", "value": "By request"}], "codes": ["DfWLMF_H0Sq", "Dew3WZ_H4K3", "Dew3eHTB9B6", "De53tEAn1DL", "De54JdQH2xx", "DfKoAIUB2uc", "DfTjYWaBYAl", "DfUVX5sBKTm", "DfUVl6yhlCK", "DfUsM33BzHA", "DfUsaLehYk2", "DfUsfEFh1UO", "DfWHUHcBHz2", "DfWHhWRH8H-", "DfhDPqen9Nt"]},
  {"slug": "meja-makan-salur-carrara", "name": "Meja Makan Salur Top Marmer Carrara", "category": "makan", "text": "Meja makan salur minimalis mewah dengan top marmer Carrara Italy. Ukuran dan bahan bisa by request.", "specs": [{"label": "Material", "value": "Kaki salur stainless & marmer Carrara"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfHeZSFhhFB", "DfMy_cfhh7U", "De8SDdvhHGY", "DfHeGKOBlrQ", "De531QpHzaE"]},
  {"slug": "meja-makan-bundar-gold", "name": "Meja Makan Bundar Stainless Gold", "category": "makan", "text": "Meja makan bundar berkaki stainless gold dengan top marmer atau kaca, untuk ruang makan yang elegan.", "specs": [{"label": "Material", "value": "Stainless steel gold, marmer/kaca"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["De8R9Tzhs4B", "De8SAdohiTm", "DfUVg1cBHuo", "DfPCCG7h-UI"]},
  {"slug": "meja-makan-pilar-silver", "name": "Meja Makan Bulat Kaki Pilar", "category": "makan", "text": "Meja makan bulat minimalis dengan kaki pilar stainless silver, simpel dan modern.", "specs": [{"label": "Material", "value": "Stainless steel silver"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfJMnYrBYvq", "DfJNgCAh02i", "DfJNmBBhvpd"]},
  {"slug": "set-makan-krom-rotan", "name": "Set Meja Makan Kursi Krom & Rotan", "category": "makan", "text": "Meja makan kayu atau kaca dengan kursi rangka krom dan dudukan rotan atau jok, gaya modern minimalis.", "specs": [{"label": "Material", "value": "Rangka stainless/krom, kayu, rotan & jok"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DerjGczB1gU", "DfPrVQin_og", "DfRKMSQBtP8", "Detd3J0hYqQ", "Detd6m_hSfb", "DeuGsECh-rP", "DeuGv-hh9N-", "DfAOkp4nyz4", "DfCoru5n9E0", "DfGvRgnH9UJ", "DfHKO8hhHl_", "DfR6gqwBaHQ", "DfRKFs_hilz", "DfRKQN3BjsO", "DfkEeDbBdux"]},
  {"slug": "meja-makan-jati", "name": "Meja Makan Kayu Jati Custom", "category": "makan", "text": "Meja makan mewah kayu jati model custom dari Jepara, bisa dipadukan kursi stainless atau kayu.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["Dg2OUYwSqJ8", "DerexZghcpo", "DfeqOwvn78G", "DesWPSCS470", "DeyN13rH0Yk", "DfOcNi5BRb5", "DfOcRo5BNDN", "DfOcU8qBHt5"]},
  {"slug": "kursi-cantilever", "name": "Kursi Stainless Cantilever", "category": "kursi", "text": "Kursi rangka stainless model cantilever (bentuk S) yang lagi hits, simpel dan kokoh. Dudukan jok, kulit sintetis, atau rotan.", "specs": [{"label": "Material", "value": "Stainless steel & jok/rotan"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DerjNz6B7Vf", "Detd_Nxh9Yn", "DewPNyQH83s", "De0xcDiH5rt", "DfAOqBunxkw", "DfOypg0hmeZ", "DfPrrJ5H7G5", "DfmJJLvhQAZ", "DfurC8fnxNZ"]},
  {"slug": "kursi-tabung", "name": "Kursi Stainless Kaki Tabung", "category": "kursi", "text": "Kursi makan dan kursi santai dengan rangka stainless tabung dan dudukan bulat berjok.", "specs": [{"label": "Material", "value": "Stainless steel & jok"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfAPFA6BRQp", "DfAPGOYBGhk", "DfAPHWUh5Go"]},
  {"slug": "kursi-bar", "name": "Kursi Bar Stainless", "category": "kursi", "text": "Kursi bar rangka stainless dengan dudukan berjok, untuk meja bar, pantry, atau kafe.", "specs": [{"label": "Material", "value": "Stainless steel & jok"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfAOtzRn1SI"]},
  {"slug": "sofa-ruang-tamu", "name": "Sofa Ruang Tamu", "category": "sofa", "text": "Sofa idaman untuk ruang tamu keluarga yang hangat: model minimalis, modular, hingga sofa L.", "specs": [{"label": "Material", "value": "Rangka kayu & kain pilihan"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfZg6DDH4Tw", "Dd0GbZDzTwR", "Dere22ehfJ_", "DesWJbBy8Dj", "DeyNeI3Bijl", "De0xiyQn9Fn", "De0xnYJH8jR"]},
  {"slug": "sofa-lengkung", "name": "Sofa Lengkung Modern", "category": "sofa", "text": "Sofa lengkung (curved) bergaya modern dengan kursi santai senada, cocok untuk ruang tamu yang lapang. Kain dan warna by request.", "specs": [{"label": "Material", "value": "Rangka kayu & kain pilihan"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DdBJyONEylK", "DdEIDxVSmSP", "DdEIIkXyVcX", "DdEIKWWyP72"]},
  {"slug": "kursi-santai", "name": "Kursi Santai & Lounge Chair", "category": "sofa", "text": "Kursi santai berjok tebal dengan rangka stainless atau kayu, untuk sudut baca dan ruang tamu.", "specs": [{"label": "Material", "value": "Stainless/kayu & jok kain"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DesWV5oSSiG", "DetdxfpB0jq", "DfCmZYIBhgo", "DfCmzNsn3gq", "DfFhMPOhd_d", "DfO5C7ihvrC", "DfOz5YbhMsF", "DfOz8AUhvxi"]},
  {"slug": "set-kamar", "name": "Set Kamar & Tempat Tidur", "category": "kamar", "text": "Tempat tidur dengan headboard berjok tinggi, dipadukan nakas dan bangku ujung ranjang. Bisa satu set kamar.", "specs": [{"label": "Material", "value": "Rangka kayu, jok & stainless"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["De55Fg2HwcS", "De55Nbnn4lw", "De55T7lH5-H", "De9EY4VBuvg", "De9EfDEn77f", "De9Eg8PhjZQ", "DfCl4z3ByuD"]},
  {"slug": "meja-konsol", "name": "Meja Konsol Stainless Gold", "category": "konsol", "text": "Meja konsol dengan kaki stainless gold berbentuk artistik (lengkung, salur, sarang lebah) dan top marmer, untuk foyer atau ruang tamu.", "specs": [{"label": "Material", "value": "Stainless steel gold & marmer"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["De0y4dAn2aH", "De0ylVJn8OC", "De0zIjTH_TX", "De4fM_9BAKg", "De4fh62nxMH", "De_ZVxXnyFZ", "De_ZaEVn1gh", "De_ZeN-n67l", "De_ZhBdB6ou", "De_ZkOBB8Xd", "De_ZnvDhGR4"]},
  {"slug": "meja-tamu", "name": "Meja Tamu & Coffee Table", "category": "konsol", "text": "Coffee table stainless bulat dengan top marmer, bisa satu set bersarang (nesting).", "specs": [{"label": "Material", "value": "Stainless steel & marmer"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfTjAHkhs97", "DfTjOxDhvIk", "Df2CjLKn8zv"]},
  {"slug": "bufet-stainless", "name": "Bufet & Kabinet Stainless", "category": "bufet", "text": "Bufet dan kabinet dengan kaki atau aksen stainless, model lengkung modern, untuk ruang makan atau ruang tamu.", "specs": [{"label": "Material", "value": "Kayu/duco & stainless steel"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfZigVfBK3r", "DfZixCgHwV2", "DfZiz3Eh-j1", "DfeqWx4hCxT", "DfeqdpyhDMP"]},
  {"slug": "meja-tv-stainless", "name": "Meja TV Stainless Gold", "category": "bufet", "text": "Meja TV panjang dengan aksen stainless gold dan top marmer, bisa satu set dengan coffee table.", "specs": [{"label": "Material", "value": "Kayu/duco, stainless & marmer"}, {"label": "Ukuran, warna & kain", "value": "Bisa custom"}], "codes": ["DfbO4AfhJNm", "DfbO8WbhVdY", "DfbO_5Dhd13", "Dfg05dMnzr6"]}
];

// Katalog berharga & video proses/branding tidak dimasukkan ke koleksi
const skip = new Set(['DerfD99H_5q', 'Dfrzx_VhoPA', 'Df4VrRuBejQ']);
const hideMedia = new Set<string>();
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c) && !skip.has(c));
if (rest.length) {
  list.push({ slug: 'koleksi-lainnya', name: 'Koleksi Lainnya', category: 'makan', text: 'Karya lain Mahkota Jaya Furniture.', specs: [{ label: 'Ukuran', value: 'Bisa custom' }], codes: rest });
}

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.filter((m) => !hideMedia.has(m.src)).map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

// Penjelasan tiap sorotan Instagram. Sorotan bernama kota adalah foto pesanan yang dikirim ke kota tersebut.
// Kalimat umum, tanpa angka atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  { slug: 'readystok', name: 'Ready stok', title: 'Produk ready stok', text: 'Produk yang sudah jadi dan siap kirim. Tanyakan ketersediaannya lewat WhatsApp.', points: ['Tanyakan stok terbaru'] },
  { slug: 'vt', name: 'Video', title: 'Video produk', text: 'Video produk apa adanya, supaya Anda bisa melihat kilap stainless dan detail jahitan joknya.', points: ['Video asli dari workshop'] },
  { slug: 'kayu', name: 'Workshop', title: 'Dari workshop Jepara', text: 'Cuplikan pengerjaan di workshop Mahkota Jaya di Jepara.', points: ['Dikerjakan di Jepara'] },
  { slug: 'teak', name: 'Teak', title: 'Furniture kayu jati', text: 'Furniture kayu jati Jepara, bisa dipadukan dengan rangka stainless.', points: ['Kayu jati', 'Bisa custom'] },
  { slug: 'new', name: 'Terbaru', title: 'Model terbaru', text: 'Model terbaru yang baru selesai dikerjakan.', points: ['Bisa dipesan ulang'] },
  { slug: 'meja-marmer', name: 'Meja marmer', title: 'Meja dengan top marmer', text: 'Meja makan dan meja tamu dengan top marmer, dipadukan kaki stainless.', points: ['Marmer import & lokal', 'Kaki stainless gold/silver'] },
  { slug: 'sofa', name: 'Sofa', title: 'Sofa', text: 'Sofa untuk ruang tamu dan ruang keluarga, kain dan warna bisa dipilih.', points: ['Kain by request'] },
  { slug: 'bedroom', name: 'Bedroom', title: 'Set kamar', text: 'Tempat tidur dan perlengkapan kamar.', points: ['Headboard berjok'] },
  { slug: 'jati-local', name: 'Jati lokal', title: 'Jati lokal', text: 'Furniture dari kayu jati lokal.', points: ['Kayu jati lokal'] },
  { slug: 'jaksel', name: 'Jakarta Selatan', title: 'Pesanan ke Jakarta Selatan', text: 'Foto pesanan pelanggan yang dikirim ke Jakarta Selatan.', points: ['Dikirim dari Jepara'] },
  { slug: 'jaktim', name: 'Jakarta Timur', title: 'Pesanan ke Jakarta Timur', text: 'Pesanan pelanggan yang dikirim ke Jakarta Timur.', points: ['Dikirim dari Jepara'] },
  { slug: 'surabaya', name: 'Surabaya', title: 'Pesanan ke Surabaya', text: 'Foto pesanan pelanggan yang dikirim ke Surabaya.', points: ['Dikirim dari Jepara'] },
  { slug: 'semarang', name: 'Semarang', title: 'Pesanan ke Semarang', text: 'Foto pesanan pelanggan yang dikirim ke Semarang.', points: ['Dikirim dari Jepara'] },
  { slug: 'pekalongan', name: 'Pekalongan', title: 'Pesanan ke Pekalongan', text: 'Foto pesanan pelanggan yang dikirim ke Pekalongan.', points: ['Dikirim dari Jepara'] },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });
const WS = ['vt', 'readystok', 'kayu', 'new'];

/** Galeri video & produk terbaru */
export const workshop = WS.map((k) => stories.find((x) => x.slug === k)!).map(withItems).filter((s) => s.items.length);

/** Sorotan lainnya: kategori & kota tujuan pengiriman */
export const sorotan = stories
  .filter((st) => !WS.includes(st.slug))
  .map(withItems)
  .filter((st) => st.items.length);

export const kota = ['Jakarta Selatan', 'Jakarta Timur', 'Surabaya', 'Semarang', 'Pekalongan'];

/** Material yang dikerjakan, dari caption "Materials: Wood, Stainless Steel, Besi & Coating, Custom" */
export const materials = [
  { key: 'gold', title: 'Stainless gold', text: 'Kilap emas yang mewah untuk kaki meja, rangka kursi, dan aksen bufet.' },
  { key: 'silver', title: 'Stainless silver', text: 'Tampilan bersih dan modern, kokoh dan tahan karat.' },
  { key: 'marmer', title: 'Marmer import', text: 'Top meja marmer, termasuk Carrara Italy, atau sesuai permintaan.' },
  { key: 'jati', title: 'Kayu jati', text: 'Kayu jati Jepara untuk meja makan, rangka, dan set kamar.' },
  { key: 'besi', title: 'Besi & coating', text: 'Rangka besi dengan finishing coating berbagai warna.' },
  { key: 'kain', title: 'Kain & jok', text: 'Kain, kulit sintetis, dan warna jok by request.' },
] as const;

export const usaha = [
  { icon: 'home', title: 'Rumah', text: 'Set makan, sofa, kamar, hingga bufet.' },
  { icon: 'cafe', title: 'Kafe & resto', text: 'Kursi dan meja dalam jumlah banyak.' },
  { icon: 'hotel', title: 'Hotel & kantor', text: 'Lobi, kamar, dan ruang tunggu.' },
  { icon: 'desain', title: 'Desain sendiri', text: 'Kirim foto, kami buatkan.' },
] as const;

export const steps = [
  { title: 'Pilih model', text: 'Pilih dari koleksi atau kirim foto furniture impian Anda.' },
  { title: 'Konsultasi', text: 'Tentukan ukuran, warna stainless, top meja, dan kain lewat WhatsApp.' },
  { title: 'Produksi', text: 'Dikerjakan di workshop Mahkota Jaya, Jepara.' },
  { title: 'Cek & packing', text: 'Produk dicek lalu dikemas dengan pelindung.' },
  { title: 'Kirim', text: 'Dikirim ke kota Anda, detail ekspedisi dibahas di awal.' },
] as const;

export const faqs = [
  { q: 'Apakah bisa custom ukuran, bahan, dan warna?', a: 'Bisa. Kami melayani segala furniture custom: ukuran, bahan, warna stainless, top meja, dan kain by request.' },
  { q: 'Material apa saja yang tersedia?', a: 'Stainless steel gold & silver, marmer import (termasuk Carrara Italy), kayu jati, besi dengan coating, serta kain dan jok pilihan.' },
  { q: 'Selain meja makan, bisa pesan apa saja?', a: 'Sofa, set kamar, kitchen set, bufet, meja TV, meja konsol, coffee table, kursi, dan furniture lainnya.' },
  { q: 'Bisa kirim ke luar kota?', a: 'Bisa. Pesanan kami sudah dikirim ke Jakarta, Surabaya, Semarang, hingga Pekalongan. Ongkos kirim dibahas lewat WhatsApp.' },
  { q: 'Berapa harga dan lama pengerjaan?', a: 'Tergantung model, ukuran, dan bahan. Kirim model yang Anda inginkan lewat WhatsApp untuk mendapatkan penawaran terbaru.' },
  { q: 'Apakah bisa datang langsung ke workshop?', a: 'Bisa, workshop kami di Jl. Bawu – Batealit RT 31/06, Jepara. Kabari dulu lewat WhatsApp sebelum datang.' },
] as const;
