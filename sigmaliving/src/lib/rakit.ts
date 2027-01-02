// Isi pilihan ruang 3D di Beranda (tanpa three.js). Tiap ruang meniru satu proyek Sigma Living yang sudah jadi.
export type JenisRuang = 'tv' | 'kamar' | 'dapur';
/** Ukuran ruang dalam desimeter (44 = 4,4 m) */
export type Ukuran = { lebar: number; panjang: number; tinggi: number };
export type Pilihan = { panel: number; plafon: number; lampu: number } & Ukuran;

export const batasUkuran = {
  lebar: { label: 'Lebar', min: 30, max: 60, awal: 44 },
  panjang: { label: 'Panjang', min: 24, max: 45, awal: 30 },
  tinggi: { label: 'Tinggi', min: 26, max: 34, awal: 28 },
} as const;
export const kunciUkuran = ['lebar', 'panjang', 'tinggi'] as const;
const ukuranAwal: Ukuran = { lebar: 44, panjang: 30, tinggi: 28 };
/** 44 -> "4,4" */
export const meter = (dm: number) => String(dm / 10).replace('.', ',');

export const ruangRakit: Record<JenisRuang, { label: string; slug: string; awal: Pilihan }> = {
  tv: {
    label: 'Ruang TV',
    slug: 'backdrop-tv-led',
    awal: { panel: 0, plafon: 1, lampu: 0, ...ukuranAwal },
  },
  kamar: {
    label: 'Kamar',
    slug: 'kamar-japandi',
    awal: { panel: 1, plafon: 1, lampu: 0, ...ukuranAwal },
  },
  dapur: {
    label: 'Dapur',
    slug: 'dapur-l-abu',
    awal: { panel: 1, plafon: 0, lampu: 0, ...ukuranAwal },
  },
};

export const tahapRakit = [
  { nama: 'Bata', teks: 'Dinding masih bata, lantai masih semen.' },
  { nama: 'Plester', teks: 'Dinding dihaluskan dan lantai dipasang.' },
  { nama: 'Plafon', teks: 'Rangka hollow besi ditutup plafon, lampu tanam dipasang.' },
  { nama: 'Panel', teks: 'Panel dinding, kisi, dan garis lampu menyala.' },
  { nama: 'Furnitur', teks: 'Furnitur custom masuk. Ruang siap dipakai.' },
] as const;

/** Warna diambil dari foto proyek: backdrop TV, kamar japandi, Puskesmas Jenu, powder room */
export const panelRakit = [
  { nama: 'Kayu gelap', hex: '#5b4134' },
  { nama: 'Kayu terang', hex: '#cfa574' },
  { nama: 'Cokelat merah', hex: '#74301f' },
  { nama: 'Abu krem', hex: '#c3bab0' },
] as const;
export const plafonRakit = ['PVC motif kayu', 'Putih bertingkat'] as const;
export const lampuRakit = ['Hangat', 'Putih'] as const;

/** Pilihan pengunjung <-> alamat: /#rakit=tv.0.1.0.44x30x28, supaya pemilik membuka ruang yang sama dari WhatsApp */
export const keKode = (j: JenisRuang, p: Pilihan) =>
  [j, p.panel, p.plafon, p.lampu, `${p.lebar}x${p.panjang}x${p.tinggi}`].join('.');
export function dariKode(kode: string): { jenis: JenisRuang; pilihan: Pilihan } | null {
  const m = kode.match(/^([a-z]+)\.(\d)\.(\d)\.(\d)(?:\.(\d\d)x(\d\d)x(\d\d))?$/);
  if (!m || !Object.hasOwn(ruangRakit, m[1]!)) return null;
  const [panel, plafon, lampu] = [Number(m[2]), Number(m[3]), Number(m[4])];
  if (!panelRakit[panel] || !plafonRakit[plafon] || !lampuRakit[lampu]) return null;
  const ukuran = { ...ukuranAwal };
  kunciUkuran.forEach((k, i) => {
    const { min, max, awal } = batasUkuran[k];
    ukuran[k] = Math.min(max, Math.max(min, Number(m[5 + i] ?? awal)));
  });
  return { jenis: m[1] as JenisRuang, pilihan: { panel, plafon, lampu, ...ukuran } };
}

/** Proyek yang jenis ruangnya ada di 3D: dibuka dengan warna yang paling dekat dengan fotonya */
export const rakitProyek: Record<string, string> = {
  'backdrop-tv-led': 'tv.0.1.0',
  'ruang-keluarga-tinggi': 'tv.0.1.0.50x35x34',
  'wallpanel-puskesmas': 'tv.2.1.0',
  'kamar-japandi': 'kamar.1.1.0',
  'kamar-marmer-kayu': 'kamar.0.1.0',
  'kamar-astronaut': 'kamar.3.1.1',
  'dapur-l-abu': 'dapur.1.0.0',
  'dapur-klasik': 'dapur.3.1.0',
};
