// Pilihan ruang dan warna untuk panggung 3D di Beranda. Kode HPL diambil dari caption & slide Instagram @amartha_interior;
// warna di layar adalah pendekatan dari fotonya. TODO: minta pemilik mencocokkan dengan katalog HPL.
export type RuangId = 'dapur' | 'tv' | 'wardrobe';
export type Slot = 'satu' | 'dua';

export type Hpl = { id: string; nama: string; kode?: string; warna: string; serat?: string };
/** `serat` = warna garis serat kayu; tanpa serat berarti warna polos */
export const hpl: readonly Hpl[] = [
  { id: 'oak', nama: 'Serat kayu terang', kode: 'TH 5032 NT', warna: '#c9a67c', serat: '#8d6842' },
  { id: 'jati', nama: 'Kunstcak Gloss', kode: 'TH 178 GL', warna: '#b9794b', serat: '#7a4524' },
  { id: 'summer', nama: 'Summer Land Oak', kode: 'TH 993 NT', warna: '#6d5647', serat: '#3f2f26' },
  { id: 'gelap', nama: 'Kayu gelap', kode: 'TH 884 J', warna: '#4b3027', serat: '#28170f' },
  { id: 'putih', nama: 'Putih doff', warna: '#eceae4' },
  { id: 'abu', nama: 'Abu muda', kode: 'TH 014 D', warna: '#a3a5a1' },
  { id: 'biru', nama: 'Biru abu', warna: '#6d8090' },
  { id: 'pinus', nama: 'Hijau pinus', warna: '#3d5a4b' },
];

export type Ruang = {
  id: RuangId;
  nama: string;
  /** Proyek asli yang tata letaknya ditiru */
  proyek: string;
  sumber: string;
  slot: Record<Slot, string>;
  awal: Record<Slot, string>;
};
export const ruang: readonly Ruang[] = [
  {
    id: 'dapur',
    nama: 'Dapur',
    proyek: 'ic-house-dapur',
    sumber: 'Mr. Ic House, Surabaya',
    slot: { satu: 'Kabinet atas', dua: 'Kabinet bawah' },
    awal: { satu: 'putih', dua: 'oak' },
  },
  {
    id: 'tv',
    nama: 'Backdrop TV',
    proyek: 'l-house-kamar',
    sumber: 'L-House, Malang',
    slot: { satu: 'Panel dinding', dua: 'Ambalan & meja' },
    awal: { satu: 'abu', dua: 'oak' },
  },
  {
    id: 'wardrobe',
    nama: 'Wardrobe',
    proyek: 'l-house-wardrobe',
    sumber: 'L-House, Malang',
    slot: { satu: 'Panel pintu', dua: 'Bingkai' },
    awal: { satu: 'abu', dua: 'putih' },
  },
];

export const cariHpl = (id: string) => hpl.find((h) => h.id === id) ?? hpl[0]!;
export const cariRuang = (id: string) => ruang.find((r) => r.id === id) ?? ruang[0]!;
export const namaHpl = (id: string) => {
  const h = cariHpl(id);
  return h.kode ? `${h.nama} (${h.kode})` : h.nama;
};
