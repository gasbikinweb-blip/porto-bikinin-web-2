// Konten website Banyujati Furniture Jepara. Sumber: caption & foto Instagram @banyujati_furniture_jepara (2020 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Poster yang mencantumkan harga sengaja tidak dipakai (harga bisa berubah),
// begitu juga postingan pribadi lama (kebun cabai, dll). TODO: minta pemilik mengecek nama produk.
import { highlights, posts, type Media } from './media.generated';

export const site = {
  name: 'Banyujati Furniture',
  short: 'Banyujati',
  tagline: 'Furniture kayu jati Jepara',
  city: 'Jepara, Jawa Tengah',
  address: 'Surodadi RT 15 RW 05, Kec. Kedung, Kab. Jepara, Jawa Tengah',
  email: 'banyukusuma6@gmail.com',
  instagram: 'https://www.instagram.com/banyujati_furniture_jepara/',
  igHandle: '@banyujati_furniture_jepara',
  threads: 'https://www.threads.com/@banyujati_furniture_jepara',
  tokopedia: 'https://www.tokopedia.com/banyujati-furniture',
  shopee: 'https://id.shp.ee/P56Lq8Rh',
  maps: 'https://www.google.com/maps/search/?api=1&query=-6.6858389%2C110.6481550',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15850.686081653612!2d110.64616595!3d-6.6875485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70e10c04db09c9%3A0xe831c3f7109242bc!2sSurodadi%2C%20Kec.%20Kedung%2C%20Kabupaten%20Jepara%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1797260877628!5m2!1sid!2sid',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#produksi', label: 'Produksi' },
  { href: '#sorotan', label: 'Sorotan' },
  { href: '#proses', label: 'Cara pesan' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'makan' | 'kursi' | 'tamu' | 'tidur' | 'simpan' | 'lainnya';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'makan', label: 'Set meja makan' },
  { id: 'kursi', label: 'Kursi' },
  { id: 'tamu', label: 'Sofa & ruang tamu' },
  { id: 'tidur', label: 'Kamar tidur' },
  { id: 'simpan', label: 'Lemari, partisi & bufet' },
  { id: 'lainnya', label: 'Meja, bench & outdoor' },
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
  {"slug": "set-meja-makan-6-kursi", "name": "Set Meja Makan Jati 6 Kursi", "category": "makan", "text": "Set meja makan kayu jati model modern minimalis dengan enam kursi lengkung berjok krem, untuk ruang makan keluarga.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["De1_T04kz7F"]},
  {"slug": "meja-makan-bundar", "name": "Meja Makan Bundar Kaki Salur", "category": "makan", "text": "Meja makan bundar dengan kaki tunggal bermotif salur dan kursi berjok, untuk ruang makan, villa, atau hotel.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DewX-axk_OE"]},
  {"slug": "set-meja-makan-kursi-jati", "name": "Meja Makan & Kursi Jati", "category": "makan", "text": "Meja makan jati, kursi bar, dan kursi makan berlengan dari pengrajin Jepara, finishing natural maupun cat putih.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CF2DuLCMeLy"]},
  {"slug": "chaise-lounge-jati", "name": "Chaise Lounge Jati Premium", "category": "tamu", "text": "Kursi santai chaise lounge dengan lekukan artistik, finishing kayu mengilap, dan bantalan empuk krem. Cocok untuk ruang tamu, ruang keluarga, kamar, atau area santai.", "specs": [{"label": "Material", "value": "Kayu jati & bantalan busa"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DezZhvekw_X", "Dezapg3zVWV"]},
  {"slug": "set-sofa-jati-rotan", "name": "Set Sofa Jati Rotan", "category": "tamu", "text": "Set kursi tamu kayu jati dengan sisi anyaman rotan dan jok biru, lengkap kursi tunggal dan meja tamu.", "specs": [{"label": "Material", "value": "Kayu jati, rotan & jok kain"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DfjJAojEfQb"]},
  {"slug": "sofa-jati-rotan-putih", "name": "Sofa Jati Sandaran Rotan", "category": "tamu", "text": "Sofa rangka jati dengan sandaran dan sisi anyaman rotan, jok putih tebal.", "specs": [{"label": "Material", "value": "Kayu jati, rotan & jok kain"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["De_zIS7kzAv"]},
  {"slug": "resban-ukir-jati", "name": "Resban Ukir Jati", "category": "tamu", "text": "Resban (bangku sofa) kayu jati dengan ukiran halus khas pengrajin Jepara, lengkap bantal.", "specs": [{"label": "Material", "value": "Kayu jati ukir"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DfCL551E60F", "DfCNxgTTJDV"]},
  {"slug": "sofa-daybed-jati", "name": "Sofa Daybed Jati", "category": "tamu", "text": "Sofa daybed kayu jati model klasik, tersedia finishing gelap maupun natural.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DettKNfE_LA"]},
  {"slug": "daybed-bulat-rotan", "name": "Daybed Bulat Rotan Sintetis", "category": "tamu", "text": "Daybed sofa bundar anyaman rotan sintetis dengan bantalan tebal, untuk villa, hotel, atau area santai.", "specs": [{"label": "Material", "value": "Rotan sintetis & bantalan"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["De6_DcNzfpA", "DfWz7ibgPqw"]},
  {"slug": "dipan-jati", "name": "Dipan Jati Minimalis", "category": "tidur", "text": "Tempat tidur kayu jati model minimalis, tersedia dengan laci bawah dan headboard rotan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DevtBb_kVC5"]},
  {"slug": "dipan-jati-rendah", "name": "Dipan Jati Model Rendah", "category": "tidur", "text": "Dipan jati model rendah (Japandi) dengan headboard papan lebar, cocok untuk kamar villa dan hotel.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DfTyneik6TB"]},
  {"slug": "lemari-lengkung-rotan", "name": "Lemari Pintu Lengkung Rotan", "category": "simpan", "text": "Lemari jati dengan pintu lengkung dan panel anyaman rotan, tersedia finishing natural dan gelap.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DeuDKE9k9l-", "DevMNmwzJ8q", "DE918TCzdYg"]},
  {"slug": "lemari-kolibri", "name": "Lemari Kolibri", "category": "simpan", "text": "Lemari pakaian kayu jati empat pintu bergaya klasik dengan laci di bagian bawah.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["Dgonb1ZEQpt"]},
  {"slug": "partisi-jati", "name": "Partisi Penyekat Ruangan Jati", "category": "simpan", "text": "Penyekat ruangan (partisi) full kayu jati dengan rak pajang, konstruksi kuat.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CeMBjUhJpbG", "CwL8v49S0ex", "CbraFnEAx5S", "CMZnv6jMBqp", "CGHfVwNsboy"]},
  {"slug": "partisi-rak-tv", "name": "Partisi & Rak TV Jati", "category": "simpan", "text": "Partisi yang sekaligus jadi rak TV dan lemari pajang, ukuran mengikuti ruangan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CSbfeKrJuT5", "DI312z_TBOk", "DI3zpgfTR5q", "DJB4t_wyLpi", "DakmIe3CvWf", "CAH1ClLJcDK"]},
  {"slug": "lemari-pajang-kaca", "name": "Lemari Pajang Kaca", "category": "simpan", "text": "Lemari pajang kayu jati dengan pintu kaca di atas dan pintu panel di bawah.", "specs": [{"label": "Material", "value": "Kayu jati & kaca"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DI6CI8kRVde"]},
  {"slug": "bufet-jati", "name": "Bufet Jati Panjang", "category": "simpan", "text": "Bufet panjang kayu jati dengan pintu bermotif, untuk ruang tamu atau ruang makan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CF6UzYRs1Kq"]},
  {"slug": "bufet-retro", "name": "Bufet Retro Jati", "category": "simpan", "text": "Bufet model retro minimalis dengan laci dan kaki miring.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CF86JCEMhm8"]},
  {"slug": "meja-kerja-jati", "name": "Meja Kerja & Belajar Jati", "category": "lainnya", "text": "Meja kerja atau belajar kayu jati model klasik simpel dengan laci samping.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DfFNx5mExfE"]},
  {"slug": "meja-tamu-bulat-rotan", "name": "Meja Tamu Bulat Jati Rotan", "category": "lainnya", "text": "Meja tamu bulat kayu jati dengan sisi anyaman rotan dan rak bawah, untuk ruang tamu modern.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["Dg0BrF5EeC6"]},
  {"slug": "bench-jati", "name": "Bench Bangku Panjang", "category": "lainnya", "text": "Bench kayu jati berjok dengan laci, model klasik modern.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Ukuran", "value": "120 × 45 × 50 cm (bisa custom)"}], "codes": ["DgzfKE3Eaku"]},
  {"slug": "kursi-berjemur-jati", "name": "Kursi Berjemur Jati", "category": "lainnya", "text": "Kursi berjemur (sun lounger) rangka jati dengan anyaman tali, untuk taman, kolam renang, villa, dan hotel.", "specs": [{"label": "Material", "value": "Kayu jati & anyaman tali"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DffSnBcE-cN"]},
  {"slug": "set-kursi-teras", "name": "Set Kursi Teras", "category": "lainnya", "text": "Set kursi teras dengan meja kecil untuk taman dan area outdoor.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DIlbSBSR9B3"]},
  {"slug": "kursi-teras-hitam", "name": "Kursi Teras & Cafe", "category": "kursi", "text": "Kursi teras berlengan dengan meja bundar kecil, finishing hitam, cocok untuk teras rumah maupun cafe.", "specs": [{"label": "Material", "value": "Kayu & jok"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["DezXr7jk7CG"]},
  {"slug": "kursi-santai-jati", "name": "Kursi Santai Jok Abu", "category": "kursi", "text": "Kursi santai rangka jati model modern dengan jok abu-abu.", "specs": [{"label": "Material", "value": "Kayu jati & jok kain"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CF3sPSls6o4"]},
  {"slug": "kursi-bar-jati", "name": "Kursi Bar Jati", "category": "kursi", "text": "Kursi bar kayu jati dengan sandaran, untuk meja bar, pantry, atau cafe.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CGFhs2BMiPl"]},
  {"slug": "kursi-geometris", "name": "Kursi Jati Model Geometris", "category": "kursi", "text": "Kursi kayu jati dengan rangka bersudut bergaya modern.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CGFiArhMCNO"]},
  {"slug": "cermin-matahari", "name": "Cermin Bingkai Matahari", "category": "lainnya", "text": "Cermin dinding dengan bingkai kayu berbentuk matahari.", "specs": [{"label": "Material", "value": "Kayu"}, {"label": "Ukuran & finishing", "value": "Bisa custom"}], "codes": ["CF9Xh2ys6Wf"]},
];

// Post yang belum masuk produk mana pun tetap ditampilkan, kecuali poster promo berharga
const skip = new Set(['CABJvgNp4Kn', 'CACf1DYJUF3', 'CADW5GNJWwN', 'CAFtExSJkzI', 'DgAKmabGgtW']);
// Foto poster berharga di dalam postingan yang tetap dipakai
const hideMedia = new Set(['/produk/DevtBb_kVC5/01.webp', ...[1, 2, 3, 4, 5].map((n) => `/produk/DewX-axk_OE/0${n}.webp`)]);
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c) && !skip.has(c));
if (rest.length) {
  list.push({ slug: 'koleksi-lainnya', name: 'Koleksi Lainnya', category: 'lainnya', text: 'Karya lain Banyujati Furniture.', specs: [{ label: 'Material', value: 'Kayu jati' }], codes: rest });
}

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.filter((m) => !hideMedia.has(m.src)).map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

// Penjelasan tiap sorotan Instagram. Kalimat umum yang menggambarkan isi foto/video, tanpa angka, nama,
// atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  { slug: 'real-pict', name: 'Foto asli', title: 'Foto asli produk di workshop', text: 'Foto dan video produk apa adanya sebelum dikirim, supaya Anda bisa melihat serat kayu dan hasil finishing yang sebenarnya.', points: ['Foto & video tanpa filter berlebihan', 'Diambil langsung di workshop Jepara'] },
  { slug: 'pengiriman', name: 'Pengiriman', title: 'Dikirim dari Jepara', text: 'Pesanan dimuat dan dikirim ke alamat Anda. Detail ekspedisi dan ongkos kirim dibahas saat pemesanan.', points: ['Ekspedisi dibahas lewat WhatsApp'] },
  { slug: 'sorotan', name: 'Workshop', title: 'Suasana pengerjaan', text: 'Cuplikan suasana pengerjaan furniture oleh pengrajin Banyujati di Jepara.', points: ['Dikerjakan pengrajin Jepara'] },
  { slug: 'set-meja-makan', name: 'Set meja makan', title: 'Inspirasi set meja makan', text: 'Berbagai model set meja makan jati: persegi panjang maupun bundar, dengan kursi berjok atau rotan.', points: ['Ukuran meja & jumlah kursi bisa custom'] },
  { slug: 'resban-dybed', name: 'Resban & daybed', title: 'Resban dan daybed jati', text: 'Resban ukir, sofa daybed, dan bangku santai dari kayu jati.', points: ['Model ukir maupun minimalis'] },
  { slug: 'partisi', name: 'Partisi', title: 'Partisi penyekat ruangan', text: 'Partisi jati yang sekaligus berfungsi sebagai rak pajang atau rak TV, ukurannya mengikuti ruangan.', points: ['Full kayu jati', 'Ukuran mengikuti ruangan'] },
  { slug: 'kursi-tamu', name: 'Kursi tamu', title: 'Kursi tamu jati', text: 'Pilihan set kursi tamu untuk ruang tamu dan ruang keluarga.', points: ['Jok & finishing bisa dipilih'] },
  { slug: 'banch-sofa', name: 'Bench sofa', title: 'Bench & sofa', text: 'Bench dan sofa kayu jati untuk ruang tamu, teras, atau ujung tempat tidur.', points: ['Ukuran bisa custom'] },
  { slug: 'coffetable', name: 'Coffee table', title: 'Meja tamu', text: 'Meja tamu (coffee table) jati, termasuk model bulat dengan anyaman rotan.', points: ['Model bulat & persegi'] },
  { slug: 'meja-tv', name: 'Meja TV', title: 'Meja TV jati', text: 'Meja TV kayu jati dengan laci dan rak, lebarnya bisa disesuaikan dinding.', points: ['Ukuran mengikuti ruangan'] },
  { slug: 'lemari', name: 'Lemari', title: 'Lemari jati', text: 'Lemari pakaian dan lemari pajang kayu jati.', points: ['Model klasik & rotan'] },
  { slug: 'nakas', name: 'Nakas', title: 'Nakas', text: 'Nakas (meja samping tempat tidur) kayu jati.', points: ['Bisa satu set dengan dipan'] },
  { slug: 'depan-set-nakas', name: 'Set kamar', title: 'Dipan & set nakas', text: 'Dipan jati lengkap dengan nakas untuk kamar tidur.', points: ['Satu set senada'] },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });

/** Galeri produksi: progres, packing, pengiriman */
export const workshop = ['real-pict', 'pengiriman', 'sorotan'].map((k) => stories.find((x) => x.slug === k)!).map(withItems).filter((s) => s.items.length);

/** Sorotan lainnya */
export const sorotan = stories
  .filter((st) => !['real-pict', 'pengiriman', 'sorotan'].includes(st.slug))
  .map(withItems)
  .filter((st) => st.items.length);

export const usaha = [
  { icon: 'home', title: 'Rumah & villa', text: 'Set meja makan, sofa, dipan, hingga lemari untuk hunian.' },
  { icon: 'cafe', title: 'Cafe & resto', text: 'Kursi, meja makan, dan bench dalam jumlah banyak.' },
  { icon: 'hotel', title: 'Villa & hotel', text: 'Dipan, daybed, kursi berjemur, dan furniture outdoor.' },
  { icon: 'desain', title: 'Desain sendiri', text: 'Kirim foto atau gambar referensi, kami buatkan.' },
] as const;

export const steps = [
  { title: 'Kirim referensi', text: 'Pilih model dari koleksi atau kirim foto/desain furniture yang Anda inginkan.' },
  { title: 'Konsultasi gratis', text: 'Diskusikan ukuran, warna finishing, dan jok lewat WhatsApp.' },
  { title: 'Produksi', text: 'Dikerjakan dari kayu jati oleh pengrajin di Jepara.' },
  { title: 'Packing', text: 'Produk dicek lalu dikemas dengan pelindung.' },
  { title: 'Kirim', text: 'Dikirim ke alamat Anda, detail ekspedisi dibahas di awal.' },
] as const;

export const faqs = [
  { q: 'Apakah bisa custom desain, ukuran, dan warna?', a: 'Bisa. Kami melayani segala bentuk furniture custom langsung dari pengrajin Jepara. Kirim foto atau referensi lewat WhatsApp.' },
  { q: 'Bahan apa yang dipakai?', a: 'Kayu jati dengan serat alami, dikombinasikan rotan, anyaman, atau jok kain sesuai model.' },
  { q: 'Melayani pesanan untuk villa, hotel, atau cafe?', a: 'Ya. Selain untuk rumah, kami melayani kebutuhan villa, hotel, cafe, dan resto.' },
  { q: 'Berapa harga dan lama pengerjaan?', a: 'Tergantung model, ukuran, dan jumlah. Kirim model yang Anda inginkan lewat WhatsApp untuk mendapatkan penawaran terbaru.' },
  { q: 'Bisa beli lewat marketplace?', a: 'Bisa. Sebagian produk tersedia di toko Shopee dan Tokopedia Banyujati Furniture (tautannya ada di bagian Kontak). Untuk custom, langsung hubungi WhatsApp.' },
  { q: 'Bisa kirim ke luar kota?', a: 'Bisa. Pengiriman dari Jepara ke berbagai kota; detail ekspedisi dan ongkos kirim dibahas lewat WhatsApp.' },
] as const;
