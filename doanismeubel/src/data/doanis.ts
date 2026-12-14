// Konten website Doanis Meubel. Sumber: foto, video & sorotan Instagram @doanismeubel (Jan – Des 2026).
// Caption Instagram-nya seragam ("Solusi terbaik untuk produk Anda… custom furniture"), jadi nama & keterangan produk
// ditulis dari isi foto. Tidak ada harga, angka, atau testimoni karangan. TODO: minta pemilik mengecek nama produk.
import { highlights, posts as igPosts, type HighlightItem, type Media } from './media.generated';
import { extraPosts } from './extra';
import { jatiPosts } from './jati.generated';

const posts = { ...igPosts, ...extraPosts, ...jatiPosts };

export const site = {
  name: 'Doanis Meubel',
  short: 'Doanis',
  tagline: 'Interior & custom furniture',
  city: 'Jepara, Jawa Tengah',
  address: 'Jl. Raya Tahunan - Batealit, Ds. Mbawu RT 41 RW 08, Kec. Batealit, Kab. Jepara, Jawa Tengah 59461',
  email: 'doanismeubel123@gmail.com',
  instagram: 'https://www.instagram.com/doanismeubel/',
  igHandle: '@doanismeubel',
  maps: 'https://maps.google.com/?cid=4982423927970539205',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.1328319275212!2d110.727036!3d-6.6304194999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e71219589cae0f5%3A0x4525202a1b1726c5!2sDOANIS%20FURNITURE!5e0!3m2!1sid!2sid!4v1797213483244!5m2!1sid!2sid',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#produksi', label: 'Bukti kerja' },
  { href: '#sorotan', label: 'Katalog & bahan' },
  { href: '#proses', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'sofa' | 'kursi' | 'makan' | 'meja' | 'konsul' | 'kamar' | 'lainnya';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'sofa', label: 'Sofa' },
  { id: 'kursi', label: 'Kursi' },
  { id: 'makan', label: 'Set meja makan' },
  { id: 'meja', label: 'Meja tamu & meja' },
  { id: 'konsul', label: 'Konsul & credenza' },
  { id: 'kamar', label: 'Kamar tidur' },
  { id: 'lainnya', label: 'Bench & lainnya' },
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
  {"slug": "sofa-ukir-kulit", "name": "Set Sofa Tamu Ukir Kulit", "category": "sofa", "text": "Set sofa tamu klasik dari kayu jati berukir dengan jok kulit sintetis cokelat dan kancing tufted, lengkap dengan meja tamu ukir.", "specs": [{"label": "Material", "value": "Kayu jati ukir & kulit sintetis"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["baru-1"]},
  {"slug": "sofa-jati-retro", "name": "Sofa Jati Retro & Meja Kacang", "category": "sofa", "text": "Sofa dua dudukan berangka kayu jati dengan bantal jok putih, dipadukan sepasang meja tamu jati model kacang.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Finishing", "value": "Natural (bisa request)"}], "codes": ["baru-2"]},
  {"slug": "ranjang-headboard-velvet", "name": "Ranjang Headboard Velvet Gold", "category": "kamar", "text": "Dipan berjok velvet abu dengan headboard tinggi bermotif garis dan list stainless gold di kedua sisi.", "specs": [{"label": "Material", "value": "Rangka kayu, velvet, stainless gold"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["baru-3"]},
  {"slug": "sofa-jati-minimalis", "name": "Sofa Jati Minimalis & Meja Bundar", "category": "sofa", "text": "Sofa rangka kayu jati dengan bantal jok krem, lengkap meja tamu jati bundar bertingkat.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["Cy7uZZPBuqa", "Cy7uU5nh3Ar"]},
  {"slug": "sofa-tamu-ukir-jati", "name": "Sofa Tamu Ukir Jati Klasik", "category": "sofa", "text": "Set sofa tamu bergaya klasik dengan rangka jati berukir, jok putih, dan meja tamu ukir.", "specs": [{"label": "Material", "value": "Kayu jati ukir & jok"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CxenU_-h6uU", "CxenBkzBlhZ", "Cxemvz7BqDe"]},
  {"slug": "daybed-jati-krawang", "name": "Daybed Jati Ukir Krawang", "category": "sofa", "text": "Daybed (bale) kayu jati dengan ukiran krawang tembus dan jok beludru biru.", "specs": [{"label": "Material", "value": "Kayu jati ukir & jok"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CxXifgohwPy", "CxXiWInBtDG", "CxXiNqFhEUs"]},
  {"slug": "kursi-makan-jati-rotan", "name": "Kursi Makan Jati Sandaran Rotan", "category": "kursi", "text": "Kursi makan kayu jati dengan sandaran anyaman rotan dan dudukan berjok.", "specs": [{"label": "Material", "value": "Kayu jati, rotan & jok"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CxFeYgPB_u2", "CxFeSdxBQa2", "CxFeMYoBNdi"]},
  {"slug": "lemari-pakaian-jati", "name": "Lemari Pakaian Jati", "category": "lainnya", "text": "Lemari pakaian kayu jati solid dengan pintu panel dan laci bawah.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CdstftWr5Q5", "Cdsta58Lcbp", "CdstU-YLfg9"]},
  {"slug": "meja-kerja-jati", "name": "Meja Kerja Jati dengan Laci", "category": "meja", "text": "Meja kerja kayu jati warna gelap dengan susunan laci di satu sisi.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CdJx-msBtj1", "CdJx5CUhqSc", "CdJxzUAhwL4"]},
  {"slug": "meja-bundar-kursi-jati", "name": "Meja Bundar & Kursi Jati", "category": "makan", "text": "Meja bundar kayu jati berkaki silang dengan kursi berlengan, cocok untuk teras atau ruang makan kecil.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CaBEN56hJ4f", "CaBEFXlhr9p", "CaBD-UJhROh"]},
  {"slug": "pintu-gebyok-jati", "name": "Pintu Gebyok Ukir Jati", "category": "lainnya", "text": "Pintu gebyok khas Jepara dari kayu jati dengan ukiran penuh, untuk pintu utama atau penyekat ruang.", "specs": [{"label": "Material", "value": "Kayu jati ukir"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CYlef58ry5J", "CYlea97rAbO", "CYleRdtrzna"]},
  {"slug": "kursi-santai-jati-rotan", "name": "Kursi Santai Jati Rotan", "category": "kursi", "text": "Kursi santai rendah berangka kayu jati dengan sandaran dan dudukan anyaman rotan.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CYRnGqwhkwD", "CYRnB1LB56C", "CYRm-dKByIV"]},
  {"slug": "kursi-goyang-jati", "name": "Kursi Goyang Jati Berjok", "category": "kursi", "text": "Kursi goyang kayu jati dengan jok tufted dan sandaran kaki.", "specs": [{"label": "Material", "value": "Kayu jati & jok"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CWyst4Ehhz0", "CWyskn3hKfr", "CWysY5zBwWL"]},
  {"slug": "set-makan-top-jati", "name": "Set Makan Top Jati & Kursi Ukir", "category": "makan", "text": "Meja makan dengan top kayu jati tebal, kursi ukir berjok, dan bangku panjang.", "specs": [{"label": "Material", "value": "Kayu jati & jok"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CUpqIAFhu16", "CUpqEAYh4uv", "CUpp_v1BaqI"]},
  {"slug": "ranjang-tingkat-jati", "name": "Ranjang Tingkat Jati", "category": "kamar", "text": "Ranjang susun kayu jati dengan tangga laci penyimpanan di samping.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CLGw9P_rScj", "CLGw6nPrSd2", "CLGw1Q3LG2P"]},
  {"slug": "meja-makan-trembesi", "name": "Meja Makan Kayu Trembesi Utuh", "category": "makan", "text": "Meja makan dari papan kayu trembesi utuh (slab) dengan kaki besi hitam dan bangku panjang.", "specs": [{"label": "Material", "value": "Kayu trembesi & besi"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["CCCgfdNgLSI", "CCCgeDyg_gD", "CCCgcJPgbcN"]},
  {"slug": "lemari-laci-jati", "name": "Lemari Laci & Rak Sepatu Jati", "category": "lainnya", "text": "Lemari laci bertingkat dan rak sepatu dari kayu jati dengan finishing natural.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["B7n9tPYA-_s", "B7n9p4DAzia", "B7n9nyqgTWJ"]},
  {"slug": "ranjang-kanopi-jati", "name": "Ranjang Kanopi Ukir Jati", "category": "kamar", "text": "Ranjang kanopi (tiang empat) dari kayu jati dengan ukiran pada headboard dan tiang bubut.", "specs": [{"label": "Material", "value": "Kayu jati ukir"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["B33XUzJgPPG", "B33XSntAjDq", "B33XOi6AImw"]},
  {"slug": "kursi-goyang-kulit-jati", "name": "Kursi Goyang Jati Jok Kulit", "category": "kursi", "text": "Kursi goyang kayu jati berukir dengan jok kulit sintetis cokelat tufted.", "specs": [{"label": "Material", "value": "Kayu jati ukir & kulit sintetis"}, {"label": "Finishing", "value": "Natural / sesuai request"}], "codes": ["Bxf0GyugwGc", "Bxf0AzlgOZU", "Bxfz4o5Al9A"]},
  {"slug": "kursi-makan-tufted", "name": "Kursi Makan Tufted Putih", "category": "kursi", "text": "Kursi makan sandaran tinggi dengan jahitan kancing (tufted) dan kaki kayu hitam, cocok untuk ruang makan rumah maupun resto.", "specs": [{"label": "Material", "value": "Rangka kayu & jok"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DTMH65WEiuZ", "DTSiO3MEnoK", "DcWII_EIOO2", "DcWIWqumsYm", "DcWIdI5ofkO"]},
  {"slug": "kursi-santai-rotan", "name": "Kursi Santai Sandaran Rotan", "category": "kursi", "text": "Kursi santai berlengan dengan sisi anyaman rotan dan bantal jok tebal.", "specs": [{"label": "Material", "value": "Kayu, rotan & jok kain"}, {"label": "Warna jok", "value": "Bisa request"}], "codes": ["DTY6-d5kouF", "DTY61xnki1l", "DTY8KaFEseY"]},
  {"slug": "meja-konsul-jati", "name": "Meja Konsul Kayu Jati", "category": "konsul", "text": "Meja konsul kayu dengan ujung atas melengkung bergaya klasik, untuk foyer atau ruang tamu.", "specs": [{"label": "Material", "value": "Kayu"}, {"label": "Finishing", "value": "Natural (bisa request)"}], "codes": ["DTcK1jUkq9m", "DTcK6oQEvzy", "DTcws8AkuP1"]},
  {"slug": "konsul-stainless-hitam", "name": "Meja Konsul Stainless Top Hitam", "category": "konsul", "text": "Meja konsul kaki stainless gold berbentuk lengkung dengan top hitam mengilap.", "specs": [{"label": "Material", "value": "Stainless gold & top hitam"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DURqUMUkqLB", "DURqeTyEoDR", "DURrX7hkgor"]},
  {"slug": "meja-kerja-hitam-gold", "name": "Meja Kerja Hitam Aksen Gold", "category": "meja", "text": "Meja kerja permukaan hitam glossy dengan kaki dan list stainless gold.", "specs": [{"label": "Material", "value": "Panel hitam glossy & stainless"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DUn-NJmEp18", "DUn-R4Xko0n", "DUn8zYkEvTw"]},
  {"slug": "kursi-makan-jati-klasik", "name": "Kursi Makan Jati Klasik", "category": "kursi", "text": "Kursi makan berlengan dari kayu dengan jok dan sandaran kain putih berpaku hias.", "specs": [{"label": "Material", "value": "Rangka kayu & jok"}, {"label": "Finishing", "value": "Natural (bisa request)"}], "codes": ["DUoASNlEk7Y", "DUoAWE4kqJR", "DUoAdKiEqft"]},
  {"slug": "kursi-makan-velvet", "name": "Kursi Makan Velvet Lengkung", "category": "kursi", "text": "Kursi makan berjok velvet dengan sandaran melengkung dan kaki hitam ujung gold.", "specs": [{"label": "Material", "value": "Jok velvet, kaki kayu & gold"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DUqgoqpkmQ-", "DUqguRZEqgk", "DUqgxEWErsw"]},
  {"slug": "sofa-2-seater-abu", "name": "Sofa 2 Seater & Meja Marmer", "category": "sofa", "text": "Sofa dua dudukan warna abu dengan kaki gold, dipadukan meja tamu top marmer kaki stainless.", "specs": [{"label": "Material", "value": "Rangka kayu, kain, stainless"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DUqpcHjkoVb", "DUqpeGBEvGn", "DUqpjlaEpd3"]},
  {"slug": "sofa-l-kulit", "name": "Sofa L Kulit Oranye", "category": "sofa", "text": "Sofa sudut (L) berbahan kulit sintetis warna oranye dengan meja tamu hitam kaki gold.", "specs": [{"label": "Material", "value": "Kulit sintetis & rangka kayu"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DUqrR-zElLj", "DUqrWPoEhoo", "DUqrZY8Eg97"]},
  {"slug": "set-makan-stainless-tosca", "name": "Set Meja Makan Stainless & Kursi Velvet", "category": "makan", "text": "Meja makan kaki stainless top kaca dengan kursi velvet tosca untuk ruang makan modern.", "specs": [{"label": "Material", "value": "Stainless, kaca, jok velvet"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DU-SX_Pkk5t", "DU-SeNZEqmK", "DU-UkIXEgi0"]},
  {"slug": "sofa-klasik-ukir", "name": "Sofa Klasik Ukir", "category": "sofa", "text": "Sofa dan chaise bergaya klasik dengan rangka ukir dan jok beludru.", "specs": [{"label": "Material", "value": "Rangka kayu ukir & jok"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DU9-aXikukU", "DU9942-kmjI", "DU99zSiEg74"]},
  {"slug": "meja-makan-stainless-gold", "name": "Meja Makan Stainless Gold", "category": "makan", "text": "Meja makan panjang berkaki stainless gold dengan desain huruf, lengkap kursi berjok.", "specs": [{"label": "Material", "value": "Stainless gold & top kaca/marmer"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DVbj4gDEs2m", "DVbj_gwkmPV", "DVbjwozEvxb"]},
  {"slug": "kursi-makan-kulit", "name": "Kursi Makan Kulit Sandaran Tinggi", "category": "kursi", "text": "Kursi makan sandaran tinggi berjok kulit sintetis cokelat dengan list kayu gelap.", "specs": [{"label": "Material", "value": "Rangka kayu & kulit sintetis"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DVtWFO7EnD4", "DVtWMQdkqW2", "DVtWXGeksxz"]},
  {"slug": "sofa-pisang", "name": "Sofa Pisang (Sofa Lengkung)", "category": "sofa", "text": "Sofa lengkung model pisang terpasang di rumah pelanggan, nyaman untuk ruang tamu luas.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DV84XPlElKQ", "DV84bbekrHh", "DV84n87kmgY"]},
  {"slug": "kursi-cafe-besi", "name": "Kursi Cafe Rangka Besi", "category": "kursi", "text": "Kursi cafe rangka besi melengkung dengan jok dan sandaran kain biru.", "specs": [{"label": "Material", "value": "Besi & jok kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DWIfihXEZfg", "DWIfmfpER-o", "DWIgTqVkSuJ"]},
  {"slug": "kamar-tidur", "name": "Interior Kamar Tidur", "category": "kamar", "text": "Pengerjaan kamar tidur: headboard berpanel, dipan, dan lemari tanam sesuai ruangan.", "specs": [{"label": "Lingkup", "value": "Headboard, dipan, lemari"}, {"label": "Ukuran", "value": "Mengikuti ruangan"}], "codes": ["DWbMxi0kv1k", "DWbMz9VkqqG", "DWbNmylEsma"]},
  {"slug": "wing-chair", "name": "Wing Chair Tufted Biru", "category": "kursi", "text": "Kursi wing chair sandaran tinggi dengan jahitan tufted dan kaki kayu.", "specs": [{"label": "Material", "value": "Rangka kayu & jok"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DW8KetlkRYF"]},
  {"slug": "ruang-makan-mewah", "name": "Set Ruang Makan Mewah", "category": "makan", "text": "Set ruang makan dengan kursi tufted dan meja top marmer di rumah pelanggan.", "specs": [{"label": "Material", "value": "Marmer, stainless, jok"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DW8KnFCkdGV", "DXCXqk1kniu"]},
  {"slug": "lounge-chair-stainless", "name": "Lounge Chair Stainless Gold", "category": "kursi", "text": "Kursi santai berjok dengan rangka stainless gold, cocok untuk ruang tamu atau lobi.", "specs": [{"label": "Material", "value": "Stainless gold & jok"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DW8Kut3Ea6Z", "DW8LBfMkWlI", "DXCX_b_EpTj"]},
  {"slug": "meja-bundar-gold", "name": "Meja Bundar Kaki Gold", "category": "meja", "text": "Meja bundar top marmer dengan kaki stainless gold bertingkat.", "specs": [{"label": "Material", "value": "Marmer & stainless gold"}], "codes": ["DW8LIZCkRbm"]},
  {"slug": "kursi-bar-tosca", "name": "Kursi Bar Stainless", "category": "kursi", "text": "Kursi bar berjok kain dengan rangka stainless gold untuk meja bar atau pantry.", "specs": [{"label": "Material", "value": "Stainless & jok kain"}, {"label": "Tinggi", "value": "Bisa custom"}], "codes": ["DW8LOuQkTb2", "DXCX1uKEiXj"]},
  {"slug": "sofa-outdoor-modular", "name": "Sofa Modular & Meja Jati", "category": "sofa", "text": "Sofa modular krem dengan alas kayu dan meja tengah berkisi dari kayu jati.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DX1uN1rEukl", "DX1uUYUEjqy", "DX1ufpySk8s"]},
  {"slug": "bench-storage", "name": "Bench Penyimpanan Berjok", "category": "lainnya", "text": "Bench berjok dengan tutup yang bisa dibuka sebagai tempat penyimpanan.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DX3--4ZkoQG", "DX3-0F4EoBD"]},
  {"slug": "chaise-lounge", "name": "Chaise Lounge Putih", "category": "sofa", "text": "Sofa chaise (kursi panjang) bergaya klasik dengan kaki kayu bubut.", "specs": [{"label": "Material", "value": "Rangka kayu & jok"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DX3-HFtkvN1", "DX3-LHlSbLs", "DX3975jkr7T"]},
  {"slug": "bench-panjang", "name": "Bench Panjang Berjok", "category": "lainnya", "text": "Bench panjang berjok kain dengan lengan melengkung, untuk ujung tempat tidur atau ruang tunggu.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DX3-ds2kkTA", "DX3-hskkqnP", "DX3-mX2ypWH", "DX3_K5LyUuU"]},
  {"slug": "kursi-kerang", "name": "Kursi Kerang (Shell Chair)", "category": "kursi", "text": "Kursi sandaran berbentuk kerang dengan jok velvet dan kaki gold.", "specs": [{"label": "Material", "value": "Jok velvet & kaki besi gold"}, {"label": "Warna", "value": "Pink, abu, atau request"}], "codes": ["DX38IZAEtUF", "DX38NKyEpOB", "DX38RBNyavo"]},
  {"slug": "kursi-makan-boucle", "name": "Kursi Makan Lengan Boucle", "category": "kursi", "text": "Kursi makan berlengan penuh dengan kain tekstur boucle.", "specs": [{"label": "Material", "value": "Rangka kayu & kain boucle"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DX38bumEubg", "DX38k30EkbP", "DX38qbFSE6T"]},
  {"slug": "sofa-lengkung-abu", "name": "Sofa Lengkung & Ottoman", "category": "sofa", "text": "Sofa lengkung berjok kain abu lengkap dengan ottoman bundar.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DX39Ka1Eqfi", "DX39QPbEoTY", "DX39aa8SUxj"]},
  {"slug": "kursi-lounge-boucle", "name": "Kursi Lounge Boucle", "category": "kursi", "text": "Kursi santai tanpa lengan dengan bentuk membulat dan kain boucle putih.", "specs": [{"label": "Material", "value": "Kain boucle"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DX39obMEryY", "DX39smUkrF3", "DX39xWSy-FV"]},
  {"slug": "kursi-bar-kulit", "name": "Kursi Bar Kulit Rangka Gold", "category": "kursi", "text": "Kursi bar jok kulit sintetis dengan rangka stainless gold.", "specs": [{"label": "Material", "value": "Stainless gold & kulit sintetis"}, {"label": "Tinggi", "value": "Bisa custom"}], "codes": ["DZHOLq9Gu56", "DZHOUuKmjXU", "DZHOpgvIeU_"]},
  {"slug": "sofa-l-putih", "name": "Sofa L Putih", "category": "sofa", "text": "Sofa sudut (L) warna putih tulang dengan banyak bantal.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DZHPqf8mr6c", "DZHPtw_I0w9", "DZHPwGeoAdq"]},
  {"slug": "sofa-lengkung-teras", "name": "Sofa Lengkung Abu", "category": "sofa", "text": "Sofa lengkung berjok kain abu dengan sandaran rendah.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DZkM_pJIdJ7", "DZkMi3CGitD", "DZkMnUlmga2"]},
  {"slug": "meja-tamu-kayu-besi", "name": "Meja Tamu Kayu Solid Kaki Besi", "category": "meja", "text": "Meja tamu top kayu solid tebal dengan kaki besi hitam.", "specs": [{"label": "Material", "value": "Kayu solid & besi"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DZkN4iIom5i", "DZkNux8mqxe", "DZkNx-ymvmf"]},
  {"slug": "sofa-modular-lengkung", "name": "Sofa Modular Lengkung", "category": "sofa", "text": "Sofa modular dengan ujung melengkung dan ottoman, bisa disusun sesuai ruangan.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DZkNPaZGj4d", "DZkNY9ZGlMI", "DZkNh-tIrsw"]},
  {"slug": "meja-bundar-kayu", "name": "Meja Bundar Kayu Solid", "category": "meja", "text": "Meja bundar dari kayu solid dengan kaki silinder bertekstur.", "specs": [{"label": "Material", "value": "Kayu solid"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DZkOE0YGg3O", "DZkOIqumuKI", "DZkOlLmIRnD"]},
  {"slug": "sofa-3-seater-putih", "name": "Sofa 3 Seater Putih Kaki Gold", "category": "sofa", "text": "Sofa tiga dudukan putih dengan kaki gold ramping.", "specs": [{"label": "Material", "value": "Rangka kayu, kain, kaki gold"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DZoiep6kSkk", "DZoijyKEYtL", "DZoiuqtRJPm"]},
  {"slug": "loveseat-putih", "name": "Loveseat Putih Kaki Kayu", "category": "sofa", "text": "Sofa dua dudukan bergaya empuk dengan kaki kayu natural.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DZ7c_XpyrKt", "DZ7dFhqkiMy", "DZ7dNSByuhm"]},
  {"slug": "set-ruang-tamu-hijau", "name": "Set Ruang Tamu Putih & Hijau", "category": "sofa", "text": "Set sofa putih, kursi berlengan hijau, dan meja tamu top marmer.", "specs": [{"label": "Material", "value": "Rangka kayu, kain, marmer"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DZ7d6O9ktEj", "DZ7dycOSAqb", "DZ7eGIvSDxz"]},
  {"slug": "meja-tamu-marmer-gold", "name": "Meja Tamu Marmer List Gold", "category": "meja", "text": "Meja tamu top marmer putih bersegi dengan list stainless gold.", "specs": [{"label": "Material", "value": "Marmer & stainless gold"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DaVEg4AGskp", "DaVEmnwGg45", "DaVEzTOoCo7"]},
  {"slug": "sofa-l-chaise", "name": "Sofa L dengan Chaise", "category": "sofa", "text": "Sofa sudut putih dengan perpanjangan chaise untuk selonjor.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DaVGIvNGlk1", "DaVGNJeGk5o", "DaVGXMNqyFz"]},
  {"slug": "set-sofa-krem", "name": "Set Sofa Krem & Kursi Putar", "category": "sofa", "text": "Sofa krem tiga dudukan, kursi santai, dan meja tamu bundar gold.", "specs": [{"label": "Material", "value": "Rangka kayu, kain, stainless"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DanacOOGrcL", "Danal5WGkwI", "DancDV2oCq7"]},
  {"slug": "set-makan-oval-walnut", "name": "Set Meja Makan Oval Walnut", "category": "makan", "text": "Meja makan oval warna walnut dengan kaki lengkung dan kursi berlengan jok abu.", "specs": [{"label": "Material", "value": "Kayu & jok kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DbYU6gjmk00", "DbYU_49mq1I", "DbYVEVCIZlV"]},
  {"slug": "konsul-kupu-gold", "name": "Meja Konsul Stainless Gold Lengkung", "category": "konsul", "text": "Meja konsul top marmer putih dengan kaki stainless gold berbentuk lengkung ganda.", "specs": [{"label": "Material", "value": "Stainless gold & marmer"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DbYUi8EGhJV", "DbYUooHmvuE", "DbYUuqyIJ-Y"]},
  {"slug": "meja-tamu-oval-hitam", "name": "Meja Tamu Oval Hitam", "category": "meja", "text": "Meja tamu oval permukaan hitam dengan kaki kayu berbentuk lengkung.", "specs": [{"label": "Material", "value": "Kayu"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DbYVRoCGrXb", "DbYVXPXGqRJ", "DbYVcD6IghD"]},
  {"slug": "sofa-l-abu", "name": "Sofa L Abu", "category": "sofa", "text": "Sofa sudut abu dengan dudukan dalam dan bantal sandaran.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DbYVnigkvm5", "DbYVuCGEr33", "DbYVyY3yOpU"]},
  {"slug": "kursi-besi-outdoor", "name": "Kursi Rangka Besi Hitam", "category": "kursi", "text": "Kursi berlengan rangka besi hitam dengan bantal jok putih, untuk teras atau cafe.", "specs": [{"label": "Material", "value": "Besi & jok kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DbqtdJjSRGP", "DbqtheBErMk", "DbqtoOmyxbs"]},
  {"slug": "sofa-l-krem", "name": "Sofa L Krem", "category": "sofa", "text": "Sofa sudut krem dengan alas rendah dan bantal sandaran.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DbrYKB6yOhU", "DbrYO_vEkdQ", "DbrYTUayE42"]},
  {"slug": "set-outdoor-salur", "name": "Set Sofa Outdoor Salur", "category": "sofa", "text": "Set sofa dan kursi rangka hitam dengan bantal motif salur hijau-putih, plus meja tengah.", "specs": [{"label": "Material", "value": "Rangka besi/aluminium & kain outdoor"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DdElaTrGtgS", "DdEleCoIZFy", "DdElmhNICIh"]},
  {"slug": "sofa-lengkung-boucle", "name": "Sofa Lengkung Boucle Putih", "category": "sofa", "text": "Sofa melengkung berbalut kain boucle putih dengan detail sandaran bergaris.", "specs": [{"label": "Material", "value": "Rangka kayu & kain boucle"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DdKj3ePSoup", "DdKjYhpkqcl", "DdKjhYMEkwG", "DdKjp7TSQHK"]},
  {"slug": "sofa-3-seater-modern", "name": "Sofa 3 Seater Modern", "category": "sofa", "text": "Sofa tiga dudukan putih dengan lengan tebal bergaris hitam.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DdKjvy1SRA5", "DdKjzv9SVBX"]},
  {"slug": "kursi-santai-kayu", "name": "Kursi Santai Rangka Kayu", "category": "kursi", "text": "Kursi santai berlengan kayu gelap dengan bantal jok abu berjahit kotak.", "specs": [{"label": "Material", "value": "Kayu & jok kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DdeL1QSI0u-", "DdeMB4PGv-9", "DdeMJrEoeMj"]},
  {"slug": "kursi-bulat-pumpkin", "name": "Kursi Bulat (Pumpkin Chair)", "category": "kursi", "text": "Kursi santai bulat dengan jahitan bergelombang seperti labu.", "specs": [{"label": "Material", "value": "Kain"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DdeYEdtGtd4", "DdeYM9vmgry", "DdeYUmAIJCJ"]},
  {"slug": "credenza-putih-gold", "name": "Credenza Putih List Gold", "category": "konsul", "text": "Credenza panjang warna putih dengan laci, pintu, dan list gold.", "specs": [{"label": "Material", "value": "Panel kayu & stainless gold"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["Ddge7DPoQOK", "DdgerrRmln6", "Ddgevz8IGZt"]},
  {"slug": "sofa-modular-krem", "name": "Sofa Modular Krem & Meja Bundar", "category": "sofa", "text": "Sofa modular krem dengan meja samping kayu dan ottoman bundar top kayu.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DdgeVmFms0c", "DdgebgHmqWP", "DdgefkbIVOD"]},
  {"slug": "dipan-jok", "name": "Dipan Kayu Berjok", "category": "kamar", "text": "Dipan kayu dengan dudukan dan headboard berjok, bisa dibuat untuk rumah atau penginapan.", "specs": [{"label": "Material", "value": "Kayu & jok"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DdjARIsmhGX", "DdjAYYZI0zg", "DdjAc00I42x"]},
  {"slug": "meja-tamu-oval-stainless", "name": "Meja Tamu Oval List Stainless", "category": "meja", "text": "Meja tamu oval berwarna gelap dengan sabuk stainless di sekelilingnya.", "specs": [{"label": "Material", "value": "Kayu & stainless"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DdjAlQHGp7x", "DdjAqvLmlzG", "DdjAtgpoaQW"]},
  {"slug": "meja-tamu-bulat-laci", "name": "Meja Tamu Bulat Bertingkat", "category": "meja", "text": "Pasangan meja bundar salur dengan laci, top marmer dan kaca hitam.", "specs": [{"label": "Material", "value": "Panel salur, marmer, kaca, stainless"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DeBM-JnoAby", "DeBNIREGlLo", "DeBNNyCohiL"]},
  {"slug": "kursi-makan-dua-warna", "name": "Kursi Makan Dua Warna", "category": "kursi", "text": "Kursi makan berlengan dengan jok abu dan cangkang belakang cokelat.", "specs": [{"label": "Material", "value": "Rangka kayu, kain & kulit sintetis"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["Dep3SMQEh6V", "Dep3VaDSlu1", "Dep3eziS1YA"]},
  {"slug": "set-makan-velvet-kuning", "name": "Set Meja Makan Kaca & Kursi Velvet", "category": "makan", "text": "Meja makan top kaca kaki stainless gold dengan kursi velvet kuning mustard.", "specs": [{"label": "Material", "value": "Kaca, stainless gold, jok velvet"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DfmZ7XAmQ-5", "DfmaF_DGaOr", "DfmaKLaoEd2"]},
  {"slug": "meja-tamu-awan-gold", "name": "Meja Tamu Marmer Bentuk Awan", "category": "meja", "text": "Meja tamu top marmer berbentuk awan dengan badan stainless gold mengilap.", "specs": [{"label": "Material", "value": "Marmer & stainless gold"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["Df9SGs4mpJi", "Df9SOOVGq4f", "Df9Sc1EITcn"]},
  {"slug": "sofa-modular-putih", "name": "Sofa Modular Putih & Meja Kayu", "category": "sofa", "text": "Sofa modular putih dengan alas kayu gelap dan meja kecil terintegrasi.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DgAjK_JGpeW", "DgAjOvWIBA3", "DgAjUU5Is_x"]},
  {"slug": "sofa-u-putih", "name": "Sofa U Putih", "category": "sofa", "text": "Sofa bentuk U putih dengan sandaran melengkung untuk ruang keluarga besar.", "specs": [{"label": "Material", "value": "Rangka kayu & kain"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["DgXWeIPyF_V", "DgXWkfDErva", "DgXWwcWSO4h"]},
  {"slug": "credenza-hitam-gold", "name": "Credenza Hitam Gold 270 cm", "category": "konsul", "text": "Credenza panjang hitam bergaris dengan list dan kaki gold.", "specs": [{"label": "Material", "value": "Panel hitam & stainless gold"}, {"label": "Ukuran", "value": "270 × 45 × 70 cm"}], "codes": ["DgkP5CrEgY9", "DgkPubGybZw", "DgkQAUKyI5o"]},
  {"slug": "kursi-santai-boucle", "name": "Kursi Santai Boucle (Tub Chair)", "category": "kursi", "text": "Kursi santai bentuk tabung dengan kain boucle dan kaki hitam ramping.", "specs": [{"label": "Material", "value": "Kain boucle & kaki besi"}, {"label": "Warna", "value": "Bisa request"}], "codes": ["DgkR4gGkjMI", "DgkSCGPkoCS", "DgkScGCSdKh"]},
  {"slug": "konsul-salur-stainless", "name": "Meja Konsul Salur & Stainless", "category": "konsul", "text": "Meja konsul dengan kaki salur putih, top marmer, dan rangka stainless gold.", "specs": [{"label": "Material", "value": "Panel salur, marmer, stainless"}, {"label": "Ukuran", "value": "Bisa custom"}], "codes": ["Dgkrc40yY6Z", "DgkrlAsksQr", "Dgkrp3fyKDN"]},
];

// Post yang belum masuk produk mana pun tetap ditampilkan, kecuali poster promo berharga
const skip = new Set<string>();
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c) && !skip.has(c));
if (rest.length) {
  list.push({ slug: 'koleksi-lainnya', name: 'Koleksi Lainnya', category: 'lainnya', text: 'Karya lain Doanis Meubel.', specs: [{ label: 'Custom', value: 'Desain, ukuran, warna' }], codes: rest });
}

export type Material = 'kayu' | 'modern';
export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string; material: Material };

// Bahan utama dibaca dari nama, keterangan & spesifikasi: jati, trembesi, rotan, ukir = kayu; sisanya stainless/modern
const kayuRe = /jati|trembesi|rotan|ukir|kayu solid/i;
export const materials: { id: Material | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua bahan' },
  { id: 'kayu', label: 'Kayu jati & ukir' },
  { id: 'modern', label: 'Stainless & modern' },
];

// Produk dengan foto terbaik tampil paling awal di koleksi; sisanya mengikuti urutan Instagram
const featured = ['sofa-pisang', 'sofa-jati-retro', 'sofa-tamu-ukir-jati', 'ruang-makan-mewah', 'lounge-chair-stainless', 'meja-tamu-marmer-gold', 'konsul-kupu-gold', 'sofa-lengkung-boucle', 'set-makan-oval-walnut', 'kursi-bar-kulit', 'sofa-3-seater-putih', 'kamar-tidur', 'ranjang-kanopi-jati', 'ranjang-headboard-velvet', 'meja-makan-trembesi', 'sofa-ukir-kulit', 'meja-tamu-awan-gold', 'credenza-putih-gold'];
list.sort((x, y) => {
  const a = featured.indexOf(x.slug), b = featured.indexOf(y.slug);
  return (a < 0 ? 99 : a) - (b < 0 ? 99 : b);
});

const mapped: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  const material: Material = kayuRe.test([p.name, p.text, ...p.specs.map((x) => x.value)].join(' ')) ? 'kayu' : 'modern';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date, material };
});

// Permintaan pemilik: produk kayu jati & ukir tampil paling depan, baru produk stainless/modern
export const products: ProductFull[] = [...mapped.filter((p) => p.material === 'kayu'), ...mapped.filter((p) => p.material !== 'kayu')];

// Penjelasan tiap sorotan Instagram. Kalimat umum yang menggambarkan isi foto/video, tanpa angka, nama,
// atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  {
    slug: 'owner',
    name: 'Hasil ke pelanggan',
    title: 'Diantar & dicek langsung oleh owner',
    text: 'Dokumentasi owner Doanis Meubel bersama furniture yang sudah jadi, dari meja makan, dipan, sampai credenza, sebelum dan saat diserahkan ke pelanggan.',
    points: ['Produk dicek sebelum dikirim', 'Dokumentasi di lokasi pelanggan'],
  },
  {
    slug: 'pengiriman',
    name: 'Pengiriman',
    title: 'Dibungkus rapi lalu dikirim',
    text: 'Furniture dibungkus terpal dan pelindung, dimuat ke pikap atau kontainer, lalu diantar ke alamat tujuan. Detail ekspedisi dibahas saat pemesanan.',
    points: ['Pengiriman pikap & kontainer', 'Ekspedisi dibahas lewat WhatsApp'],
  },
  {
    slug: 'project-cafe',
    name: 'Project cafe',
    title: 'Furniture untuk cafe',
    text: 'Contoh pengerjaan set meja dan kursi kayu untuk kebutuhan cafe.',
    points: ['Pesanan jumlah banyak', 'Model & warna seragam'],
  },
  {
    slug: 'consul-stenlis',
    name: 'Konsul stainless',
    title: 'Pilihan model meja konsul stainless',
    text: 'Referensi model meja konsul berkaki stainless gold dengan top marmer atau kaca. Pilih model yang Anda suka, ukurannya bisa disesuaikan.',
    points: ['Kaki stainless gold berbagai bentuk', 'Top marmer atau kaca'],
  },
  {
    slug: 'kursi-bar',
    name: 'Kursi bar',
    title: 'Pilihan model kursi bar',
    text: 'Referensi kursi bar dan meja bar untuk pantry, cafe, atau mini bar di rumah.',
    points: ['Tinggi kursi menyesuaikan meja', 'Warna jok bisa dipilih'],
  },
  {
    slug: 'meja-makan',
    name: 'Meja makan',
    title: 'Pilihan model meja makan',
    text: 'Referensi set meja makan top marmer dengan kaki stainless dan kursi berjok untuk ruang makan modern.',
    points: ['Ukuran meja & jumlah kursi bisa custom', 'Kombinasi marmer & stainless'],
  },
  {
    slug: 'meja-stainliss',
    name: 'Meja stainless',
    title: 'Pilihan meja tamu stainless',
    text: 'Referensi meja tamu dan meja samping berkaki stainless dengan top marmer, tunggal maupun bertingkat.',
    points: ['Bundar, oval, atau bertingkat', 'Top marmer atau kaca'],
  },
  {
    slug: 'marmer-marble',
    name: 'Marmer',
    title: 'Pilihan top marmer',
    text: 'Contoh lembaran marmer untuk top meja, dari putih bercorak sampai hitam, sebelum dipotong sesuai ukuran pesanan.',
    points: ['Motif putih, krem, abu, hitam', 'Dipotong sesuai ukuran meja'],
  },
  {
    slug: 'pvc',
    name: 'Panel PVC',
    title: 'Pilihan panel PVC motif marmer',
    text: 'Contoh panel PVC bermotif marmer untuk pelapis dinding atau furniture, lengkap dengan kode motifnya.',
    points: ['Banyak pilihan motif', 'Tanyakan kode motif lewat WhatsApp'],
  },
  {
    slug: 'sempel-kain',
    name: 'Sampel kain',
    title: 'Pilih sendiri warna & jenis kain jok',
    text: 'Katalog sampel kain jok dari berbagai jenis dan warna. Pilih yang paling cocok dengan ruangan Anda.',
    points: ['Velvet, boucle, linen, dan lainnya', 'Puluhan pilihan warna'],
  },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });
const kerja = ['owner', 'pengiriman', 'project-cafe'];

/** Galeri bukti kerja: owner, pengiriman, project */
export const workshop = kerja.map((k) => stories.find((x) => x.slug === k)!).map(withItems).filter((s) => s.items.length);

/** Katalog model & pilihan bahan */
export const sorotan = stories.filter((st) => !kerja.includes(st.slug)).map(withItems).filter((st) => st.items.length);

/** Doanis Meubel belum punya sorotan testimoni, jadi bagian testimoni tidak ditampilkan */
export const testimoni: HighlightItem[] = [];

export const usaha = [
  { icon: 'home', title: 'Rumah', text: 'Sofa, set meja makan, meja tamu, hingga kamar tidur untuk hunian.' },
  { icon: 'cafe', title: 'Cafe & resto', text: 'Kursi, meja, dan kursi bar dalam jumlah banyak dengan model seragam.' },
  { icon: 'hotel', title: 'Kantor & hotel', text: 'Meja kerja, credenza, dan furniture lobi sesuai konsep interior.' },
  { icon: 'desain', title: 'Desain sendiri', text: 'Kirim foto atau gambar referensi, pilih ukuran & warna, kami buatkan.' },
] as const;

export const steps = [
  { title: 'Kirim referensi', text: 'Pilih model dari koleksi atau kirim foto/desain furniture yang Anda inginkan.' },
  { title: 'Pilih bahan', text: 'Tentukan ukuran, warna, jenis kain jok, dan top marmer bersama kami lewat WhatsApp.' },
  { title: 'Produksi', text: 'Furniture dikerjakan sesuai kesepakatan, perkembangannya bisa ditanyakan.' },
  { title: 'Dicek & dibungkus', text: 'Produk dicek lalu dibungkus pelindung sebelum dimuat.' },
  { title: 'Kirim', text: 'Diantar ke alamat Anda, detail ekspedisi dibahas di awal.' },
] as const;

export const faqs = [
  {
    q: 'Apakah bisa custom desain, ukuran, dan warna?',
    a: 'Bisa. Kami menyediakan layanan custom furniture: pilih ukuran dan warna sesuai selera dan gaya Anda. Kirim foto atau referensi lewat WhatsApp.',
  },
  {
    q: 'Bahan apa saja yang bisa dipilih?',
    a: 'Tergantung model: rangka kayu, stainless (termasuk finishing gold), top marmer atau kaca, serta berbagai jenis kain jok seperti velvet dan boucle. Sampel kain dan marmer bisa dilihat di bagian Katalog & bahan.',
  },
  {
    q: 'Model di bagian katalog bisa dipesan?',
    a: 'Bisa. Model di katalog adalah referensi; ukuran, warna, dan bahannya bisa disesuaikan. Kirim gambar model yang Anda pilih lewat WhatsApp.',
  },
  {
    q: 'Melayani pesanan untuk cafe, kantor, atau hotel?',
    a: 'Ya, termasuk pesanan dalam jumlah banyak. Ceritakan kebutuhan Anda lewat WhatsApp.',
  },
  {
    q: 'Berapa harga dan lama pengerjaan?',
    a: 'Tergantung model, ukuran, bahan, dan jumlah. Kirim model yang Anda inginkan lewat WhatsApp untuk mendapatkan penawaran.',
  },
  {
    q: 'Bisa kirim ke luar kota?',
    a: 'Bisa. Furniture dibungkus pelindung lalu dikirim dengan pikap atau kontainer. Detail ekspedisi dan ongkos kirim dibahas saat pemesanan.',
  },
] as const;
