// Pilihan bufet 3D di Beranda. Setiap model punya contoh nyata di katalog.
export type MukaId = 'rotan' | 'bulat' | 'kayu';
export type KayuId = 'natural' | 'cokelat' | 'tua' | 'duco';
export type Bufet = {
  /** cm */
  lebar: number;
  pintu: 2 | 4;
  laci: 0 | 3 | 6;
  muka: MukaId;
  kayu: KayuId;
  /** Tampil seruangan dengan sofa rancangan pengunjung */
  bareng: boolean;
};
export const bufetAwal: Bufet = {
  lebar: 180,
  pintu: 2,
  laci: 3,
  muka: 'rotan',
  kayu: 'cokelat',
  bareng: false,
};
export const muka: readonly { id: MukaId; nama: string; contoh: string }[] = [
  { id: 'rotan', nama: 'Rotan', contoh: 'bufet-retro-rotan' },
  { id: 'bulat', nama: 'Rotan bulat', contoh: 'bufet-retro-bulat' },
  { id: 'kayu', nama: 'Kayu polos', contoh: 'bufet-minimalis-200' },
];
/** `muka` = warna pintu dan laci kalau berbeda dari badannya */
export const kayu: readonly { id: KayuId; nama: string; hex: string; muka?: string }[] = [
  { id: 'natural', nama: 'Natural', hex: '#c08a4e' },
  { id: 'cokelat', nama: 'Cokelat jati', hex: '#94552b' },
  { id: 'tua', nama: 'Cokelat tua', hex: '#4f2d1c' },
  { id: 'duco', nama: 'Duco putih', hex: '#94552b', muka: '#ece7da' },
];
export const cariMuka = (id: string) => muka.find((x) => x.id === id);
export const cariKayu = (id: string) => kayu.find((x) => x.id === id);

export const LEBAR_MAKS = 240;
/** Tiap kolom pintu atau laci minimal 36 cm */
export const lebarMin = (b: Pick<Bufet, 'pintu' | 'laci'>) =>
  Math.max(120, Math.ceil(((b.pintu + b.laci / 3) * 36) / 5) * 5);

export const tahapBufet = [
  { nama: 'Rangka', ket: 'Badan dan sekat jati disatukan dulu.' },
  { nama: 'Pintu', ket: 'Pintu dan laci dipasang satu per satu.' },
  { nama: 'Finishing', ket: 'Kayunya diberi warna pilihan Anda.' },
  { nama: 'Di rumah', ket: 'Tekan pintu atau lacinya untuk membuka.' },
] as const;

/** Isi link pilihan: #bufet=180.2.3.rotan.cokelat.350, ditambah &sofa=... kalau seruangan */
export const tulisBufet = (b: Bufet, dinding: number) =>
  `#bufet=${b.lebar}.${b.pintu}.${b.laci}.${b.muka}.${b.kayu}.${dinding}`;
export function bacaBufet(hash: string): { bufet: Bufet; dinding: number } | null {
  const [, l, p, c, m, k, d] =
    hash.match(/^#bufet=(\d{3})\.([24])\.([036])\.(\w+)\.(\w+)\.(\d{3})(?:&|$)/) ?? [];
  const a = cariMuka(m ?? '');
  const w = cariKayu(k ?? '');
  if (!a || !w) return null;
  const pintu = Number(p) as Bufet['pintu'];
  const laci = Number(c) as Bufet['laci'];
  return {
    bufet: {
      lebar: Math.min(LEBAR_MAKS, Math.max(lebarMin({ pintu, laci }), Number(l))),
      pintu,
      laci,
      muka: a.id,
      kayu: w.id,
      bareng: hash.includes('&sofa='),
    },
    dinding: Math.min(500, Math.max(150, Number(d))),
  };
}
