// Konten website Wooden Furniture. Sumber: caption, foto, dan video Instagram @woodenfurni.id (Jul 2024 – Sep 2026).
// Tidak ada harga atau testimoni karangan. Bahan, finishing, dan ukuran hanya ditulis bila disebut di caption.
import { highlights, posts, type HighlightItem, type Media } from './media.generated';

export const site = {
  name: 'Wooden Furniture',
  city: 'Jepara, Jawa Tengah',
  instagram: 'https://www.instagram.com/woodenfurni.id/',
  igHandle: '@woodenfurni.id',
  threads: 'https://www.threads.net/@woodenfurni.id',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jepara%2C%20Jawa%20Tengah',
  mapsEmbed: 'https://www.google.com/maps?q=Jepara%2C%20Jawa%20Tengah&z=12&hl=id&output=embed',
} as const;

/** Tiga halaman website */
export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/koleksi/', label: 'Koleksi' },
  { href: '/pesan/', label: 'Cara pesan & kontak' },
] as const;

export type Category = 'makan' | 'kursi' | 'simpan' | 'tidur' | 'tamu' | 'meja';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'makan', label: 'Set meja makan' },
  { id: 'kursi', label: 'Kursi makan & bar' },
  { id: 'simpan', label: 'Kabinet & meja TV' },
  { id: 'tidur', label: 'Dipan & nakas' },
  { id: 'tamu', label: 'Sofa & kursi santai' },
  { id: 'meja', label: 'Meja tamu & meja kerja' },
];

type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Baris kecil di kartu: ukuran atau ciri utama */
  place: string;
  text: string;
  specs: Spec[];
  /** Ukurannya tertulis di Instagram */
  berukuran: boolean;
};

