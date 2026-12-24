// Konten website De Living Furniture. Sumber: caption, foto, dan video Instagram @de.livingfurniture (Sep 2025 – Des 2026).
// Tidak ada harga atau testimoni karangan. Bahan, finishing, dan ukuran hanya ditulis bila disebut di caption.
import { highlights, posts, type HighlightItem, type Media } from './media.generated';

export const site = {
  name: 'De Living Furniture',
  city: 'Jepara, Jawa Tengah',
  instagram: 'https://www.instagram.com/de.livingfurniture/',
  igHandle: '@de.livingfurniture',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jepara%2C%20Jawa%20Tengah',
  mapsEmbed: 'https://www.google.com/maps?q=Jepara%2C%20Jawa%20Tengah&z=12&hl=id&output=embed',
} as const;

/** Tiga halaman website */
export const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/koleksi/', label: 'Koleksi' },
  { href: '/pesan/', label: 'Cara pesan & kontak' },
] as const;

export type Category = 'makan' | 'kursi' | 'bar' | 'tamu' | 'tidur' | 'simpan' | 'lain';

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'makan', label: 'Set meja makan' },
  { id: 'kursi', label: 'Kursi makan & kafe' },
  { id: 'bar', label: 'Kursi bar' },
  { id: 'simpan', label: 'Bufet, lemari & meja TV' },
  { id: 'tidur', label: 'Dipan & nakas' },
  { id: 'tamu', label: 'Sofa & ruang tamu' },
  { id: 'lain', label: 'Meja kecil & pintu' },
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
set-selly-200 | Set meja 200 dan kursi Selly | Meja 200 x 90 cm | Meja panjang berkaki bingkai kayu dengan kursi Selly yang lengannya menyatu dengan sandaran. | Kayu jati solid, jok busa oscar | Walnut doff, bisa diganti | Meja 200 x 90 x 75 cm | DW7s89NCZ7E
set-makan-200 | Set meja 200 kaki papan | Meja 200 x 80 cm | Meja makan besar dengan kaki papan lebar dan kursi berlengan yang joknya melingkar. | Kayu jati, busa, kain oscar | Salak brown, bisa diganti | Meja 200 x 80 x 75 cm | DW7uqa6ibHj
set-makan-180-biru | Set meja 180 dan enam kursi jok biru | Meja 180 x 80 cm | Enam kursi berlengan dengan jok biru cerah mengelilingi meja jati berkaki ramping. | Kayu jati, kain oscar | Walnut glossy, bisa diganti | Meja 180 x 80 x 75 cm | DXRBLrIiany
set-makan-120-rotan | Set meja 120 kursi punggung rotan | Meja 120 x 80 cm | Meja ringkas untuk empat orang. Punggung kursinya anyaman rotan yang melengkung. | Kayu jati, jok busa, kain oscar | Salak brown | Meja 120 x 80 x 75 cm | DXi7nBsCcoj
set-marmer-120 | Set meja marmer 120 | Meja 120 x 80 cm | Daun meja marmer terang di atas rangka jati, dengan empat kursi bersandaran kayu. | Kayu jati solid, marmer | Walnut, bisa diganti | Meja 120 x 80 x 75 cm | DWu-mfSCYjW
set-marmer-160 | Set meja marmer 160 kursi Selly | Meja 160 x 80 cm | Enam kursi Selly jok abu mengelilingi meja marmer putih berkaki jati. | Kayu jati, marmer, busa oscar | Natural, bisa diganti | Meja 160 x 80 x 75 cm | DXdhS9gCU06
set-oval-marmer | Set meja oval marmer krem | Kaki salur gelap | Meja oval marmer krem di atas kaki salur gelap, dengan kursi busa yang punggungnya memeluk badan. | Kayu jati, marmer krem, foam | Sesuai permintaan | Sesuai permintaan | DgCC3knIyxi:1
set-marmer-kaki-lengkung | Set meja marmer kaki menyatu | Meja persegi, 4 kursi | Daun marmer krem di atas rangka gelap yang kakinya menyambung ke palang bawah. | Kayu jati, marmer krem, foam | Sesuai permintaan | Sesuai permintaan | DgCC3knIyxi:2
set-bangku-panjang | Set meja makan dan bangku panjang | Kursi dan bangku jok | Satu sisi memakai bangku panjang berjok, sisi lain memakai kursi. Hemat tempat kalau meja menempel dinding. | Kayu jati, jok busa | Sesuai permintaan | Sesuai permintaan | Df6yZOIo73o:1 DgCC3knIyxi:3
set-kursi-daun | Set meja jati kursi sandaran bulat | Meja persegi, 4 kursi | Kursi bersandaran kayu bulat dengan dudukan jok terang dan meja jati bersudut halus. | Kayu jati, jok busa | Sesuai permintaan | Sesuai permintaan | Df6yZOIo73o:2
set-oval-kursi-lengan | Set meja lonjong kursi lengan | Meja lonjong, 4 kursi | Meja lonjong warna jati terang dengan kursi berlengan yang kakinya membentuk huruf A. | Kayu jati, jok busa | Sesuai permintaan | Sesuai permintaan | Df6yZOIo73o:3
set-sudut-bulat | Set meja sudut bulat | Meja persegi, 4 kursi | Sudut mejanya dibulatkan, aman untuk rumah dengan anak kecil. Kursinya bersandaran lengkung terbuka. | Kayu jati, jok busa | Sesuai permintaan | Sesuai permintaan | Df6yZOIo73o:4
set-bundar-ropan | Set meja bundar kursi Ropan | Meja diameter 100 cm | Meja bundar untuk empat orang dengan kursi Ropan yang seluruhnya dari kayu. | Kayu jati | Walnut, bisa diganti | Meja diameter 100 cm | DW73EODCQsP
set-bulat-salur | Set meja bulat kaki salur | Meja bulat, 4 kursi | Meja bulat hitam dengan satu kaki silinder bersalur dan empat kursi jok terang. | | | | Dci6pGjJHvf
set-marmer-bundar-salur | Set meja bundar marmer | Kaki salur hitam | Daun marmer bundar di atas kaki salur hitam, dengan kursi berlengan jok abu. | | | | DWlyOPqiS8l
set-oval-salur | Set meja oval kaki salur | Meja oval, kursi jok | Meja oval warna gelap di atas kaki lebar bersalur, dengan kursi kayu berjok. | | | | DWlyQBgCRq4
set-oval-kaki-silang | Set meja oval kaki silang | Meja oval, 6 kursi | Meja oval berkaki silang gelap dengan kursi lengan melengkung untuk ruang makan keluarga. | | | | DWWVoWHie_1
set-bundar-besar | Set meja bundar delapan kursi | Meja bundar besar | Meja bundar berdaun terang yang cukup untuk delapan kursi hitam. | | | | DWWVh5biQ_V
set-rotan-bulat | Set meja kursi rotan bulat | Pilihan 4 atau 6 kursi | Punggung kursinya rotan berbingkai oval. Tersedia contoh warna gelap dan natural. | | | | DSPazHJCdj- DS9MaxLiZIG
set-kaki-besi-hitam | Set meja hitam enam kursi | Meja persegi, 6 kursi | Meja hitam dengan kaki rangka silang dan enam kursi berlengan jok terang. | | | | DTDCmhUiZE3
set-hitam-empat-kursi | Set meja hitam empat kursi | Meja persegi, 4 kursi | Meja hitam bersudut bulat yang kontras dengan kursi jok putih. | | | | DTDCg7bCbew
set-rotan-gelap | Set meja gelap kursi rotan lengan | Meja persegi, 6 kursi | Meja cokelat tua dengan kursi berlengan yang punggungnya anyaman rotan. | | | | DTDC7_XCQf9
set-trembesi | Set meja trembesi utuh | Papan utuh, kursi jati | Daun mejanya satu papan trembesi utuh yang tepinya mengikuti bentuk pohon. Kaki dan kursinya jati. | Trembesi utuh, kayu jati | | | DglAIqLTsxF
`,
  kursi: `
