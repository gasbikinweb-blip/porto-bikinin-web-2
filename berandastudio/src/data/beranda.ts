// Konten website Beranda Studio. Sumber: caption, foto, video, dan sorotan Instagram @berandastudio (Jan – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Poster kutipan/grafis tidak dipakai sebagai karya.
// Lokasi diambil dari hashtag yang paling sering dipakai (#arsitektasikmalaya, #arsitekciamis, #arsitekbandung).
import { highlights, posts, type HighlightItem, type Media } from './media.generated';
import { siteConfig } from '@/lib/config';

export const site = {
  name: 'Beranda Studio',
  tagline: 'Arsitek · Interior · Build',
  motto: 'Design follows your character',
  city: 'Tasikmalaya, Jawa Barat',
  area: 'Tasikmalaya, Ciamis, Bandung, dan sekitarnya',
  instagram: siteConfig.instagram,
  igHandle: siteConfig.igHandle,
  maps: 'https://www.google.com/maps/search/?api=1&query=Tasikmalaya%2C%20Jawa%20Barat',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#proses', label: 'Proses' },
  { href: '#sorotan', label: 'Sorotan' },
  { href: '#alur', label: 'Alur kerja' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export type Category = 'rumah' | 'compact' | 'interior' | 'usaha';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'rumah', label: 'Rumah tinggal' },
  { id: 'compact', label: 'Rumah lahan terbatas' },
  { id: 'interior', label: 'Interior' },
  { id: 'usaha', label: 'Kost & usaha' },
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
  {
    slug: 'rumah-bd', name: 'Rumah BD', category: 'rumah',
    text: 'Keanggunan yang bersahaja: wall moulding klasik, pendar lampu hangat, dan bukaan kaca yang langsung menghadap kolam renang serta taman hijau. Dari luar tampil rapi dan berwibawa dengan jendela berkisi hitam.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Klasik modern, hangat' }, { label: 'Detail', value: 'Wall moulding, kisi jendela hitam, kolam renang' }],
    codes: ['Dg2cMKZku_P', 'Dg1jP87DD5F', 'Dg1HqSPMRNu', 'Dgy2mvMDYSs', 'DgzcJ-_CZyH', 'Dgz8f2wpbZm'],
  },
  {
    slug: 'rumah-a-p', name: 'Rumah A+P', category: 'rumah',
    text: 'Plafon tinggi dan bukaan kaca lebar mempertemukan cahaya alami dengan panel kayu dan aksen rust. Fasadnya bermain massa geometris dan beton ekspos untuk menjaga privasi lantai dasar.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Modern tropis, privat' }, { label: 'Material', value: 'Beton ekspos, panel kayu, aksen rust' }],
    codes: ['DgjpajLEmef', 'DgjMM1DjO71', 'DgkPcv9BiGx', 'Dgg_ZRRBkOK', 'Dgh6lSXkpHs', 'Dghetrhklk1'],
  },
  {
    slug: 'rumah-jingga', name: 'Rumah Jingga', category: 'rumah',
    text: 'Karakter yang kuat dan membumi: bata merah terakota berbentuk silinder, beton ekspos, dan atap pelana hitam, dibingkai pepohonan. Kamar tidurnya hangat dengan pencahayaan indirect dan akses ke taman.',
    specs: [{ label: 'Lingkup', value: 'Fasad & kamar tidur' }, { label: 'Karakter', value: 'Industrial hangat' }, { label: 'Material', value: 'Bata terakota, beton ekspos, atap pelana hitam' }],
    codes: ['DgSZihjEj4P', 'DgSikFJEme3', 'DgRVj93yaf4', 'DgO1LdzkhDe', 'DgPhFPwksFf', 'DgPoWSHyLOp'],
  },
  {
    slug: 'lovelo-kost', name: 'Lovelo Kost', category: 'usaha',
    text: 'Kost rasa rumah tinggal. Atap pelana asimetris berbalut putih bersih, aksen kayu, dan tanaman di depan. Kamarnya memaksimalkan lahan terbatas lewat furnitur custom kayu yang menyatukan area tidur dan kerja.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior kamar' }, { label: 'Karakter', value: 'Minimalis hangat' }, { label: 'Detail', value: 'Atap pelana asimetris, furnitur custom kayu' }],
    codes: ['Df8yb8RjJMY', 'Df9cj_YEmCk', 'Df9zMuVNCK6', 'Df65iibkoSp', 'Df6V-XLgNt7', 'Df7OFEhEnlF'],
  },
  {
    slug: 'rumah-biru', name: 'Rumah Biru', category: 'rumah',
    text: 'Ekspresif namun tetap membumi: dinding biru ikonis, tekstur semen ekspos, dan aksen terakota atau kayu. Di dalam, sentuhan eklektik dengan drop ceiling berlampu tersembunyi dan kitchen set berwarna pop.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Eklektik tropis' }, { label: 'Material', value: 'Semen ekspos, terakota, kayu' }],
    codes: ['Dfw0DuZEmec', 'DfwzjOtEuiz', 'DfwXIkKSj7m', 'Dfvjw09Ev1Q', 'Dfvl0cnkmbN', 'DfvmHkkSiiG'],
  },
  {
    slug: 'rumah-alineea', name: 'Rumah Alineea', category: 'rumah',
    text: 'Fasad yang privat di depan dengan taman di tengah rumah, terbagi dalam dua massa bangunan sehingga setiap ruang mendapat udara dan cahaya. Interiornya memadukan panel kayu, built-in storage, dan magnetic track light.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Modern minimalis' }, { label: 'Material', value: 'Semen ekspos, kayu vertikal, rangka carport hitam' }],
    codes: ['DfeHGfXGmb3', 'DfephctGrnI', 'Dfeqd2COBLx', 'DfcI29ikqnI', 'DfcMalJEhoP', 'DfcMomRyH96'],
  },
  {
    slug: 'rumah-kedua', name: 'Rumah Kedua', category: 'rumah',
    text: 'Privat di luar, oasis di dalam. Atap miring tinggi dan pagar bata terakota dengan jendela oval sebagai identitas, lalu kolam koi dan plafon kayu tinggi yang menghadirkan suasana tenang.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Tropis modern, healing' }, { label: 'Detail', value: 'Pitched ceiling kayu, jendela oval, kolam koi' }],
    codes: ['DfKHkasEnDE', 'DfKGJU6krjp', 'DfKBpyEyX_B', 'DfIyJsnknf3', 'DfGGYTEEu2g', 'DfD38oAEizw'],
  },
  {
    slug: 'rumah-sn', name: 'Rumah SN', category: 'rumah',
    text: 'Fasad tropis yang mengatur cahaya dan aliran udara: massa putih yang bersih, secondary skin hitam sebagai sun shading, vegetasi, dan elemen kayu. Dapur, ruang makan, dan ruang keluarga terhubung tanpa sekat.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Tropis kontemporer' }, { label: 'Detail', value: 'Secondary skin, pintu kaca besar' }],
    codes: ['De4IkU_kiTP', 'De4KCxoS8Y6', 'De1h3PyknXu', 'Dey6k2kErsv', 'DeweSsAEvAt', 'Det5DrtySUp'],
  },
  {
    slug: 'rumah-dandelion', name: 'Rumah Dandelion', category: 'compact',
    text: 'Bukti bahwa lahan luas tidak wajib untuk rumah yang nyaman. Atap hijau yang teduh, jendela bundar, dan konsep open space bernuansa sage green yang menghadap langsung ke taman.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Hijau, segar, homey' }, { label: 'Detail', value: 'Atap hijau, jendela bundar, open space' }],
    codes: ['DejnbAvkhAy', 'Dejn97kkrwr', 'DejmjQvycTX', 'DeiXr4xEhwh', 'Dei0DvSEuxa', 'Dei1XJdyefA'],
  },
  {
    slug: 'rumah-rr', name: 'Rumah RR', category: 'rumah',
    text: 'Pendekatan modern tropical facade untuk rumah dua lantai: aksen kayu, dinding batu alam, roster gelap, dan tanaman hijau. Ruang makannya memadukan fluted paneling dan pencahayaan yang tenang.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Modern tropis' }, { label: 'Material', value: 'Kayu, batu alam, roster' }],
    codes: ['DeTnCroksBr', 'DeTnp_BktBt', 'DeToBcRyu61', 'DeO-PSHEmGX', 'DeO7rqbSVlk', 'DeO_aP7Ep2O'],
  },
  {
    slug: 'rumah-atd', name: 'Rumah ATD', category: 'compact',
    text: 'Rumah compact di lebar muka yang terbatas, di antara dua hunian lama, namun tetap tampil standout. Di dalam ada tangga besi industrial, plafon tinggi, dan lampu gantung artistik.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Simple, sleek, compact' }, { label: 'Detail', value: 'Roster, tangga industrial, ceiling tinggi' }],
    codes: ['DeB5VQ8EhkR', 'DeB4q-eEiyS', 'DeB32QnSqfF', 'DeBXP3XEv8Z', 'Dd_iD5VkjIP', 'DeB25AsSBDI'],
  },
  {
    slug: 'rumah-ld', name: 'Rumah LD', category: 'rumah',
    text: 'Rumah tiga lantai dengan fasad kisi kayu (louver) yang sekaligus menjadi sun shading, dinding batu alam, dan lampu warm white yang dramatis saat sore. Di dalam, open space menyatukan dapur dan ruang makan.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Modern yet homey' }, { label: 'Material', value: 'Kisi kayu, batu alam' }],
    codes: ['Ddxf8bGEreY', 'DdxgidiEqPu', 'Ddxg0F3y7fF', 'Ddxc9FUErva', 'Ddxe2a-Eg4_', 'DdxeLujyxvt'],
  },
  {
    slug: 'rumah-terakota', name: 'Rumah Fasad Terakota', category: 'rumah',
    text: 'Fasad terakota menjadi identitas utama, sementara beton ekspos dan elemen putih menghadirkan keseimbangan antara kehangatan dan modernitas. Tampil menonjol tanpa berlebihan.',
    specs: [{ label: 'Lingkup', value: 'Fasad' }, { label: 'Karakter', value: 'Sederhana, hangat, berkarakter' }, { label: 'Material', value: 'Terakota, beton ekspos' }],
    codes: ['DZKYwNREkAe', 'DZKYe_dyZis', 'DZKZcdXku3k'],
  },
  {
    slug: 'kamar-kontras', name: 'Kamar Kayu & Lantai Dingin', category: 'interior',
    text: 'Keindahan yang lahir dari kontras: dinginnya lantai berpadu dengan hangatnya sentuhan kayu, sehingga kamar terasa lebih hidup.',
    specs: [{ label: 'Lingkup', value: 'Interior kamar tidur' }, { label: 'Karakter', value: 'Tenang, kontras' }, { label: 'Material', value: 'Kayu, lantai abu' }],
    codes: ['DZKXRuRkk6T', 'DZKVy3gkutO', 'DZKXghiykHs'],
  },
  {
    slug: 'rumah-ar', name: 'Rumah AR', category: 'rumah',
    text: 'Fasad kontemporer yang tegas: beton ekspos, aksen kayu, dan atap pelana. Dapur dan ruang makannya berpadu kayu dan putih, diterangi track light industrial dengan pemandangan taman tropis.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Kontemporer, timeless' }, { label: 'Material', value: 'Beton ekspos, kayu' }],
    codes: ['DY_lA-zEhuz', 'DY_lyGrEq6K', 'DY_l_xGyG-f', 'DY_heZ5ksWe', 'DY_g8CWyBos', 'DY_hs2lS3vY'],
  },
  {
    slug: 'rumah-p-plus', name: 'Rumah P+', category: 'rumah',
    text: 'Desain yang timeless, dari fasad clean dan elegan hingga perencanaan ruang yang matang. Living room-nya memadukan tekstur concrete wall, walnut wood, floating cabinet, dan ambient lighting.',
    specs: [{ label: 'Lingkup', value: 'Fasad & interior' }, { label: 'Karakter', value: 'Minimalis berkarakter' }, { label: 'Material', value: 'Concrete wall, walnut wood' }],
    codes: ['DYy_p6gksi3', 'DYy_CPuyotK', 'DYy_1gBSqJu', 'DYymBtyElxl', 'DYyk_YkEr2_', 'DYylrJ_EtQj'],
  },
];

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