// slug | nama | baris kecil | uraian | bahan | finishing | ukuran | "<kode post>:<nomor foto,...>" (tanpa nomor = semua)
// Bagian yang tidak disebut di caption dikosongkan.
const daftar: Record<Category, string> = {
  makan: `
set-radja | Radja, set meja marmer 6 kursi | Meja 180 x 80 cm | Kaki mejanya berlekuk dan senada dengan lengan kursinya. Sandaran dan dudukan kursi berlapis jok terang. | Kayu jati solid, marmer cream stella | Salak tua | Meja 180 x 80 x 75 cm | DcGWFKqkweK
set-souni | Souni, set marmer jok biru | Meja 190 x 80 cm | Enam kursi berlengan lengkung dengan jok biru mengelilingi meja marmer berkaki bulat. | Kayu jati solid, marmer cream stella | Natural muda | Meja 190 x 80 x 75 cm | DcWGAAek3as
set-zoe | Zoe, set sintered stone | Meja 200 x 90 cm | Kaki salur hitam di bawah daun sintered stone, dengan kursi yang kaki sampingnya membentuk huruf A. | Kayu jati solid, sintered stone Quadra | | Meja 200 x 90 x 73 cm, bisa disesuaikan | DEZu4L7zt4i
set-madu | Madu, set meja bundar marmer | Diameter 110 cm | Meja bundar berkaki salur untuk empat orang, dengan kursi berlengan lengkung. | Kayu jati solid, marmer cream stella | Salak muda | Meja diameter 110 cm | Dc8ioDCE1B6 Ddv_ZKUTztt
set-kaesa | Kaesa, set meja kayu 6 kursi | Meja 220 x 100 cm | Meja besar serba kayu dengan kaki papan lebar dan enam kursi jok. | Kayu jati solid | Salak | Meja 220 x 100 x 75 cm | DcWExplFGaP DdlmlWJzkTv
set-sky | Sky, set meja oval 250 | Meja 250 x 100 cm | Meja oval panjang warna terang di atas kaki salur, dengan kursi jok abu. | Kayu jati solid | Bleaching | Meja 250 x 100 x 75 cm | DE7KGxKTTum
set-swandina | Swandina, set bundar kaki kerucut | Diameter 140 cm | Daun marmer putih di atas satu kaki kerucut hitam. | Kayu jati solid, marmer white carrara, kain rivoli | Black | Meja diameter 140 cm | DEtoixgTv_q
set-venny | Venny, set bundar meja putar | Diameter 160 cm | Meja bundar besar dengan meja putar 70 cm di tengah, enak untuk makan bersama. | Kayu jati solid, kain rivoli | Salak tua | Meja diameter 160 cm, meja putar 70 cm | DFSZof_zAcJ
set-tere | Tere, set marmer kursi jok penuh | Meja 200 x 100 cm | Enam kursi berlapis kain penuh mengelilingi meja marmer berkaki salur. | Kayu jati solid, marmer carrara, rivoli linen dan kulit sintetis | Salak tua | Meja 200 x 100 x 75 cm | C_AHDqPS77H
set-kai | Kai, set marmer lis emas | Meja 200 x 100 cm | Kaki salur hitam dengan lis emas di bagian bawah, dipasangkan dengan kursi berlengan. | Kayu jati solid, marmer white carrara | Salak tua | Meja 200 x 100 x 75 cm | DBBipIqzSWY
meja-kesya | Kesya, meja marmer kaki salur | Meja 200 x 100 cm | Meja marmer tanpa kursi. Kakinya dua papan salur yang ramping. | Kayu jati solid, marmer carrara | Salak tua | 200 x 100 x 75 cm | C_LMkvqybnD
set-teo | Teo, set bundar kursi rotan | Diameter 100 cm | Meja marmer bundar kecil dengan kursi bersandaran rotan persegi. | Kayu jati solid, marmer cream | Salak tua | Meja diameter 100, tinggi 75 cm | DaCbJa1kzCI
set-danea-bundar | Danea, set bundar 4 kursi | Diameter 100 cm | Kursi bersandaran bantalan melengkung dengan meja marmer bundar. | Kayu jati solid, marmer cream stella | Salak tua | Meja diameter 100 cm | Dba0CHbEzfY
set-danea-180 | Danea, set persegi 4 kursi | Meja 180 x 90 cm | Meja marmer bersudut halus di atas kaki salur gelap dengan empat kursi lengan. | Kayu jati solid, marmer cream stella | Salak tua | Meja 180 x 90 cm | Dbf0DX1E-JZ
set-sely-bundar | Sely, set bundar 4 kursi | Diameter 100 cm | Meja marmer bundar berkaki kerucut dengan kursi yang lengannya menyambung ke sandaran. | Kayu jati solid, marmer cream stella | Salak tua | Meja diameter 100 cm | Db5v2qzk6_C
set-sely-kafe | Sely, set meja kafe 80 | Meja 80 x 80 cm | Meja kafe berdaun HPL dengan kaki besi. Dua meja bisa disatukan untuk empat orang. | Kursi kayu jati solid, daun meja HPL, kaki besi powder coating | Salak tua | Meja 80 x 80 cm | DcBQLUck9nR
set-epeng | Epeng, set meja dan bangku | Meja 180 x 90 cm | Tiga kursi di satu sisi dan satu bangku panjang di sisi lain. | Kayu jati solid | Natural | Meja 180 x 90 x 75 cm | Da8Le_fk29t
set-marmer-240 | Set marmer 240 delapan kursi | Meja 240 x 100 cm | Untuk keluarga besar: delapan kursi bersandaran tinggi dengan kancing. | Kayu jati solid, marmer cream stella | Salak tua | Meja 240 x 100 x 75 cm | Db3YOHPkwTE
set-hitam-walnut | Set dua warna jok gelap | Meja 160 x 90 cm | Daun meja hitam di atas kaki salur walnut, dengan empat kursi jok gelap. | Kayu jati solid | Black dan walnut | Meja 160 x 90 x 75 cm | DbvMbzglFNd
set-marmer-salur-200 | Set marmer kaki salur 6 kursi | Meja 200 x 90 cm | Kursi berlengan pendek dengan jok krem di sekeliling meja marmer. | Kayu jati solid, marmer cream | Salak tua | Meja 200 x 90 x 75 cm | C-zcl0ZyJVI
set-hitam-220 | Set meja hitam daun 5 cm | Meja 220 x 100 cm | Daun mejanya setebal 5 cm, dengan kursi kaki A jok putih. | Kayu jati solid | Salak tua | Meja 220 x 100 cm, tebal 5 cm | DBAmiZSTOzO
set-kaki-bingkai | Set marmer kaki bingkai | Meja 200 x 90 cm | Kaki meja berbentuk bingkai yang sudut bawahnya membulat. | Kayu jati solid, marmer white carrara | Natural | Meja 200 x 90 x 75 cm | DBBjTfUzEfW
set-oak | Set marmer warna oak | Meja 200 x 90 cm | Set berwarna terang dengan kaki meja yang menyatu halus ke rangkanya. | Kayu jati solid, marmer cream | Natural oak | Meja 200 x 90 x 75 cm | DAnrBUJT2RM
set-walnut-200 | Set meja kayu walnut | Meja 200 x 90 cm | Meja serba kayu dengan kaki tebal dan enam kursi jok putih. | Kayu jati solid | Medium walnut | Meja 200 x 90 x 75 cm | DBqoMTczbdA
set-wishbone | Set bundar kursi anyaman | Diameter 100 cm | Kursi bersandaran Y dengan dudukan anyaman dan meja marmer bundar berkaki salur. | Kayu jati solid, marmer cream | Natural | Meja diameter 100, tinggi 75 cm | C9xEN55S5YA
set-bleaching-bangku | Set terang dua kursi satu bangku | Meja 160 x 90 cm | Meja, bangku, dan kursi berwarna terang dengan jok kulit sintetis. | Kayu jati solid Perhutani, kulit sintetis | Bleaching | Meja 160 x 90 x 75 cm | C94p8IjyWfN
set-marmer-5-kursi | Set marmer lima kursi | Meja 180 x 90 cm | Kursi bersandaran bantalan bulat dengan rangka hitam. | Kayu jati solid, marmer cream, kain rivoli | Black | Meja 180 x 90 x 75 cm | DGKhUJ-zxTe
set-rotan-140 | Set hitam kursi rotan oval | Meja 140 x 80 cm | Kursi hitam bersandaran rotan oval untuk ruang makan kecil. | Kayu jati solid, kain rivoli | Black | Meja 140 x 80 x 75 cm | DGSydipTC04
set-oval-custom | Set oval kaki papan | Ukuran bebas | Meja lonjong berkaki papan lebar dengan enam kursi jok bulat. | Kayu jati solid, kain rivoli | Sesuai permintaan | Sesuai permintaan | DG8ANmrTiuQ
set-lonjong-200 | Set lonjong kaki salur | Meja 200 x 90 cm | Dua kaki salur menopang meja lonjong gelap, dengan empat kursi lengan. | Kayu jati solid, kain rivoli | Salak tua | Meja 200 x 90 x 75 cm | DHBJikrTjDG
set-marmer-220 | Set marmer 220 kursi kaki A | Meja 220 x 100 cm | Meja marmer panjang dengan enam kursi kaki A berjok krem. | Kayu jati solid, marmer cream, kulit sintetis | Salak muda | Meja 220 x 100 x 75 cm | DJiif3mTirP
set-hitam-lis | Set hitam kursi berlis | Meja 220 x 110 cm | Kursi jok abu dengan lis kayu hitam yang melengkung di sampingnya. | Kayu jati solid, kain daphnie | Black | Meja 220 x 110 x 75 cm | DJtgSY0zuNQ
set-whitewash | Set marmer whitewash | Meja 200 x 90 cm | Warna kayu pucat bertekstur dengan kursi lengan tebal. | Kayu jati solid, marmer carrara, kain canvas | Whitewash rustic | Meja 200 x 90 x 75 cm | DJ9CPoOTfVY
set-hitam-bangku | Set hitam dua kursi satu bangku | Meja 180 x 90 cm | Meja berkaki salur ganda dengan bangku berjok abu di satu sisi. | Kayu jati solid, kain rivoli | Black | Meja 180 x 90 x 75 cm | DLJdX7WTRv7
set-terang-160 | Set terang empat kursi | Meja 160 x 80 cm | Meja bersudut bulat dengan kursi yang sandarannya memeluk punggung. | Kayu jati solid, kain canvas | Sesuai permintaan | Meja 160 x 80 x 75 cm | DLNDyGYz-wU
set-kayu-180 | Set kayu enam kursi lengan | Meja 180 x 90 cm | Kaki meja bulat di tiap sudut dengan enam kursi berlengan. | Kayu jati solid, kain canvas | Sesuai permintaan | Meja 180 x 90 x 75 cm | DMU7lCkRT0b
set-130 | Set ringkas 130 empat kursi | Meja 130 x 80 cm | Meja pendek berkaki papan yang tetap lega untuk empat orang. | Kayu jati solid, kain rivoli | Salak tua | Meja 130 x 80 x 75 cm | DNiQVT_z2XV
set-kursi-kayu | Set marmer kursi serba kayu | Meja 200 x 90 cm | Enam kursi tanpa jok, dudukannya kayu yang dilekuk. | Kayu jati solid, marmer cream | Walnut | Meja 200 x 90 x 75 cm | DOvexzsk0Dc
set-bundar-cokelat | Set bundar jok cokelat | Meja bundar, 4 kursi | Meja bundar kecil warna jati dengan kursi lengan berjok cokelat. | | | | DO3oE0ZEyh3
set-salak-muda | Set marmer kursi lengan miring | Meja 180 x 100 cm | Kursi berlengan ramping yang kakinya miring ke luar. | Kayu jati solid, marmer cream, kain rivoli | Salak muda | Meja 180 x 100 x 75 cm | DRpalYNk8_b
set-kursi-kulit | Set marmer kursi kulit abu | Meja 200 x 90 cm | Enam kursi berlapis kulit abu dengan meja marmer berkaki salur hitam. | Kayu jati solid, marmer carrara, kulit | Black | Meja 200 x 90 x 75 cm | DTnuRT3Ewdv
set-open-pore | Set hitam serat terbuka | Meja 150 x 80 cm | Finishing hitam yang serat kayunya masih terasa. | Kayu jati solid | Black open pore | Meja 150 x 80 x 75 cm | DTxkgvQk96z
set-jari-jari | Set kursi jari-jari | Meja persegi, 6 kursi | Kursi klasik bersandaran jari-jari tegak dengan meja gelap berkaki bulat. | | | | DVE4BOCExqw
set-kayu-140 | Set kayu 140 empat kursi | Meja 140 x 80 cm | Meja sederhana dengan empat kursi lengan serba kayu. | Kayu jati solid | Salak | Meja 140 x 80 x 75 cm | Daz1Sr8EyQN
`,
  kursi: `
kursi-jok-lengan | Kursi makan jok dua warna | Jok bisa dipilih | Kursi berlengan yang bagian dalam dan luarnya memakai warna jok berbeda. | Kayu jati solid | Salak | | DaOwYGRE66o
kursi-garis-putih | Kursi makan sandaran bergaris | Ukuran bebas | Sandaran tinggi dengan jahitan garis tegak dan kaki hitam. | Kayu jati solid, kain rivoli | Black doff | Sesuai permintaan | DNVbMazzMEY
kursi-peluk | Kursi jok melengkung | Rangka hitam | Sandaran lebarnya melingkari badan, jok terang di atas rangka hitam. | | | | DdbZccWEwPy
kursi-bar-abu | Kursi bar jok abu | Tinggi 80 cm | Kursi bar berlapis jok abu dengan pijakan kaki melingkar. | Kayu jati solid Perhutani | Natural | 45 x 45 x 80 cm | DCPAeaCz9hD
kursi-bar-hitam | Kursi bar sandaran bantalan | Rangka hitam | Kursi bar bulat dengan sandaran bantalan yang melengkung. | | | | DOm1B7Ok1AF
kursi-bar-jok-putih | Kursi bar jok putih | Sandaran rendah | Kursi bar berangka gelap dengan dudukan dan sandaran jok putih. | | | | DdGzjUnE8iX
`,
  simpan: `
rak-sepatu-ra | Ra, kabinet sepatu rotan | 120 x 40 x 90 cm | Dua laci di atas dan dua pintu rotan di bawah, dengan rak di dalamnya. | Kayu jati solid, rotan | Natural teak | 120 x 40 x 90 cm | C9969mPy70N
rak-sepatu-rani | Rani, kabinet sepatu lima rak | 100 x 45 x 120 cm | Dua pintu rotan yang menutup pelan, dengan rak bersusun untuk sepatu. | Kayu jati solid, rotan, engsel slow motion | Natural teak | 100 x 45 x 120 cm | DAD2O3bzmkA
kabinet-rotan-200 | Kabinet rotan panjang | 200 x 45 x 90 cm | Deretan pintu rotan dengan laci di atasnya, cukup untuk ruang makan. | Kayu jati solid Perhutani, rotan | Natural | 200 x 45 x 90 cm | DAyARYpz2e5
kabinet-geser | Kabinet salur pintu geser | 160 x 40 x 69 cm | Pintu salurnya digeser, jadi tidak butuh ruang di depan. | Kayu jati solid Perhutani | Salak muda | 160 x 40 x 69 cm | DBWcRT5z72y
laci-rotan-marmer | Lemari laci rotan top marmer | 120 x 40 x 85 cm | Enam laci bermuka rotan dalam bodi gelap dengan daun marmer. | Kayu jati solid, rotan, marmer cream | Salak tua | 120 x 40 x 85 cm | DCO_Q1hT2aG
meja-tv-walnut | Meja TV walnut | 200 x 45 x 50 cm | Dua pintu di sisi, satu laci dan rak terbuka di tengah. | Kayu jati solid Perhutani | Walnut tua | 200 x 45 x 50 cm | DDb8p-HzoXK
kabinet-bleaching | Kabinet terang tiga laci | 200 x 40 x 60 cm | Tiga laci di tengah diapit pintu berpanel tegak. | Kayu jati solid Perhutani | Bleaching | 200 x 40 x 60 cm | DE40-kXT8ZT
meja-tv-133 | Meja TV ringkas dua pintu | 133 x 50 x 66 cm | Rak terbuka di atas dua pintu, pas untuk ruang kecil. | Kayu jati solid Perhutani | Bleaching | 133 x 50 x 66 cm | DMAuV9iThwi
meja-tv-263 | Meja TV panjang dua laci | 263 x 45 x 50 cm | Dua laci lebar tanpa pegangan di atas kaki miring. | Kayu jati solid Perhutani | Bleaching | 263 x 45 x 50 cm | DMAuesuzDFU
meja-tv-salur | Meja TV salur sisi bulat | 220 x 40 x 45 cm | Kedua ujungnya membulat dan berlapis salur, dengan laci di tengah. | Kayu jati solid | Salak tua | 220 x 40 x 45 cm | Dbhx884kwwq
meja-tv-empat-laci | Meja TV empat laci | 4 laci | Meja rendah panjang yang seluruh mukanya laci. | | | | DdGzfRyE-F5
`,
  tidur: `
dipan-liya | Liya, dipan rotan dan nakas | Lebar 120 sampai 180 cm | Kepala dipan rotan dalam bingkai jati, serasi dengan nakasnya. | Kayu jati solid, rotan | Natural doff | 120, 140, 160, atau 180 x 200 cm | DWDlTi5E0ks
dipan-niam | Niam, dipan kepala rotan | Lebar 120 sampai 180 cm | Satu bidang rotan lebar dalam bingkai bersudut bulat. | Kayu jati solid, rotan | Walnut medium doff | 120, 140, 160, atau 180 x 200 cm | DUmdLW7kzWK
dipan-nury | Nury, dipan rotan dua panel | Lebar 120 sampai 180 cm | Kepala dipan terbagi dua panel rotan yang sudutnya membulat. | Kayu jati solid, rotan | Sesuai permintaan | 120, 140, 160, atau 180 x 200 cm | DWqcDRvk2ba
dipan-berlin | Berlin, dipan lapis kain | Lebar 140 sampai 200 cm | Kepala dan sisi dipan berlapis busa dan kain dengan sudut membulat. | Kayu jati solid, busa Royal Foam, kain rivoli | Black doff | 140, 160, 180, atau 200 x 200 cm | DcTR4CWzMMc Dcydfv4k7nN
dipan-droy | Droy, dipan hidrolik | 180 x 200 cm | Alas kasurnya diangkat dengan hidrolik, ruang simpan ada di bawahnya. | Kayu jati solid, busa Royal Foam, kain rivoli | Salak tua | 180 x 200 cm | DGtKXFTTiUw
dipan-noy | Noy, dipan jok linen | 160 x 200 cm | Kepala dipan dari dua bantalan besar berlapis linen. | Kayu jati solid, busa Royal Foam, rivoli linen | Bleaching | 160 x 200 cm | DCtmOMTTN1w
dipan-kanvas | Dipan jok kanvas putih | 160 x 200 cm | Seluruh sisinya empuk dan berlapis kanvas putih. | Kayu jati solid, kain canvas | Black doff | 160 x 200 cm | C-KoL_VSHy5
dipan-nakas-tempel | Dipan panel dengan nakas tempel | 160 x 200 cm | Panel kepala dipan melebar ke samping, dengan nakas dan stopkontak menempel di sana. | Kayu jati solid, kain rivoli | Black doff | 160 x 200 cm | C_VwkG2ShYG
dipan-rotan-160 | Dipan rotan bingkai lengkung | 160 x 200 cm | Rotan dan panel kayu disusun dalam satu bingkai kepala dipan. | Kayu jati solid Perhutani, rotan | Salak | 160 x 200 cm | DBWchqrT8nB
dipan-laci-jok | Dipan jok dengan laci | 160 x 200 cm | Laci di kaki dan samping dipan, semuanya berlapis kain. | Kayu jati solid, busa Royal Foam, kain rivoli | Black | 160 x 200 cm | DMjp9Gnxzj-
dipan-empat-laci | Dipan kayu empat laci | 160 x 200 cm | Dipan rendah serba kayu dengan empat laci besar. | Kayu jati solid Perhutani | Walnut | 160 x 200 cm | DMppoZAzYZv
dipan-hitam-laci | Dipan hitam kepala jok | 160 x 200 cm | Rangka hitam bersudut bulat, kepala dipan berjok, dan empat laci di bawah. | Kayu jati solid, busa Royal Foam, kain rivoli | Black | 160 x 200 cm | DSFNFm5kwQg
dipan-rotan-120 | Dipan rotan tunggal | 120 x 200 cm | Dipan satu orang dengan rotan di kepala dan kaki. | Kayu jati solid, rotan | Natural | 120 x 200 cm, bisa disesuaikan | DaCdp5nk3vp
dipan-rotan-gelap | Dipan rotan rangka gelap | 120 x 200 cm | Rangka cokelat tua dengan bidang rotan terang. | Kayu jati solid, rotan | Dark brown | 120 x 200 cm, bisa disesuaikan | Daz2mIwk4RZ
set-kamar-klasik | Set kamar klasik | Dipan, nakas, meja rias | Dipan berkepala lengkung dengan jok, lengkap dengan nakas dan meja rias bercermin. | Kayu jati solid | Salak tua | Dipan 160 x 200 cm | DaOvgIzExmS
nakas-bleaching | Nakas satu laci | 45 x 35 x 60 cm | Rak terbuka di atas satu laci, berdiri di kaki miring. | Kayu jati solid Perhutani | Bleaching natural | 45 x 35 x 60 cm | DJmS7lgz0cu
`,
  tamu: `
sofa-lengkok | Lengkok, sofa lengkung | 250 x 80 cm | Sofa tanpa sudut yang satu ujungnya melebar jadi tempat selonjor. | Rangka jati solid, kain rivoli | | 250 x 80 cm | DRZaRN6Ex2L
sofa-mia | Mia, sofa L dengan ruang simpan | 310 x 160 cm | Dudukan panjangnya bisa diangkat, di bawahnya ada tempat menyimpan. | Kayu jati solid Perhutani, kain Berluti | | 310 x 95 cm, sisi L 160 cm | DDwiGOsT1dR
sofa-norai | Norai, sofa bludru dan ottoman | 3 dudukan 270 cm | Satu set sofa tiga dudukan, kursi satu dudukan, dan ottoman. | Kayu jati solid Perhutani, bludru | | Sofa 270 x 80 x 90, kursi 80 x 90, ottoman 80 x 80 cm | DBqo37Hz06f
sofa-tie | Tie, daybed rotan | 185 x 80 cm | Bangku rebah dengan sandaran rotan di satu sisi dan bantal guling. | Rangka jati solid, rotan alami, kain daphnie | | 185 x 80 x 50 cm | DDwkQa1TKJ5
sofa-iswara | Iswara, sofa L putih | 250 x 160 cm | Sofa sudut berkaki kayu dengan sandaran berjahit kancing. | Rangka jati solid, kain rivoli | | 250 x 160 cm | DH0AW87TE_O
sofa-nuo | Nuo, sofa santai biru | 180 x 80 cm | Sofa pendek yang satu sisinya terbuka untuk selonjor. | Rangka jati solid, kain rivoli | | 180 x 80 cm | DF4hLz7zVWo
sofa-save | Save, sofa rangka kayu | 220 x 90 cm | Rangka kayunya terlihat di samping dan bawah bantalan. | Rangka jati solid, kain rivoli | | 220 x 90 cm | DDb_U8cT6dG
sofa-l-krem | Sofa L krem berkotak | 220 x 130 cm | Sandaran berpola kotak yang empuk untuk ruang keluarga. | Rangka jati solid, kain rivoli | | 220 x 130 cm | DRhJeFfE1pY
sofa-cokelat | Sofa tiga dudukan cokelat | 3 dudukan | Sofa cokelat bersisi tegak dengan tiga bantal sandaran. | | | | DOsU0oOk5E8
sofa-sudut-besar | Sofa sudut melingkar | Rangka kayu terang | Sofa panjang mengikuti sudut ruangan, sisi luarnya kayu terbuka. | | | | DTT91bqE32o
armchair-krem | Armchair lengan lebar | 70 x 60 x 75 cm | Kursi santai rendah dengan lengan bantalan yang lebar. | Kayu jati solid | Dark walnut | 70 x 60 x 75 cm | DaCePlQk9Pc
armchair-rotan | Armchair sisi rotan | Ukuran bebas | Rangka jati melengkung, punggung rotan, dan bantalan putih. | Kayu jati solid, rotan | Natural | Sesuai permintaan | DaOvGxaEz5X
set-santai | Set tiga kursi santai | Meja 120 x 60 cm | Tiga kursi rendah dengan dudukan anyaman dan satu meja. | Kayu jati solid | Salak | Meja 120 x 60 x 40 cm | Daz1XJLE1ka
`,
  meja: `
meja-tamu-laci | Meja tamu bundar laci melingkar | Diameter 90 cm | Lacinya melengkung mengikuti badan meja dan ditarik ke samping. | Kayu jati solid | Salak medium | Diameter 90, tinggi 50 cm | Dbe0E7nEy-c
meja-tamu-awan | Meja tamu dua tingkat | 100 x 75 dan 70 x 70 cm | Dua meja berbentuk bebas yang saling menumpuk, kakinya salur. | Kayu jati solid Perhutani | Black open pore | 100 x 75 x 40 dan 70 x 70 x 30 cm | C_8BbFpzxlZ
meja-tamu-tahu | Tahu, meja tamu kotak | 120 x 80 x 40 cm | Bentuk balok hitam polos yang tampak melayang di atas alasnya. | Kayu jati solid Perhutani | Black doff | 120 x 80 x 40 cm | C94pVUSSCZ7
meja-tamu-besi | Meja tamu bundar kaki besi | Diameter 122 dan 88 cm | Sepasang meja bundar berkaki besi, yang kecil masuk ke bawah yang besar. | Kayu jati solid Perhutani, besi | Bleaching | Diameter 122, tinggi 35 dan diameter 88, tinggi 25 cm | DOm0-akk4BS
meja-tamu-salur | Meja tamu bundar salur | Diameter 80 cm | Silinder salur dari atas sampai bawah. | Kayu jati solid Perhutani | Walnut tua | Diameter 80, tinggi 45 cm | DNVax71zSR8
meja-tamu-rak | Meja tamu laci dan rak | 120 x 40 x 45 cm | Rak terbuka di kiri dan laci di kanan, sudutnya membulat. | Kayu jati solid Perhutani | Natural doff | 120 x 40 x 45 cm | DNVa5j0zf3e
meja-samping | Meja samping kaki kerucut | Sepasang | Dua meja bundar kecil untuk samping sofa atau kursi santai. | | | | DUA28z0k-A3
meja-tamu-klasik | Meja tamu dua susun | Tiang bubut | Meja gelap dengan rak di bawah dan ujung tiang berbentuk bulat. | | | | DcybSgQk3KB
meja-kerja | Meja kerja dengan laci | 120 x 40 x 80 cm | Rak kecil dan laci di atas daun meja, ditambah dua laci di bawahnya. | Kayu jati solid | Salak tua | 120 x 40 x 80 cm | DJ5yOVkzn55
meja-konsol | Meja rias salur | 120 x 52 x 75 cm | Meja hitam bersalur dengan satu laci, dipadukan dengan cermin bundar. | Kayu jati solid | | 120 x 52 x 75 cm | DQS1qS6E4Z6:2
`,
};