kursi-jari-jari | Kursi sandaran jari-jari | Jok kain | Kursi ringan dengan sandaran jari-jari tegak dan dudukan jok kain. | Kayu jati | | | DPJAF_QiQde:1
kursi-kaki-a | Kursi kaki A | Pilihan jok biru atau abu | Kaki depan dan belakangnya bertemu di lengan, membentuk huruf A. | Kayu jati | | | DPJAF_QiQde:2,7
kursi-jeanneret-rotan | Kursi Jeanneret rotan | Dudukan dan punggung rotan | Kaki berbentuk V dengan dudukan dan punggung rotan. Ada juga versi tanpa lengan. | | | | DSPZ2vHCXr6 DPJAF_QiQde:6
kursi-cafe-rotan | Kursi kafe punggung rotan | Dudukan kayu | Rangka jati tebal, dudukan kayu, dan punggung rotan. Dibuat untuk dipakai setiap hari di kafe. | Rotan, kayu jati | Natural melamin | Standar | DXLPYI7CS7u DPJAF_QiQde:8
kursi-rangka-hitam | Kursi rangka hitam jok krem | Tanpa lengan | Rangka hitam yang membingkai jok krem sampai ke punggung. | | | | DSO_mCeCfvk DSO_FRFifi5
kursi-hiroshima | Kursi Hiroshima | Dudukan kayu | Lengan dan sandarannya menyatu dalam satu lengkungan, dengan dudukan kayu solid. | Kayu jati solid | Salak brown, bisa diganti | | DXdhI1jiQ2J DXSmRX4E1FC:1
kursi-hiroshima-jok | Kursi Hiroshima jok krem | Dudukan dan punggung jok | Bentuk Hiroshima dengan jok krem di dudukan dan sandaran, supaya betah duduk lama. | | Warna bisa diganti | | DgM6POmG_T8
kursi-lengan-lengkung | Kursi lengan lengkung | Seluruhnya kayu | Lengannya melingkar dari depan ke belakang tanpa sudut, dudukannya kayu polos. | | | | DSPaJVIiRqo
kursi-kevin | Kursi Kevin | Hitam doff, jok hijau | Punggung rotan melengkung ala kursi kafe lama, rangka hitam doff, dan jok bulat. | Kayu jati, rotan alami, kain oscar | Hitam doff, bisa diganti | Standar | DXRA7rAieWl DXSmRX4E1FC:2
kursi-retro-rotan | Kursi retro punggung rotan | Jok bulat | Kursi klasik berkaki lengkung dengan punggung rotan. Contohnya warna natural dan cokelat tua. | | | | DTpKinliV5g DPJAF_QiQde:5
kursi-retro-hijau | Kursi retro jok hijau | Rotan dan kain kanvas | Punggung rotan berbingkai cokelat dengan jok hijau tua. | Kayu jati, rotan alami, kain kanvas | Salak doff, bisa diganti | Standar | DXOA9-vCdmd
kursi-serba-guna | Kursi serba guna rotan | Tanpa lengan | Kursi ramping bersandaran rotan, pernah dibuat dalam jumlah banyak dengan model seragam. | Kayu jati, rotan alami | Salak doff | | DXVV8QBE6An
kursi-makan-rotan | Kursi lengan rotan jok kanvas | Lengan melingkar | Lengan melingkar dengan isian rotan dan dudukan jok kanvas. | Kayu jati, rotan alami, foam kanvas | Natural, bisa diganti | Standar | DXtEBcvCT49
kursi-makan-oscar | Kursi lengan jok oscar | Jok putih | Kursi makan, kafe, atau resto dengan sandaran dan dudukan jok putih. | Kayu jati, kain oscar | Salak brown | Standar | DW7tBBYiXXF
kursi-bludru | Kursi kafe jok bludru | Jok abu | Rangka jati terang bersandaran tanduk dengan jok bludru. | Kayu jati, busa bludru | Natural, bisa diganti | | DXYVqfdCWvn
kursi-hitam-kancing | Kursi hitam jok berkancing | Sandaran tinggi | Sandaran tinggi berkancing dengan sisi melengkung, seluruhnya hitam. | Jok busa | Black doff | | DchvFlIJOaL
kursi-bantal-putih | Kursi lengan bantalan putih | Rangka gelap | Sandarannya bantalan putih melintang di antara dua lengan kayu gelap. | | | | DTpMbz-ie1y
kursi-lengan-merah | Kursi lengan jok cokelat | Rangka cokelat tua | Rangka cokelat tua dengan jok cokelat kemerahan, sandarannya kayu lengkung. | | | | DSOyY-RiXWM DXSmRX4E1FC:3
kursi-lengan-abu | Kursi lengan jok abu | Dudukan lebar | Dudukan abu yang lebar, lengan pendek, dan sandaran kayu di tengah. | | | | DTpJ25-iXvV
kursi-jok-krem | Kursi lengan jok krem | Dudukan dan punggung jok | Bantalan krem di dudukan dan punggung dengan rangka kayu gelap. | | | | DTpKTiTCSXo
kursi-lapis-penuh | Kursi lengan lapis penuh | Jok sampai ke lengan | Lengan, punggung, dan dudukannya dilapis kain penuh. | | | | DXRLJ8LCYQ9 DXSmRX4E1FC:5
kursi-jok-penuh | Kursi makan jok penuh | Tanpa lengan | Dudukan dan sandaran menyatu dalam lapisan kain terang di atas kaki hitam. | | | | DXRL3ZaiVWJ
kursi-garis-tinggi | Kursi makan sandaran tinggi | Jok bergaris | Sandaran tinggi berlapis kain bergaris untuk ruang makan yang lebih formal. | Kayu jati, kain oscar | | | DcgRQ44pai-
kursi-kaki-silang | Kursi kaki menyilang | Jok putih | Kaki sampingnya menyilang dan menyatu dengan lengan, dudukannya jok putih. | | | | DTpMTYTCXGw
kursi-lengan-rotan | Kursi lengan punggung rotan | Warna gelap | Rangka gelap dengan punggung rotan lebar. Ada versi jok kain dan versi dudukan kayu. | Kayu jati, rotan alami | Salak, bisa diganti | Standar | DTDCHXxCWmU DXSmRX4E1FC:4 DXqid0LiYGC
kursi-rotan-kaki-emas | Kursi rotan kaki emas | Ujung kaki warna emas | Rangka hitam, punggung rotan, dan ujung kaki berwarna emas. | | | | DTDCautCUVS
kursi-kafe-hitam | Kursi kafe rotan hitam | Lengan melingkar | Rangka hitam bulat dengan isian rotan dan dudukan busa terang. | Kayu jati solid, rotan asli, busa | | | Dci6EzMp5P1
kursi-stainless | Kursi stainless punggung rotan | Tanpa kaki belakang | Rangka pipa stainless yang melengkung tanpa kaki belakang, dengan punggung rotan. | Stainless | | | DcqjMw8JKQL
`,
  bar: `