/** Ambil foto tertentu dari sebuah post (mis. foto fasad untuk banner) */
export const postImage = (code: string, n = 1) => posts[code]?.media.filter((m) => m.type === 'image')[n - 1];

// Penjelasan sorotan & galeri proses. Kalimat umum yang menggambarkan isi foto/video, tanpa angka atau klaim
// yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[]; posts?: string[] };

const fromPosts = (codes: string[]): HighlightItem[] =>
  codes.flatMap((c) => posts[c]?.media.map((m) => ({ type: m.type, src: m.src, poster: m.thumb, audio: m.audio })) ?? []);

const proses: Story[] = [
  {
    slug: 'konsultasi',
    name: 'Konsultasi & desain',
    title: 'Dimulai dari cerita Anda',
    text: 'Kami duduk bersama klien untuk memahami karakter dan kebutuhan mereka, lalu menerjemahkannya ke tata letak, material, pencahayaan, dan model 3D.',
    points: ['Diskusi kebutuhan ruang & gaya hidup', 'Konsep desain 3D & visualisasi', 'Bisa untuk rumah sekaligus tempat usaha'],
    posts: ['DdcnJ6vSed2', 'DddRViRSyCM', 'Ddq9TwdSVmL'],
  },
  {
    slug: 'survey',
    name: 'Site survey',
    title: 'Turun langsung ke lokasi',
    text: 'Sebelum desain dan pembangunan, tim kami mengecek lahan: kontur tanah, akses, dan kondisi sekitar, termasuk untuk proyek klinik.',
    points: ['Analisis kontur & ukuran lahan', 'Memastikan akses & arah cahaya', 'Titik awal perencanaan yang presisi'],
    posts: ['DdfLG_CyfCo', 'DdoZJA-SV77'],
  },
  {
    slug: 'wip',
    name: 'Pembangunan',
    title: 'Dari gambar menjadi bangunan',
    text: 'Desain yang matang, perhitungan struktur, dan RAB yang transparan dikawal sampai rumah benar-benar berdiri. Ini dokumentasi pekerjaan yang sedang berjalan.',
    points: ['Perhitungan struktur & RAB', 'Pengawasan di lapangan', 'Progres dibagikan ke klien'],
    posts: ['Dduz9dNSWd9', 'DgKV1wZyC0D'],
  },
];