export type ProductFull = Product & { media: Media[]; link: string; date: string };

const urutan = Object.entries(daftar) as [Category, string][];
const semua = urutan.map(([category, teks]) =>
  teks
    .trim()
    .split('\n')
    .map((baris): ProductFull => {
      const k = baris.split('|').map((x) => x.trim());
      const [slug, name, place, text, bahan, finishing, ukuran, sumber] = k as [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ];
      if (k.length !== 8) throw new Error(`Baris produk tidak lengkap: ${slug}`);
      const kiriman = sumber.split(/\s+/).map((x) => {
        const [kode, nomor] = x.split(':');
        const post = posts[kode!];
        if (!post) throw new Error(`Post ${kode} untuk ${slug} tidak ada`);
        const media = nomor
          ? nomor.split(',').map((n) => {
              const m = post.media[Number(n) - 1];
              if (!m) throw new Error(`Foto ${kode}:${n} tidak ada`);
              return m;
            })
          : post.media;
        return { ...post, media };
      });
      const media = kiriman.flatMap((p) => p.media);
      return {
        slug,
        name,
        category,
        place,
        text,
        berukuran: /\d/.test(ukuran),
        specs: [
          { label: 'Bahan', value: bahan },
          { label: 'Finishing', value: finishing },
          { label: 'Ukuran', value: ukuran },
        ].filter((s) => s.value),
        media: [
          ...media.filter((m) => m.type === 'image'),
          ...media.filter((m) => m.type === 'video'),
        ],
        link: kiriman[0]!.link,
        date: kiriman
          .map((p) => p.date)
          .sort()
          .at(-1)!,
      };
    }),
);