kursi-bar-rotan | Kursi bar punggung rotan | Jok krem | Kursi bar tinggi dengan punggung rotan dan pijakan kaki. | Kayu jati | | | DPJAF_QiQde:9
kursi-bar-lengkung | Kursi bar sandaran lengkung | Jok putih | Sandaran kayunya melingkar rendah, dudukannya jok putih. | | | | DSOwL5TCfJ1
kursi-bar-punggung | Kursi bar sandaran kayu | Pilihan jok krem atau biru | Tiang belakangnya menekuk ke depan menyangga sandaran kayu. | | | | DTpKBv4iWBj DPJAF_QiQde:3
stool-jati | Stool jati dudukan lekuk | Tanpa sandaran | Dudukan kayunya dilekuk mengikuti badan, jadi tetap nyaman tanpa jok. | | | | DTpMnWkiZvv
`,
  simpan: `
meja-tv-rotan | Meja TV dua pintu rotan | 2 pintu, 2 laci, 1 rak | Pintu rotan di kiri dan kanan, dua laci di tengah, dan rak terbuka untuk perangkat TV. | Kayu jati, rotan alami | Natural | Bisa disesuaikan | DSPaZOjCdWr DWVJD8FiTDh:1 Dcf_5xrJrvg
meja-tv-satu-pintu | Meja TV satu pintu rotan | 1 pintu, 2 laci | Satu pintu rotan yang lebih tinggi di kiri, lalu rak panjang dan dua laci di kanan. | Kayu jati, rotan asli | | Bisa disesuaikan | DWVJD8FiTDh:2 DcgQB6NpVSw
meja-tv-rendah | Meja TV rendah sudut rotan | Rak terbuka | Meja rendah dengan rak terbuka dan ujung melengkung berlapis rotan. | | | | DTDBxl9CQ7s
bufet-enam-laci | Bufet enam laci | Kaki miring | Enam laci dalam bodi bersudut bulat. Contohnya finishing natural dan glossy. | | | | DSPBHj1Ca40 DSPBo7JCc3U DSzCj57CYvI
bufet-rotan-tiga-laci | Bufet rotan tiga laci | 2 pintu, 3 laci | Tiga laci di tengah diapit dua pintu rotan. | | | | DSzCQJaiSsr
bufet-rotan-oval | Bufet rotan oval empat laci | 2 pintu, 4 laci | Rotannya dibingkai oval di dua pintu, dengan empat laci di tengah. | | | | DS9MmIiiRza
laci-rotan-hitam | Lemari laci rotan hitam | 6 laci | Enam laci bermuka rotan dalam bodi hitam berkaki miring. | | | | DSOyC1giWR3
lemari-rak-sepatu | Lemari pintu rotan rak susun | 2 pintu, 2 laci | Dua laci di atas dan dua pintu rotan. Di dalamnya ada rak bersusun. | | | | DTDCwWkiarZ
kabinet-kisi | Kabinet pintu kisi | 3 pintu, 2 laci | Dua pintu kisi kayu, dua laci kecil, dan satu pintu polos dalam satu bodi. | | | | DSPAcJsCWOj DSO_9ZNCaJX
kabinet-salur | Kabinet dua pintu salur | 2 pintu | Dua pintu bersalur di bawah panel kayu polos, dengan rak di dalamnya. | | | | DS9MQeziUpQ
kabinet-oval | Kabinet oval salur dan rotan | 1 pintu | Sisi membulat bersalur dengan satu pintu rotan di tengah. | | | | DTpJiaEiXck
laci-salur | Buffet salur empat laci | 110 x 40 x 90 cm | Empat laci dengan muka salur yang membulat sampai ke samping. | Kayu jati | Salak brown, bisa diganti | 110 x 40 x 90 cm | DXiFb7pE5lo
credenza-putih | Credenza putih top marmer | Pegangan bulat | Bodi putih bersalur dengan daun marmer dan pegangan bulat di tengah. | Marmer | Putih | Bisa disesuaikan | DXVXlYbE4av DXYUX61Cdq6
credenza-emas | Credenza rangka emas | Daun marmer | Bodi salur warna terang dengan rangka emas dan tiga laci di tengah. | | | | DXVY2dQkx_a
lemari-kisi | Lemari satu pintu kisi | 1 pintu, 1 laci | Lemari ramping berpintu kisi untuk pakaian atau buku, dengan laci di bawah. | Kayu jati | Natural | Bisa disesuaikan | DXHIq__iYS8 DXHInNhiUKM DciV8zFpOie
lemari-rak | Rak buku dengan laci | 120 x 20 x 200 cm | Rak terbuka yang tinggi dengan laci di bagian bawah. | Kayu jati | Salak brown, bisa diganti | T 200 x L 20 x P 120 cm | DXK9wmCEzdK
`,
  tidur: `