const stories: Story[] = [
  { slug: 'fasad', name: 'Fasad', title: 'Deretan fasad rumah', text: 'Kumpulan visual fasad dari berbagai proyek, dari rumah tropis, klasik, hingga kontemporer.', points: ['Rumah satu & dua lantai', 'Ditampilkan siang dan sore hari'] },
  { slug: 'arsitektur', name: 'Arsitektur', title: 'Proses merancang bangunan', text: 'Cuplikan pekerjaan arsitektur: gambar kerja, model 3D, dan hasil visualisasi bangunan.', points: ['Gambar kerja & denah', 'Model & visualisasi 3D'] },
  { slug: 'interior', name: 'Desain interior', title: 'Ruang dalam yang fungsional', text: 'Desain dapur, kamar, dan ruang keluarga, termasuk furnitur built-in yang dirancang khusus.', points: ['Dapur & pantry', 'Kamar tidur & built-in storage'] },
  { slug: 'animasi', name: 'Animasi', title: 'Rumah yang bisa “dikunjungi” sebelum dibangun', text: 'Animasi desain membantu klien membayangkan suasana rumah: dari sketsa, model, sampai tampilan akhir.', points: ['Dari sketsa ke tampilan akhir', 'Memudahkan keputusan sebelum membangun'] },
  { slug: 'visual', name: 'Visualisasi', title: 'Suasana hidup di dalam rumah', text: 'Visualisasi ruang lengkap dengan aktivitas penghuninya, supaya terasa bagaimana ruang itu nanti dipakai sehari-hari.', points: ['Ruang keluarga, dapur, kamar', 'Pencahayaan siang & malam'] },
  { slug: 'desain', name: 'Desain', title: 'Dari kertas ke model', text: 'Tahap desain di meja kerja: sketsa denah, maket digital, dan pilihan gaya visual.', points: ['Sketsa & denah', 'Model digital'] },
  { slug: 'fyi', name: 'Info arsitektur', title: 'Belajar ruang bersama kami', text: 'Catatan singkat seputar arsitektur: inner courtyard, pantry, walk-in closet, zoning ruang, ramp, void, dan fungsi struktur.', points: ['Istilah & elemen ruang', 'Tips merancang rumah'] },
  { slug: 'aw-house', name: 'A+W House', title: 'A+W House', text: 'Cuplikan visual proyek A+W House.', points: ['Visual fasad'] },
  { slug: 'naw-house', name: 'NAW House', title: 'NAW House', text: 'Cuplikan visual proyek NAW House.', points: ['Visual fasad'] },
];