/** Tampil berselang-seling antar kategori, supaya layar pertama Koleksi tidak berisi satu jenis saja */
export const products: ProductFull[] = semua
  .flatMap((isi) => isi.map((p, i) => ({ p, posisi: (i + 0.5) / isi.length })))
  .sort((a, b) => a.posisi - b.posisi)
  .map((x) => x.p);

/** Foto ke-n dari sebuah produk */
export const foto = (slug: string, n = 1) => {
  const m = products.find((p) => p.slug === slug)?.media[n - 1];
  if (!m) throw new Error(`Foto ${slug} #${n} tidak ada`);
  return m;
};

const story = (
  slug: string,
  name: string,
  title: string,
  text: string,
  points: string[],
): {
  slug: string;
  name: string;
  title: string;
  text: string;
  points: string[];
  items: HighlightItem[];
} => ({
  slug,
  name,
  title,
  text,
  points,
  items: highlights[slug]?.items ?? [],
});

/** Galeri dari sorotan Instagram; berkasnya dipilih di scripts/aset/build.py. Bukti transfer, chat, dan testimoni tidak dipakai karena memuat data pelanggan. */
export const workshop = [
  story(
    'pengerjaan',
    'Pengerjaan',
    'Dari rangka mentah sampai diberi warna',
    'Rangka jati dirakit, dihaluskan, lalu disemprot finishing satu per satu.',
    ['Rangka kayu jati', 'Finishing dikerjakan satu per satu'],
  ),
  story(
    'proyek',
    'Kafe & lapangan padel',
    'Puluhan kursi untuk satu tempat',
    'Meja dan kursi seragam untuk area padel di Balikpapan dan kedai kopi di Pekanbaru.',
    ['Padel di Balikpapan dan Pekanbaru', 'Kedai kopi di Pekanbaru'],
  ),
  story(
    'kamar',
    'Vila & kost',
    'Satu konsep untuk semua kamar',
    'Dipan, nakas, lemari, dan meja untuk vila di Bali dan kost di Yogyakarta.',
    ['Casa Imma di Bali', 'Kost di Yogyakarta'],
  ),
  story(
    'gambar',
    'Gambar kerja',
    'Digambar dulu, baru dibuat',
    'Ukuran dan bentuknya digambar lebih dulu supaya pesanan tidak salah paham.',
    ['Tampak depan, samping, dan atas', 'Tampilan 3D sebelum dikerjakan'],
  ),
  story(
    'kirim',
    'Packing & kirim',
    'Dibungkus karton, lalu dimuat',
    'Barang dibungkus karton dan diikat. Untuk kiriman jauh dibuatkan juga rangka palet.',
    ['Karton dan tali pengikat', 'Palet kayu untuk kiriman ke Riau'],
  ),
].filter((w) => w.items.length);