dipan-rotan | Dipan rotan dan nakas | 200 x 200 cm | Kepala dan kaki dipan memakai rotan berbingkai kayu, serasi dengan nakasnya. | Kayu jati, rotan | Salak doff, bisa diganti | 200 x 200 cm | DXK-NqNk0Rb:1,2
dipan-jok-nakas | Dipan jok putih dan nakas | 180 x 200 cm | Kepala dipan dan sisinya berlapis jok putih dalam bingkai jati. | Kayu jati, jok busa | Salak glossy, bisa diganti | Dipan P 200 x L 180 cm | DXLNniMCXxT
dipan-garis-putih | Dipan jok garis krem | 200 x 200 cm | Kepala dipan berjok dengan garis tegak, seluruh sisinya berlapis kain. | Kayu jati, kain oscar | Salak doff, bisa diganti | 200 x 200 cm | DXRAKMqiUFX
dipan-abu | Dipan jok abu | 200 x 200 cm | Kepala dipan berjok tebal yang ujungnya melengkung ke depan. | Kain oscar | Black doff | 200 x 200 cm | DXSpEleE66Q
dipan-kotak | Dipan jok kotak-kotak | Lapis kain abu | Kepala dipan berpola kotak dengan busa di sekeliling rangka. | Busa | | Bisa disesuaikan | DchCd5fzFSY
dipan-laci | Dipan jati dengan laci | 200 x 200 cm | Kepala dipan bersalur dan laci besar di bawah kasur untuk menyimpan selimut. | Kayu jati | | 200 x 200 cm | DdKu984Ti-i
nakas-rotan-panel | Nakas dua laci panel rotan | 2 laci | Nakas bersudut bulat dengan panel rotan di laci atas. | | | | DSO13A6CVhp
nakas-rotan-oval | Nakas rotan oval | 2 laci | Dua laci dengan rotan berbingkai oval dan kaki miring. | | | | DWVJAxLieWr
nakas-rotan-gelap | Nakas dua laci rotan | 2 laci | Muka kedua lacinya anyaman rotan dalam bodi cokelat tua. | Rotan alami | Natural, bisa diganti | Standar | DXSrY61E84M DXK-NqNk0Rb:3
nakas-rak | Nakas laci dan rak | 1 laci, 1 rak | Nakas dengan ruang terbuka di atas dan laci di bawah. | | | | DTDCStyia8O
nakas-laci-putih | Nakas tiga laci putih | 3 laci | Bodi cokelat tua dengan muka laci putih. | | | | DTpKsx1ifpy
meja-rias-rotan | Meja rias rotan dan stool | Meja, 2 laci, stool | Meja dengan dua laci rotan dan rak kecil di tengah, lengkap dengan stool. | Kayu jati, rotan | Salak doff, bisa diganti | | DXK9HadEy5g
`,
  tamu: `