const withItems = (st: Story) => ({ ...st, items: [...fromPosts(st.posts ?? []), ...(highlights[st.slug]?.items ?? [])] });

/** Galeri proses kerja: konsultasi, survey, pembangunan */
export const workshop = proses.map(withItems).filter((s) => s.items.length);

/** Sorotan lainnya */
export const sorotan = stories.map(withItems).filter((st) => st.items.length);

/** Layanan (dari sorotan "Introduce": Architect, Interior Design, Build) */
export const usaha = [
  { icon: 'arsitek', title: 'Arsitek', text: 'Menggabungkan fungsi, estetika, dan teknologi konstruksi untuk ruang yang nyaman dan unik bagi penghuninya.' },
  { icon: 'interior', title: 'Desain interior', text: 'Ruang dalam yang fungsional dan estetis: tata letak, material, warna, dan pencahayaan sesuai kebutuhan Anda.' },
  { icon: 'build', title: 'Build', text: 'Bukan hanya pekerjaan fisik, tetapi juga manajemen, desain, dan pengawasan sampai bangunan berdiri.' },
  { icon: 'usaha', title: 'Rumah & tempat usaha', text: 'Rumah tinggal, kost, rumah sekaligus studio atau toko online, hingga fasilitas seperti klinik.' },
] as const;