export const usaha = [
  {
    href: '/koleksi/',
    slug: 'set-radja',
    title: 'Rumah',
    text: 'Set meja makan, dipan, sofa, sampai kabinet.',
  },
  {
    href: '/koleksi/#kategori-kursi',
    slug: 'set-sely-kafe',
    title: 'Kafe & tempat usaha',
    text: 'Kursi dan meja seragam dalam jumlah banyak.',
  },
  {
    href: '/koleksi/#kategori-tidur',
    slug: 'dipan-rotan-120',
    title: 'Vila & kost',
    text: 'Dipan, nakas, dan lemari satu konsep.',
  },
  {
    href: '/pesan/',
    slug: 'set-oval-custom',
    title: 'Desain sendiri',
    text: 'Kirim foto dan ukurannya.',
  },
] as const;

export const steps = [
  {
    title: 'Pilih atau susun',
    text: 'Ambil model dari koleksi, atau coba dulu ukurannya di ruangan 3D.',
  },
  { title: 'Konsultasi', text: 'Bahas ukuran, warna finishing, dan jok lewat WhatsApp.' },
  { title: 'Digambar', text: 'Untuk pesanan custom, bentuk dan ukurannya digambar dulu.' },
  { title: 'Dikerjakan', text: 'Rangka dirakit, diberi warna, lalu dipasangi jok atau rotan.' },
  { title: 'Dikirim', text: 'Barang dibungkus karton, lalu berangkat ke alamat Anda.' },
] as const;