armchair-putih | Kursi santai bantal putih | Rangka jati miring | Kursi santai berangka miring dengan bantalan putih tebal. | | | | DSPakbhiRU5
sofa-modul | Sofa lengkung panjang | Kain bludru abu | Sofa panjang yang melengkung mengikuti ruangan, dengan sandaran rendah. | Rangka kayu jati, busa, bludru | | Bisa disesuaikan | DXLaVpLCUVg
sofa-l | Sofa sudut bentuk L | Fabric | Sofa sudut yang ujungnya membulat untuk ruang keluarga. | Rangka kayu jati, busa, fabric | | Bisa disesuaikan | DXLau-dCZhm
sofa-dua-dudukan-jati | Sofa dua dudukan sisi jati | 2 dudukan | Sisinya panel jati terbuka dengan bantalan tebal. | Kayu jati, busa, fabric | | Bisa disesuaikan | DdNFE_dzIGX
sofa-tiga-dudukan | Sofa tiga dudukan | 3 dudukan | Sofa bersudut bulat dengan alas kayu dan deretan bantal. | Rangka kayu, busa, fabric | | Bisa disesuaikan | DeV8oTbJIBr
sofa-lengkung | Sofa lengkung | Bentuk kacang | Sofa tanpa sudut yang cocok ditaruh di tengah ruangan. | Rangka kayu, busa, fabric | | Bisa disesuaikan | DeV8p-upLXh
sofa-dua-dudukan | Sofa dua dudukan kain | 2 dudukan | Sofa kotak sederhana yang seluruhnya berlapis kain. | Rangka kayu, busa, fabric | | Bisa disesuaikan | DeV8r3eJnip
set-tamu-rotan | Set kursi tamu rotan | Sofa, 2 kursi, meja | Sofa dan kursi tamu bersisi rotan dengan meja yang serasi. | Kayu jati, rotan asli, busa, fabric | Walnut | Bisa disesuaikan | Dchvmw-pCVS
set-tamu-jati | Set kursi tamu jati | Sofa, kursi, meja | Rangka jati dengan jari-jari di sisinya. Formasinya bisa diubah. | Kayu jati | Bisa diganti | Bisa disesuaikan | DgSOF-Uo5eO
set-teras | Set kursi teras | 2 kursi dan meja laci | Dua kursi bersandaran rotan dengan meja kecil berlaci di tengah. | Kayu jati, rotan asli | Bisa diganti | | DgUEgSHI2AJ
lounger-rotan | Kursi rebah rotan sintetis | 170 x 60 cm | Kursi rebah beranyaman rotan sintetis untuk teras atau tepi kolam. | Rotan sintetis, kayu jati | Natural | 170 x 60 cm | DXVWT7SE-VA
bench-laci | Bangku jok dengan laci | 100 x 30 x 40 cm | Bangku berjok yang bawahnya laci. Bisa ditaruh di kaki dipan atau dekat pintu masuk. | Kayu jati, kain oscar | Natural, bisa diganti | P 100 x L 30 x T 40 cm | DXLPeNNCUwh DeV8kq4pfQQ
`,
  lain: `
