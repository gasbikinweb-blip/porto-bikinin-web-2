// Pilihan sofa 3D di Beranda. Setiap model dan warna punya contoh nyata di katalog.
export type ModelId = 'lurus' | 'selonjor' | 'sudut' | 'tunggal';
export type LenganId = 'bulat' | 'kotak' | 'kayu';
export type KainId = 'abu' | 'krem' | 'mocca' | 'zaitun' | 'bata' | 'navy' | 'emerald' | 'arang';
export type SisiId = 'kiri' | 'kanan';

export const model: readonly {
  id: ModelId;
  nama: string;
  contoh: string;
  min: number;
  max: number;
  awal: number;
}[] = [
  { id: 'lurus', nama: 'Lurus', contoh: 'sofa-custom-cokelat', min: 140, max: 280, awal: 210 },
  { id: 'selonjor', nama: 'Selonjor', contoh: 'sofa-selonjor-krem', min: 200, max: 320, awal: 260 },
  { id: 'sudut', nama: 'Sudut', contoh: 'sofa-sudut-bata', min: 220, max: 340, awal: 270 },
  { id: 'tunggal', nama: 'Tunggal', contoh: 'kursi-teras-single', min: 75, max: 120, awal: 95 },
];
export const lengan: readonly { id: LenganId; nama: string }[] = [
  { id: 'bulat', nama: 'Bulat' },
  { id: 'kotak', nama: 'Kotak' },
  { id: 'kayu', nama: 'Kayu rotan' },
];
/** kilap = kain bludru yang memantulkan cahaya di tepinya */
export const kain: readonly { id: KainId; nama: string; hex: string; kilap: number }[] = [
  { id: 'abu', nama: 'Abu', hex: '#8d9294', kilap: 0.25 },
  { id: 'krem', nama: 'Krem', hex: '#cdbfa8', kilap: 0.25 },
  { id: 'mocca', nama: 'Mocca', hex: '#b08562', kilap: 0.35 },
  { id: 'zaitun', nama: 'Zaitun', hex: '#7d7b4e', kilap: 0.3 },
  { id: 'bata', nama: 'Bata', hex: '#b0532f', kilap: 0.9 },
  { id: 'navy', nama: 'Navy', hex: '#24326e', kilap: 1 },
  { id: 'emerald', nama: 'Emerald', hex: '#14634b', kilap: 0.9 },
  { id: 'arang', nama: 'Arang', hex: '#45474a', kilap: 0.3 },
];
export const dindingBatas = { min: 150, max: 500 } as const;

export type Sofa = {
  model: ModelId;
  lengan: LenganId;
  kain: KainId;
  /** cm */
  lebar: number;
  sisi: SisiId;
  /** Lebar dinding di rumah pengunjung, cm */
  dinding: number;
};
export const sofaAwal: Sofa = {
  model: 'selonjor',
  lengan: 'bulat',
  kain: 'bata',
  lebar: 260,
  sisi: 'kanan',
  dinding: 350,
};

export const tahapan = [
  { nama: 'Rangka', ket: 'Rangka kayu dan karet penyangga dipasang dulu.' },
  { nama: 'Busa', ket: 'Busa ditumpuk di dudukan, sandaran, dan lengan.' },
  { nama: 'Kain', ket: 'Kain pilihan Anda ditarik dan dijahit rapat.' },
  { nama: 'Di rumah', ket: 'Tekan dudukannya untuk mencoba empuknya.' },
] as const;

export const cariModel = (id: string) => model.find((m) => m.id === id);
export const cariLengan = (id: string) => lengan.find((m) => m.id === id);
export const cariKain = (id: string) => kain.find((m) => m.id === id);
export const bersisi = (id: ModelId) => id === 'selonjor' || id === 'sudut';

const jepit = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** Isi link pilihan: #sofa=selonjor.bulat.bata.260.kanan.350 */
export const tulisSofa = (s: Sofa) =>
  `#sofa=${s.model}.${s.lengan}.${s.kain}.${s.lebar}.${s.sisi}.${s.dinding}`;
export function bacaSofa(hash: string): Sofa | null {
  const [, m, l, k, w, s, d] =
    hash.match(/[#&]sofa=(\w+)\.(\w+)\.(\w+)\.(\d{2,3})\.(kiri|kanan)\.(\d{3})$/) ?? [];
  const a = cariModel(m ?? '');
  const b = cariLengan(l ?? '');
  const c = cariKain(k ?? '');
  if (!a || !b || !c) return null;
  return {
    model: a.id,
    lengan: b.id,
    kain: c.id,
    lebar: jepit(Number(w), a.min, a.max),
    sisi: s === 'kiri' ? 'kiri' : 'kanan',
    dinding: jepit(Number(d), dindingBatas.min, dindingBatas.max),
  };
}