/** Prinsip desain (dari caption 14 Nov 2026) */
export const prinsip = [
  { title: 'Ruang berbasis karakter', text: 'Desain personal yang menyesuaikan gaya hidup, kebiasaan, dan identitas setiap penghuni.' },
  { title: 'Kenyamanan termal & visual', text: 'Cahaya matahari dan aliran udara silang dioptimalkan agar rumah sejuk, sehat, dan hemat energi.' },
  { title: 'Hunian ideal & fungsional', text: 'Tata ruang efisien tanpa mengorbankan estetika, termasuk zonasi publik, privat, dan servis.' },
  { title: 'Investasi masa depan', text: 'Perencanaan matang dan material yang tepat guna untuk menjaga nilai dan ketahanan bangunan.' },
] as const;

export const steps = [
  { title: 'Ceritakan kebutuhan', text: 'Obrolan sederhana: pagi seperti apa yang ingin Anda rasakan, ruang apa yang paling sering dipakai, dan karakter yang Anda inginkan.' },
  { title: 'Site survey', text: 'Tim kami mengecek lahan, kontur, dan akses sebagai dasar perencanaan.' },
  { title: 'Konsep & desain 3D', text: 'Kebutuhan diterjemahkan menjadi zonasi, denah, dan visual 3D yang bisa Anda lihat sebelum membangun.' },
  { title: 'Struktur & RAB', text: 'Struktur dihitung dan anggaran disusun secara transparan agar tetap realistis.' },
  { title: 'Pembangunan', text: 'Rumah diwujudkan lewat proses pembangunan yang terukur dan diawasi sampai tuntas.' },
] as const;

export const faqs = [
  { q: 'Layanan apa saja yang tersedia?', a: 'Desain arsitektur, desain interior, dan pembangunan (build). Bisa mengambil salah satu atau dari awal hingga tuntas.' },
  { q: 'Melayani daerah mana saja?', a: `Kami banyak mengerjakan proyek di ${site.area}. Untuk lokasi lain, silakan tanyakan lebih dulu.` },
  { q: 'Apakah ada site survey?', a: 'Ada. Survey lokasi dilakukan sebelum desain dan pembangunan untuk mengecek kontur tanah, ukuran, dan akses lahan.' },
  { q: 'Apakah saya bisa melihat desainnya sebelum dibangun?', a: 'Bisa. Kami menyiapkan konsep desain 3D, visualisasi, hingga animasi agar Anda bisa membayangkan rumahnya sejak awal.' },
  { q: 'Berapa biaya dan lama prosesnya?', a: 'Tergantung luas, lingkup pekerjaan, dan kebutuhan Anda. Ceritakan rencana Anda lebih dulu, lalu kami bantu susun perkiraannya, termasuk RAB yang transparan.' },
  { q: 'Bisa untuk kost, toko, atau klinik?', a: 'Bisa. Selain rumah tinggal, kami merancang kost, rumah sekaligus tempat usaha atau studio foto, dan fasilitas seperti klinik.' },
] as const;