console-marmer | Meja konsol kaki emas | Daun marmer | Daun marmer di atas kaki stainless emas yang melengkung seperti kipas. | Stainless, marmer | Emas | | DXVYoZjk-R1
meja-lunara | Meja laci Lunara | 90 x 40 x 50 cm | Meja rendah bersudut bulat yang seluruh isinya satu laci besar. | Kayu jati | Natural doff, bisa diganti | 90 x 40 x 50 cm | DXbt76WiYpY
meja-luna | Meja bundar Luna | Diameter 50 cm | Meja bundar kecil dengan laci melengkung untuk teras atau samping sofa. | | Natural, bisa diganti | Diameter 50, tinggi 55 cm | DXf9_HZCY_z
meja-kafe | Meja kafe kaki besi | Diameter 70 cm | Meja bundar jati dengan satu kaki besi, ukuran pas untuk dua orang. | Kayu jati, besi | | Diameter 70, tinggi 75 cm | DgSNvGFIyNa
pintu-merak | Pintu ukir burung merak | Ukiran tangan | Pintu jati dua daun dengan ukiran burung merak dan sulur. Gambarnya bisa Anda tentukan sendiri. | Kayu jati | Natural, bisa diganti | Bisa disesuaikan | DXlWyrwCb1v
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
  items: HighlightItem[],
) => ({ slug, name, title, text, points, items });
const sorotan = (slug: string, tanpa: number[] = []) =>
  (highlights[slug]?.items ?? []).filter((_, i) => !tanpa.includes(i + 1));
