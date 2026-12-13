// Konten website De Living Furniture. Sumber: caption & foto Instagram @de.livingfurniture (Sep 2025 – Des 2026).
// Tidak ada harga, angka, atau testimoni karangan. Poster "Promo Hemat" (berisi harga promo) sengaja tidak dipakai.
import { highlights, posts, type HighlightItem, type Media } from './media.generated';

export const site = {
  name: 'De Living Furniture',
  short: 'DLF',
  tagline: 'Custom furniture kayu jati',
  city: 'Jepara, Jawa Tengah',
  instagram: 'https://www.instagram.com/de.livingfurniture/',
  igHandle: '@de.livingfurniture',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jepara%2C%20Jawa%20Tengah',
} as const;

export const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#produksi', label: 'Produksi' },
  { href: '#testimoni', label: 'Testimoni' },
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
  { id: 'simpan', label: 'Bufet, lemari & meja TV' },
  { id: 'lainnya', label: 'Meja & lainnya' },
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
  {"slug": "set-meja-makan-jati", "name": "Set Meja Makan Jati", "category": "makan", "text": "Set meja makan kayu jati dengan kursi berjok, bisa custom ukuran meja, jumlah kursi, warna finishing, dan cover busa.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural / walnut (bisa request)"}, {"label": "Custom", "value": "Ukuran, jumlah kursi, jok"}], "codes": ["DSPazHJCdj-", "DS9MaxLiZIG", "DTDB9-FiVXZ", "DWWVUUiCV6A", "DW3h8exiTQ7", "Dfx7-F2TbmX"]},
  {"slug": "set-meja-makan-200", "name": "Set Meja Makan 200 × 80", "category": "makan", "text": "Set meja makan jati ukuran besar untuk keluarga atau resto, kursi berjok kain oscar.", "specs": [{"label": "Material", "value": "Kayu jati, busa & kain jok oscar"}, {"label": "Finishing", "value": "Salak brown / custom"}, {"label": "Ukuran", "value": "Meja 200 × 80 × 75 cm, kursi standar"}], "codes": ["DW7uqa6ibHj"]},
  {"slug": "set-meja-makan-180", "name": "Set Meja Makan 180 × 80", "category": "makan", "text": "Set meja makan jati dengan kursi berjok warna cerah, finishing walnut glossy.", "specs": [{"label": "Material", "value": "Kayu jati & kain jok oscar"}, {"label": "Finishing", "value": "Walnut glossy (bisa request)"}, {"label": "Ukuran", "value": "Meja 180 × 80 × 75 cm"}], "codes": ["DXRBLrIiany"]},
  {"slug": "set-meja-makan-120", "name": "Set Meja Makan 120 × 80", "category": "makan", "text": "Set meja makan ringkas untuk rumah, resto, atau cafe dari kayu jati.", "specs": [{"label": "Material", "value": "Kayu jati, jok busa & kain oscar"}, {"label": "Finishing", "value": "Salak brown"}, {"label": "Ukuran", "value": "Meja 120 × 80 × 75 cm"}], "codes": ["DXi7nBsCcoj"]},
  {"slug": "set-kursi-selly", "name": "Set Meja Makan Kursi Selly", "category": "makan", "text": "Set meja makan panjang dengan kursi Selly berjok busa, cocok untuk ruang makan besar maupun resto.", "specs": [{"label": "Material", "value": "Kayu jati solid & jok busa oscar"}, {"label": "Finishing", "value": "Walnut doff (bisa request)"}, {"label": "Ukuran", "value": "Meja 200 × 90 × 75 cm"}], "codes": ["DW7s89NCZ7E"]},
  {"slug": "set-top-marmer", "name": "Set Meja Makan Top Marmer", "category": "makan", "text": "Meja makan berkaki jati dengan top marmer, dipadukan kursi berjok sesuai pilihan.", "specs": [{"label": "Material", "value": "Kayu jati solid & marmer"}, {"label": "Finishing", "value": "Walnut / natural (bisa request)"}, {"label": "Ukuran", "value": "Meja 120 × 80 × 75 cm atau 160 × 80 × 75 cm"}], "codes": ["DWu-mfSCYjW", "DXdhS9gCU06"]},
  {"slug": "dining-chair-marmer", "name": "Dining Set Marmer Cream", "category": "makan", "text": "Produk baru: kursi makan lengkung berjok foam dengan meja top marmer cream.", "specs": [{"label": "Material", "value": "Kayu jati, marmer cream, foam"}, {"label": "Finishing", "value": "Warna by request"}, {"label": "Ukuran", "value": "By request"}], "codes": ["DgCC3knIyxi"]},
  {"slug": "set-meja-bundar-rotan", "name": "Set Meja Bundar Kursi Rotan", "category": "makan", "text": "Meja makan bundar dengan kursi sandaran rotan, hangat untuk ruang makan kecil.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Walnut / custom"}, {"label": "Ukuran", "value": "Meja diameter 100 cm"}], "codes": ["DW73EODCQsP"]},
  {"slug": "set-meja-bulat-salur", "name": "Set Meja Bulat Kaki Salur", "category": "makan", "text": "Meja makan top bulat dengan kaki bermotif salur, kursi bisa disesuaikan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["Dci6pGjJHvf"]},
  {"slug": "set-meja-oval", "name": "Set Meja Makan Oval & Bundar", "category": "makan", "text": "Pilihan meja makan oval dan bundar dengan kursi berjok untuk ruang makan modern.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DWWVh5biQ_V", "DWWVoWHie_1", "DWlyOPqiS8l", "DWlyQBgCRq4"]},
  {"slug": "set-meja-hitam", "name": "Set Meja Makan Nuansa Gelap", "category": "makan", "text": "Set meja makan dengan finishing gelap dan kursi berjok terang, tampil kontras dan elegan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Hitam / gelap (bisa request)"}], "codes": ["DTDC7_XCQf9", "DTDCHXxCWmU", "DTDCautCUVS", "DTDCg7bCbew", "DTDCmhUiZE3"]},
  {"slug": "living-dining-set", "name": "Dining Set dengan Bench", "category": "makan", "text": "Set meja makan jati dengan bangku panjang berjok, berbagai model bisa custom.", "specs": [{"label": "Material", "value": "Kayu jati & cover busa by request"}, {"label": "Finishing", "value": "By request"}, {"label": "Ukuran", "value": "By request"}], "codes": ["Df6yZOIo73o"]},
  {"slug": "set-top-trembesi", "name": "Set Meja Top Trembesi Utuh", "category": "makan", "text": "Meja makan dengan top kayu trembesi utuh; kaki meja dan kursi dari kayu jati.", "specs": [{"label": "Material", "value": "Top trembesi, kaki & kursi jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DglAIqLTsxF"]},
  {"slug": "hiroshima-chair", "name": "Hiroshima Chair", "category": "kursi", "text": "Kursi jati solid berlengan melengkung untuk ruang makan, cafe, dan resto. Warna finishing dan cover busa bisa custom.", "specs": [{"label": "Material", "value": "Kayu jati solid"}, {"label": "Finishing", "value": "Salak brown (bisa request)"}], "codes": ["DSPaJVIiRqo", "DXdhI1jiQ2J", "DgM6POmG_T8"]},
  {"slug": "hiroshima-rotan", "name": "Hiroshima Chair Rotan", "category": "kursi", "text": "Versi Hiroshima dengan sandaran rotan alami, cocok untuk kursi makan, cafe, dan resto.", "specs": [{"label": "Material", "value": "Kayu jati & rotan alami"}, {"label": "Finishing", "value": "Salak (bisa request)"}, {"label": "Ukuran", "value": "Standar"}], "codes": ["DXqid0LiYGC"]},
  {"slug": "kursi-kevin", "name": "Kursi Kevin", "category": "kursi", "text": "Kursi jati dengan sandaran rotan alami dan jok kain, finishing hitam doff.", "specs": [{"label": "Material", "value": "Kayu jati, rotan alami, jok oscar"}, {"label": "Finishing", "value": "Hitam doff (bisa request)"}, {"label": "Ukuran", "value": "Standar"}], "codes": ["DXRA7rAieWl"]},
  {"slug": "kursi-retro-rotan", "name": "Kursi Retro Rotan", "category": "kursi", "text": "Kursi retro kombinasi rotan alami untuk cafe, resto, hotel, atau villa.", "specs": [{"label": "Material", "value": "Kayu jati & rotan alami"}, {"label": "Finishing", "value": "Salak doff (bisa request)"}, {"label": "Jok", "value": "Kain kanvas (bisa request)"}], "codes": ["DTpKinliV5g", "DXOA9-vCdmd"]},
  {"slug": "kursi-cafe-rotan", "name": "Kursi Cafe Rotan", "category": "kursi", "text": "Kursi rotan dan jati yang cocok untuk usaha cafe, resto, dan hotel.", "specs": [{"label": "Material", "value": "Rotan & kayu jati, busa"}, {"label": "Finishing", "value": "Natural melamin"}, {"label": "Ukuran", "value": "Standar"}], "codes": ["DXLPYI7CS7u", "Dci6EzMp5P1"]},
  {"slug": "kursi-serba-guna-rotan", "name": "Kursi Serba Guna Rotan", "category": "kursi", "text": "Kursi lengan dengan anyaman rotan alami, ringan dan serba guna.", "specs": [{"label": "Material", "value": "Kayu jati & rotan alami"}, {"label": "Finishing", "value": "Salak doff"}], "codes": ["DXVV8QBE6An"]},
  {"slug": "kursi-makan-rotan", "name": "Kursi Makan Rotan Jok Kanvas", "category": "kursi", "text": "Kursi makan jati dengan sandaran rotan alami dan dudukan foam kain kanvas.", "specs": [{"label": "Material", "value": "Kayu jati, rotan alami, foam"}, {"label": "Finishing", "value": "Natural (bisa request)"}, {"label": "Ukuran", "value": "Standar"}], "codes": ["DXtEBcvCT49"]},
  {"slug": "kursi-makan-oscar", "name": "Kursi Makan Jok Oscar", "category": "kursi", "text": "Kursi makan, cafe, atau resto dari kayu jati dengan jok kain oscar.", "specs": [{"label": "Material", "value": "Kayu jati & kain jok oscar"}, {"label": "Finishing", "value": "Salak brown"}, {"label": "Ukuran", "value": "Standar"}], "codes": ["DW7tBBYiXXF"]},
  {"slug": "kursi-cafe-bludru", "name": "Kursi Cafe Jok Bludru", "category": "kursi", "text": "Kursi cafe dan resto berjok busa bludru, warna kain bisa dipilih.", "specs": [{"label": "Material", "value": "Kayu jati & busa bludru"}, {"label": "Finishing", "value": "Natural (bisa request)"}], "codes": ["DXYVqfdCWvn"]},
  {"slug": "kursi-black-doff", "name": "Kursi Makan Black Doff", "category": "kursi", "text": "Kursi makan jok busa dengan rangka finishing black doff.", "specs": [{"label": "Material", "value": "Kayu jati & jok busa"}, {"label": "Finishing", "value": "Black doff"}], "codes": ["DTpMbz-ie1y", "DchvFlIJOaL"]},
  {"slug": "kursi-rangka-hitam", "name": "Kursi Makan Rangka Hitam", "category": "kursi", "text": "Kursi makan rangka hitam dengan jok krem yang empuk.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Hitam"}], "codes": ["DSO_FRFifi5", "DSO_mCeCfvk", "DSO_vV9CVnk"]},
  {"slug": "kursi-berlengan", "name": "Kursi Makan Berlengan", "category": "kursi", "text": "Kursi makan berlengan dengan jok penuh, nyaman untuk duduk lama.", "specs": [{"label": "Material", "value": "Kayu jati & jok busa"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DSOyY-RiXWM", "DTpJ25-iXvV", "DTpKTiTCSXo", "DXRLJ8LCYQ9"]},
  {"slug": "kursi-jok-penuh", "name": "Kursi Makan Jok Penuh", "category": "kursi", "text": "Kursi makan dengan sandaran dan dudukan berjok penuh, tampil mewah.", "specs": [{"label": "Material", "value": "Kayu jati & jok busa"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DXRL3ZaiVWJ", "DcgRQ44pai-"]},
  {"slug": "kursi-kaki-silang", "name": "Kursi Makan Kaki Silang", "category": "kursi", "text": "Kursi makan jati dengan rangka kaki menyilang dan jok kain.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DTpMTYTCXGw"]},
  {"slug": "armchair-jati", "name": "Armchair Jati", "category": "kursi", "text": "Kursi santai berlengan dengan jok krem, cocok untuk ruang tamu atau lobi.", "specs": [{"label": "Material", "value": "Kayu jati & jok busa"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSPZ2vHCXr6", "DSPakbhiRU5"]},
  {"slug": "kursi-minimalis", "name": "Kursi Minimalis Jati", "category": "kursi", "text": "Kursi jati minimalis untuk cafe, hotel, villa, resto, maupun rumah.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DPJAF_QiQde"]},
  {"slug": "kursi-bar", "name": "Kursi Bar & Stool", "category": "kursi", "text": "Kursi bar dan stool jati untuk meja bar, dapur, atau cafe.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSOwL5TCfJ1", "DTpKBv4iWBj", "DTpMnWkiZvv"]},
  {"slug": "kursi-stainless", "name": "Kursi Stainless", "category": "kursi", "text": "Kursi rangka stainless dengan sandaran rotan, fungsional untuk cafe dan kantor.", "specs": [{"label": "Material", "value": "Stainless, rotan, jok"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DcqjMw8JKQL"]},
  {"slug": "sofa-tamu", "name": "Sofa Tamu Custom", "category": "tamu", "text": "Sofa berangka kayu jati dengan busa empuk; ukuran, bentuk, dan warna kain bisa custom.", "specs": [{"label": "Material", "value": "Rangka jati, busa, kain bludru/fabric"}, {"label": "Model", "value": "2 seater, 3 seater, lengkung"}], "codes": ["DXLaVpLCUVg", "DdNFE_dzIGX", "DeV8oTbJIBr", "DeV8p-upLXh", "DeV8r3eJnip"]},
  {"slug": "sofa-l", "name": "Sofa Tamu Bentuk L", "category": "tamu", "text": "Sofa sudut bentuk L untuk ruang keluarga, ukuran dan warna kain bisa custom.", "specs": [{"label": "Material", "value": "Rangka jati, busa, fabric"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DXLau-dCZhm"]},
  {"slug": "set-meja-tamu-rotan", "name": "Set Meja Tamu Rotan", "category": "tamu", "text": "Set kursi dan meja tamu jati kombinasi rotan asli.", "specs": [{"label": "Material", "value": "Kayu jati & rotan asli"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["Dchvmw-pCVS"]},
  {"slug": "set-kursi-tamu-jati", "name": "Set Kursi Tamu Jati", "category": "tamu", "text": "Set kursi tamu minimalis kayu jati; warna, ukuran, formasi, dan cover busa bisa custom.", "specs": [{"label": "Material", "value": "Kayu jati & busa"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DgSOF-Uo5eO", "DgkRPWYpNU_"]},
  {"slug": "set-kursi-teras", "name": "Set Kursi Teras", "category": "tamu", "text": "Set kursi teras dengan meja samping dari kayu jati dan rotan asli.", "specs": [{"label": "Material", "value": "Kayu jati & rotan asli"}, {"label": "Finishing", "value": "Pilih sendiri"}], "codes": ["DgUEgSHI2AJ"]},
  {"slug": "bench-laci", "name": "Bench Laci Serba Guna", "category": "tamu", "text": "Bangku berjok dengan laci penyimpanan, bisa di ruang tamu, kamar, atau teras.", "specs": [{"label": "Material", "value": "Kayu jati & kain jok oscar"}, {"label": "Finishing", "value": "Natural (bisa request)"}, {"label": "Ukuran", "value": "P 100 × L 30 × T 40 cm"}], "codes": ["DXLPeNNCUwh", "DeV8kq4pfQQ"]},
  {"slug": "lounger-rotan", "name": "Lounger Rotan Sintetis", "category": "tamu", "text": "Kursi rebah untuk teras atau tepi kolam, anyaman rotan sintetis.", "specs": [{"label": "Material", "value": "Rotan sintetis & kayu jati"}, {"label": "Finishing", "value": "Natural"}, {"label": "Ukuran", "value": "170 × 60 cm"}], "codes": ["DXVWT7SE-VA"]},
  {"slug": "dipan-rotan", "name": "Dipan Rotan & Nakas", "category": "tidur", "text": "Dipan minimalis kombinasi rotan dengan nakas rotan yang serasi.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Finishing", "value": "Salak doff (bisa request)"}, {"label": "Ukuran", "value": "200 × 200 cm"}], "codes": ["DXK-NqNk0Rb"]},
  {"slug": "dipan-jok-nakas", "name": "Dipan Jok Busa & Nakas", "category": "tidur", "text": "Dipan jati dengan sandaran berjok busa, lengkap dengan nakas.", "specs": [{"label": "Material", "value": "Kayu jati & jok busa"}, {"label": "Finishing", "value": "Salak glossy (bisa request)"}, {"label": "Ukuran", "value": "Dipan P 200 × L 180 cm"}], "codes": ["DXLNniMCXxT"]},
  {"slug": "dipan-jok", "name": "Dipan Jok Mewah", "category": "tidur", "text": "Tempat tidur dengan sandaran berjok tinggi untuk kamar yang terasa mewah.", "specs": [{"label": "Material", "value": "Kayu jati, busa, kain oscar"}, {"label": "Finishing", "value": "Salak doff / black doff"}, {"label": "Ukuran", "value": "200 × 200 cm"}], "codes": ["DXRAKMqiUFX", "DXSpEleE66Q", "DchCd5fzFSY"]},
  {"slug": "dipan-minimalis", "name": "Dipan Jati Minimalis", "category": "tidur", "text": "Dipan kayu jati minimalis yang bisa custom sesuai keinginan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Ukuran", "value": "200 × 200 cm"}], "codes": ["DdKu984Ti-i"]},
  {"slug": "nakas-rotan", "name": "Nakas Rotan 2 Laci", "category": "tidur", "text": "Nakas jati dua laci dengan anyaman rotan alami di muka laci.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Finishing", "value": "Salak doff / natural"}, {"label": "Ukuran", "value": "T 75 × L 35 × P 45 cm"}], "codes": ["DSO13A6CVhp", "DSO167SicMN", "DSO2AKDiUwS", "DWVJAxLieWr", "DXK9HadEy5g", "DXSrY61E84M"]},
  {"slug": "nakas-minimalis", "name": "Nakas Minimalis", "category": "tidur", "text": "Nakas kecil berdesain minimalis untuk samping tempat tidur.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Bisa request"}], "codes": ["DTpJiaEiXck", "DTpKsx1ifpy"]},
  {"slug": "meja-tv-rotan", "name": "Meja TV Rotan", "category": "simpan", "text": "Meja TV kayu jati kombinasi rotan alami, ukuran dan warna bisa custom.", "specs": [{"label": "Material", "value": "Kayu jati & rotan alami"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSPaZOjCdWr", "DWVJD8FiTDh", "Dcf_5xrJrvg", "DcgQB6NpVSw"]},
  {"slug": "meja-tv-rendah", "name": "Meja TV Rendah", "category": "simpan", "text": "Meja TV rendah dengan laci dan rak terbuka.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DTDBxl9CQ7s", "DTDCStyia8O"]},
  {"slug": "bufet-laci", "name": "Bufet Laci Minimalis", "category": "simpan", "text": "Bufet panjang dengan deretan laci, cocok untuk ruang keluarga atau ruang makan.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSPBHj1Ca40", "DSPBo7JCc3U", "DSPBxHPiVMq", "DSzCj57CYvI"]},
  {"slug": "bufet-rotan", "name": "Bufet & Lemari Pintu Rotan", "category": "simpan", "text": "Bufet dan lemari dengan pintu anyaman rotan yang memberi kesan hangat.", "specs": [{"label": "Material", "value": "Kayu jati & rotan"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSOyC1giWR3", "DSzCQJaiSsr", "DS9MmIiiRza", "DTDCwWkiarZ"]},
  {"slug": "kabinet-salur", "name": "Kabinet Pintu Salur", "category": "simpan", "text": "Kabinet kecil dengan pintu bermotif salur untuk ruang tamu atau kamar.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DSO_9ZNCaJX", "DSPAcJsCWOj", "DSPAiTrCekI", "DS9MQeziUpQ"]},
  {"slug": "buffet-salur", "name": "Buffet Salur 4 Laci", "category": "simpan", "text": "Buffet motif salur dengan empat laci untuk penyimpanan rapi.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Salak brown (bisa request)"}, {"label": "Ukuran", "value": "110 × 40 × 90 cm"}], "codes": ["DXiFb7pE5lo", "DgNRcmaTC4b"]},
  {"slug": "cradenza-marmer", "name": "Bufet Cradenza Salur Top Marmer", "category": "simpan", "text": "Bufet cradenza bermotif salur dengan top marmer dan aksen logam.", "specs": [{"label": "Material", "value": "Kayu, marmer, stainless"}, {"label": "Finishing", "value": "White"}], "codes": ["DXVXlYbE4av", "DXVY2dQkx_a", "DXYUX61Cdq6"]},
  {"slug": "lemari-salur", "name": "Lemari Jati Pintu Salur", "category": "simpan", "text": "Lemari pakaian atau buku dari kayu jati dengan pintu salur.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural"}], "codes": ["DXHInNhiUKM", "DXHIq__iYS8", "DXHIxGCiQXU", "DciV8zFpOie"]},
  {"slug": "lemari-rak", "name": "Lemari Rak Minimalis", "category": "simpan", "text": "Rak tinggi terbuka dengan laci bawah untuk buku dan dekorasi.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Salak brown (bisa request)"}, {"label": "Ukuran", "value": "T 200 × L 20 × P 120 cm"}], "codes": ["DXK9wmCEzdK"]},
  {"slug": "meja-console", "name": "Meja Console Top Marmer", "category": "lainnya", "text": "Meja console top marmer dengan kaki stainless finishing gold.", "specs": [{"label": "Material", "value": "Stainless & marmer"}, {"label": "Finishing", "value": "Gold"}], "codes": ["DXVYoZjk-R1"]},
  {"slug": "meja-samping", "name": "Meja Samping Lunara & Luna", "category": "lainnya", "text": "Meja kecil dengan laci untuk teras, samping sofa, atau ruang keluarga.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural doff (bisa request)"}, {"label": "Ukuran", "value": "90 × 40 × 50 cm · Ø 50 × T 55 cm"}], "codes": ["DXbt76WiYpY", "DXf9_HZCY_z"]},
  {"slug": "meja-cafe", "name": "Meja Cafe & Resto", "category": "lainnya", "text": "Meja bundar top jati dengan kaki besi untuk cafe atau resto.", "specs": [{"label": "Material", "value": "Kayu jati & besi"}, {"label": "Ukuran", "value": "Ø 70 × T 75 cm"}], "codes": ["DgSNvGFIyNa"]},
  {"slug": "pintu-ukiran", "name": "Pintu Ukiran Motif Merak", "category": "lainnya", "text": "Pintu kayu jati dengan ukiran motif merak oleh perajin profesional. Gambar dan ukuran bisa request.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Finishing", "value": "Natural (bisa request)"}], "codes": ["DXlWyrwCb1v"]},
  {"slug": "proyek-usaha", "name": "Proyek Cafe, Resto & Hotel", "category": "lainnya", "text": "Contoh pengerjaan furniture dalam jumlah banyak untuk kebutuhan usaha: rumah, villa, cafe, resto, dan hotel.", "specs": [{"label": "Material", "value": "Kayu jati"}, {"label": "Custom", "value": "Desain, warna, ukuran"}], "codes": ["DXSmRX4E1FC", "DXqmmHWCVoF", "DatvYj5pOu7", "DbzbTEyJXCI"]},
];

// Post yang belum masuk produk mana pun tetap ditampilkan, kecuali poster promo berharga
const skip = new Set(['DXBNHZDiW92']);
const used = new Set(list.flatMap((p) => p.codes));
const rest = Object.keys(posts).filter((c) => !used.has(c) && !skip.has(c));
if (rest.length) {
  list.push({ slug: 'koleksi-lainnya', name: 'Koleksi Lainnya', category: 'lainnya', text: 'Karya lain De Living Furniture.', specs: [{ label: 'Material', value: 'Kayu jati' }], codes: rest });
}

export type ProductFull = Product & { media: (Media & { link: string })[]; link: string; date: string };

export const products: ProductFull[] = list.map((p) => {
  const ps = p.codes.map((c) => posts[c]).filter((x): x is NonNullable<typeof x> => !!x);
  const all = ps.flatMap((x) => x.media.map((m) => ({ ...m, link: x.link })));
  const media = [...all.filter((m) => m.type === 'image'), ...all.filter((m) => m.type === 'video')];
  const date = ps.map((x) => x.date).sort().at(-1) ?? '';
  return { ...p, media, link: ps[0]?.link ?? site.instagram, date };
});

// Penjelasan tiap sorotan Instagram. Kalimat umum yang menggambarkan isi foto/video, tanpa angka, nama,
// atau klaim yang tidak bisa dibuktikan. TODO: minta pemilik mengecek.
type Story = { slug: string; name: string; title: string; text: string; points: string[] };
const stories: Story[] = [
  {
    slug: 'progres',
    name: 'Proses produksi',
    title: 'Dikerjakan pengrajin di Jepara',
    text: 'Dokumentasi progres pesanan dari tahap rangka, penghalusan, finishing, sampai pemasangan jok atau anyaman rotan. Pelanggan bisa memantau perkembangan pesanannya.',
    points: ['Pembuatan rangka dari kayu jati', 'Penghalusan & finishing sesuai pilihan warna', 'Pemasangan jok busa atau anyaman rotan'],
  },
  {
    slug: 'packing',
    name: 'Packing',
    title: 'Dikemas rapi sebelum dikirim',
    text: 'Setiap furniture dibungkus pelindung agar permukaan dan finishing tetap aman selama perjalanan.',
    points: ['Dibungkus pelindung', 'Dicek sebelum dikemas'],
  },
  {
    slug: 'shipping',
    name: 'Pengiriman',
    title: 'Dimuat dan dikirim ke alamat Anda',
    text: 'Pesanan dimuat ke armada pengiriman lalu diantar ke tujuan. Detail ekspedisi dan ongkos kirim dibahas saat pemesanan.',
    points: ['Pemuatan didokumentasikan', 'Ekspedisi dibahas lewat WhatsApp'],
  },
  {
    slug: 'meja-makan',
    name: 'Meja makan',
    title: 'Inspirasi set meja makan',
    text: 'Beragam set meja makan jati yang pernah kami kerjakan: dari meja persegi panjang, bundar, sampai top marmer.',
    points: ['Ukuran meja & jumlah kursi bisa custom', 'Pilihan warna finishing & jok'],
  },
  {
    slug: 'meja-tv-led',
    name: 'Meja TV',
    title: 'Meja TV untuk ruang keluarga',
    text: 'Meja TV jati dengan rak dan laci, bisa dibuat sesuai lebar dinding dan ukuran TV Anda.',
    points: ['Ukuran mengikuti ruangan', 'Kombinasi rotan atau polos'],
  },
  {
    slug: 'rottan',
    name: 'Rotan',
    title: 'Sentuhan anyaman rotan',
    text: 'Furniture jati kombinasi anyaman rotan yang ringan dipandang dan memberi kesan hangat di ruangan.',
    points: ['Rotan alami atau sintetis', 'Untuk kursi, nakas, bufet, dan dipan'],
  },
  {
    slug: 'stok',
    name: 'Stok',
    title: 'Stok siap',
    text: 'Contoh produk stok di workshop. Tanyakan ketersediaan terbaru lewat WhatsApp.',
    points: ['Ketersediaan berubah-ubah, tanyakan dulu'],
  },
];

const withItems = (st: Story) => ({ ...st, items: highlights[st.slug]?.items ?? [] });

/** Galeri produksi: progres, packing, pengiriman */
export const workshop = ['progres', 'packing', 'shipping'].map((k) => stories.find((x) => x.slug === k)!).map(withItems).filter((s) => s.items.length);

/** Sorotan lainnya */
export const sorotan = stories
  .filter((st) => !['progres', 'packing', 'shipping'].includes(st.slug))
  .map(withItems)
  .filter((st) => st.items.length);

/** Testimoni & bukti pembayaran dari sorotan Instagram (dipublikasikan sendiri oleh De Living Furniture) */
export const testimoni: HighlightItem[] = [...(highlights.testi?.items ?? []), ...(highlights.payment?.items ?? [])];

export const usaha = [
  { icon: 'home', title: 'Rumah & villa', text: 'Set meja makan, sofa, dipan, hingga lemari untuk hunian.' },
  { icon: 'cafe', title: 'Cafe & resto', text: 'Kursi dan meja dalam jumlah banyak dengan model seragam.' },
  { icon: 'hotel', title: 'Hotel', text: 'Furniture kamar dan lobi sesuai konsep interior.' },
  { icon: 'desain', title: 'Desain sendiri', text: 'Kirim foto atau gambar referensi, kami buatkan.' },
] as const;

export const steps = [
  { title: 'Kirim referensi', text: 'Pilih model dari koleksi atau kirim foto/desain furniture yang Anda inginkan.' },
  { title: 'Konsultasi gratis', text: 'Diskusikan ukuran, warna finishing, dan cover busa lewat WhatsApp.' },
  { title: 'Produksi', text: 'Dikerjakan dari kayu jati oleh pengrajin di Jepara, progres bisa dipantau.' },
  { title: 'Packing', text: 'Produk dicek lalu dikemas dengan pelindung.' },
  { title: 'Kirim', text: 'Dikirim ke alamat Anda, detail ekspedisi dibahas di awal.' },
] as const;

export const faqs = [
  {
    q: 'Apakah bisa custom desain, ukuran, dan warna?',
    a: 'Bisa. Kami melayani custom desain, ukuran, warna finishing, dan cover busa. Kirim foto atau referensi furniture yang Anda inginkan lewat WhatsApp.',
  },
  { q: 'Apakah konsultasinya berbayar?', a: 'Tidak. Konsultasi dan diskusi desain gratis lewat WhatsApp.' },
  {
    q: 'Bahan apa yang dipakai?',
    a: 'Sebagian besar produk memakai kayu jati, dikombinasikan dengan rotan alami atau sintetis, jok busa, marmer, atau stainless sesuai model.',
  },
  {
    q: 'Melayani pesanan untuk cafe, resto, atau hotel?',
    a: 'Ya. Kami melayani kebutuhan rumah, villa, cafe, resto, dan hotel, termasuk pesanan dalam jumlah banyak.',
  },
  {
    q: 'Berapa harga dan lama pengerjaan?',
    a: 'Tergantung model, ukuran, material, dan jumlah. Kirim model yang Anda inginkan lewat WhatsApp untuk mendapatkan penawaran.',
  },
  {
    q: 'Apakah ada garansi dan bisa kirim ke luar kota?',
    a: 'Ada garansi kerusakan dengan syarat & ketentuan yang berlaku. Pengiriman dari Jepara ke berbagai kota; detail ekspedisi dan promo ongkir yang sedang berjalan bisa ditanyakan lewat WhatsApp.',
  },
] as const;