export const faqs = [
  {
    q: 'Apa saja yang bisa diubah?',
    a: 'Model, ukuran, warna finishing, dan kain jok. Kirim foto referensi beserta ukurannya untuk dibuatkan.',
  },
  {
    q: 'Bisa beli kursinya saja?',
    a: 'Bisa. Kursi dijual satuan dan modelnya boleh dicampur dengan meja lain.',
  },
  {
    q: 'Bahan apa yang dipakai?',
    a: 'Kebanyakan kayu jati solid. Sesuai modelnya, dipadukan dengan marmer, sintered stone, rotan, besi, atau jok kain dan kulit.',
  },
  {
    q: 'Apakah hasilnya sama persis dengan ruangan 3D?',
    a: 'Tidak. Ruangan 3D hanya gambaran ukuran, tata letak, dan warna kayunya. Bentuk akhirnya mengikuti model yang Anda pilih, dan pesanan custom bisa dibuatkan gambar kerja.',
  },
  {
    q: 'Bisa pesan untuk kafe, vila, atau kost?',
    a: 'Bisa. Kami pernah mengerjakan furniture untuk area padel, kedai kopi, vila, dan kost.',
  },
  {
    q: 'Bisa kirim ke luar Jawa?',
    a: 'Bisa. Pesanan kami pernah sampai ke Bali, Balikpapan, dan Pekanbaru. Tanyakan ongkirnya dengan menyebut kota Anda.',
  },
  {
    q: 'Berapa harga dan lama pengerjaannya?',
    a: 'Tergantung model, ukuran, bahan, dan jumlahnya. Kirim model yang Anda mau lewat WhatsApp untuk mendapat penawaran.',
  },
] as const;