const video = (kode: string): HighlightItem[] =>
  (posts[kode]?.media ?? [])
    .filter((m) => m.type === 'video')
    .map((m) => ({ ...m, poster: m.thumb }));

/** Galeri dari sorotan Instagram. Bukti pembayaran tidak ditampilkan karena memuat nama dan rekening. */
export const workshop = [
  story(
    'progres',
    'Pengerjaan',
    'Dari rangka mentah sampai siap kirim',
    'Rangka dirakit, dihaluskan, diberi warna, lalu dipasangi jok atau anyaman rotan.',
    ['Merakit rangka kayu jati', 'Menghaluskan dan memberi warna', 'Memasang jok dan rotan'],
    sorotan('progres'),
  ),
  story(
    'rotan',
    'Rotan',
    'Rotan dipasang satu per satu',
    'Lembaran anyaman direntangkan ke bingkai kayu, dari kursi sampai kepala dipan.',
    ['Anyaman untuk kursi dan dipan', 'Dipasang di workshop'],
    sorotan('rottan'),
  ),
  story(
    'proyek',
    'Kafe & resto',
    'Banyak kursi, satu model',
    'Pesanan untuk kafe, resto, dan hotel dikerjakan bersamaan supaya bentuk dan warnanya seragam.',
    ['Kursi dalam jumlah banyak', 'Rumah, vila, kafe, resto, dan hotel'],
    ['DatvYj5pOu7', 'DbzbTEyJXCI', 'DXqmmHWCVoF'].flatMap(video),
  ),
  story(
    'packing',
    'Packing & kirim',
    'Dibungkus dulu, baru dimuat',
    'Sudut dan kaki furniture dilapisi pelindung sebelum dinaikkan ke kendaraan.',
    ['Dibungkus pelindung', 'Dimuat di Jepara'],
    [...sorotan('packing'), ...sorotan('shipping')],
  ),
].filter((w) => w.items.length);

export const usaha = [
  {
    href: '/koleksi/',
    slug: 'set-makan-200',
    title: 'Rumah & vila',
    text: 'Set meja makan, dipan, sofa, sampai lemari.',
  },
  {
    href: '/koleksi/#kategori-kursi',
    slug: 'kursi-serba-guna',
    title: 'Kafe & resto',
    text: 'Kursi dan meja seragam dalam jumlah banyak.',
  },
  {
    href: '/koleksi/#kategori-tidur',
    slug: 'dipan-garis-putih',
    title: 'Hotel',
    text: 'Dipan, nakas, dan kursi lobi satu konsep.',
  },
  {
    href: '/pesan/',
    slug: 'pintu-merak',
    title: 'Desain sendiri',
    text: 'Kirim foto atau gambarnya, kami buatkan.',
  },
] as const;

export const steps = [
  {
    title: 'Pilih atau susun',
    text: 'Ambil model dari koleksi, atau susun kabinet sendiri di Beranda.',
  },
  { title: 'Konsultasi gratis', text: 'Bahas ukuran, warna finishing, dan jok lewat WhatsApp.' },
  { title: 'Dikerjakan', text: 'Pesanan dibuat di Jepara dan Anda bisa menanyakan progresnya.' },
  { title: 'Dibungkus', text: 'Barang dicek, lalu dibungkus pelindung.' },
  { title: 'Dikirim', text: 'Barang berangkat dari Jepara ke alamat Anda.' },
] as const;

export const faqs = [
  {
    q: 'Apa saja yang bisa diubah?',
    a: 'Desain, ukuran, warna finishing, dan kain jok. Anda juga bisa mengirim foto atau gambar sendiri untuk dibuatkan.',
  },
  {
    q: 'Apakah hasilnya sama persis dengan gambar 3D?',
    a: 'Gambar 3D membantu menentukan ukuran, susunan kolom, dan warnanya. Detail akhir, termasuk serat kayu dan pegangan, dibahas lagi lewat WhatsApp.',
  },
  {
    q: 'Bahan apa yang dipakai?',
    a: 'Kebanyakan kayu jati. Sesuai modelnya, dipadukan dengan rotan, jok busa, marmer, besi, atau stainless.',
  },
  {
    q: 'Bisa pesan untuk kafe, resto, atau hotel?',
    a: 'Bisa, termasuk dalam jumlah banyak dengan model yang seragam.',
  },
  {
    q: 'Berapa harga dan lama pengerjaannya?',
    a: 'Tergantung model, ukuran, bahan, dan jumlahnya. Kirim model yang Anda mau lewat WhatsApp untuk mendapat penawaran.',
  },
  {
    q: 'Apakah ada garansi?',
    a: 'Ada garansi kerusakan dengan syarat dan ketentuan. Tanyakan rinciannya sebelum memesan.',
  },
  {
    q: 'Apakah konsultasinya berbayar?',
    a: 'Tidak. Konsultasi lewat WhatsApp gratis.',
  },
] as const;
