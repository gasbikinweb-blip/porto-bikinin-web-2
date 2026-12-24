// Rancangan kabinet yang dipakai bersama oleh studio 3D, pesan WhatsApp, dan link rancangan. Satuan sentimeter.
export type Jenis = 'tv' | 'bufet' | 'nakas' | 'lemari';
export type Muka = 'rotan' | 'kisi' | 'salur' | 'polos' | 'laci' | 'rak';
export type Kaki = 'miring' | 'lurus' | 'kotak';
export type Sisi = 'p' | 'l' | 't';
export type Rancangan = {
  jenis: Jenis;
  p: number;
  l: number;
  t: number;
  /** Isi tiap kolom dari kiri ke kanan */
  muka: Muka[];
  kaki: Kaki;
  warna: number;
  dinding: number;
  /** Ukuran TV di atasnya dalam inci, 0 = tanpa TV */
  tv: number;
};

export const jenisKabinet: Record<
  Jenis,
  {
    label: string;
    sebut: string;
    batas: Record<Sisi, [number, number]>;
    awal: Pick<Rancangan, 'p' | 'l' | 't' | 'muka' | 'tv'>;
  }
> = {
  tv: {
    label: 'Meja TV',
    sebut: 'meja TV',
    batas: { p: [100, 240], l: [35, 50], t: [40, 70] },
    awal: { p: 180, l: 40, t: 55, muka: ['rotan', 'laci', 'rotan'], tv: 0 },
  },
  bufet: {
    label: 'Bufet',
    sebut: 'bufet',
    batas: { p: [80, 220], l: [35, 55], t: [70, 110] },
    awal: { p: 150, l: 40, t: 85, muka: ['rotan', 'laci', 'rotan'], tv: 0 },
  },
  nakas: {
    label: 'Nakas',
    sebut: 'nakas',
    batas: { p: [35, 80], l: [30, 50], t: [40, 75] },
    awal: { p: 45, l: 40, t: 60, muka: ['laci'], tv: 0 },
  },
  lemari: {
    label: 'Lemari',
    sebut: 'lemari',
    batas: { p: [50, 180], l: [35, 60], t: [140, 210] },
    awal: { p: 110, l: 45, t: 180, muka: ['kisi', 'kisi'], tv: 0 },
  },
};

export const pilihanMuka: { id: Muka; label: string; sebut: string }[] = [
  { id: 'rotan', label: 'Rotan', sebut: 'pintu rotan' },
  { id: 'kisi', label: 'Kisi', sebut: 'pintu kisi' },
  { id: 'salur', label: 'Salur', sebut: 'pintu salur' },
  { id: 'polos', label: 'Polos', sebut: 'pintu polos' },
  { id: 'laci', label: 'Laci', sebut: 'laci' },
  { id: 'rak', label: 'Rak', sebut: 'rak terbuka' },
];
export const pilihanKaki: { id: Kaki; label: string; sebut: string }[] = [
  { id: 'miring', label: 'Miring', sebut: 'kaki miring' },
  { id: 'lurus', label: 'Lurus', sebut: 'kaki lurus' },
  { id: 'kotak', label: 'Alas', sebut: 'alas kotak' },
];
/** Nama finishing dari caption Instagram */
export const warnaKayu = [
  { nama: 'natural', hex: '#c89a64' },
  { nama: 'salak brown', hex: '#9a5c33' },
  { nama: 'walnut', hex: '#5d3a26' },
  { nama: 'black doff', hex: '#322e2b' },
] as const;
/** Sudut dinding dua warna seperti di foto studionya: [kiri, kanan] */
export const warnaDinding = [
  { nama: 'hijau', kiri: '#f0f0ec', kanan: '#2d6b55' },
  { nama: 'biru tua', kiri: '#eceff0', kanan: '#34466a' },
  { nama: 'biru langit', kiri: '#f0f2f1', kanan: '#9cc7dc' },
  { nama: 'abu muda', kiri: '#efefec', kanan: '#c3c6c2' },
] as const;
export const ukuranTv = [43, 55, 65, 75] as const;
/** Lebar TV 16:9 dalam cm, tanpa bingkai */
export const lebarTv = (inci: number) => Math.round(inci * 2.54 * 0.8716);

export const awal: Rancangan = {
  jenis: 'tv',
  ...jenisKabinet.tv.awal,
  kaki: 'miring',
  warna: 0,
  dinding: 0,
};

/** Kolom paling sempit 30 cm, paling lebar 80 cm, paling banyak 5 */
export const batasKolom = (p: number): [number, number] => [
  Math.max(1, Math.ceil(p / 80)),
  Math.max(1, Math.min(5, Math.floor(p / 30))),
];
export function rapikan(r: Rancangan): Rancangan {
  const [a, z] = batasKolom(r.p);
  let muka = r.muka.slice(0, z);
  while (muka.length < a) muka = [...muka, muka.at(-1) ?? 'rotan'];
  return muka.length === r.muka.length ? r : { ...r, muka };
}

/** Tinggi kaki dan jumlah laci per kolom */
export const tinggiKaki = (r: Pick<Rancangan, 'kaki' | 't'>) =>
  r.kaki === 'kotak' ? 7 : Math.min(18, Math.round(r.t * 0.26));
export const jumlahLaci = (r: Pick<Rancangan, 'kaki' | 't'>) =>
  Math.min(6, Math.max(2, Math.round((r.t - tinggiKaki(r)) / 21)));
/** Kolom lebar memakai dua daun pintu */
export const jumlahDaun = (r: Pick<Rancangan, 'p' | 'muka'>) => (r.p / r.muka.length > 62 ? 2 : 1);

export const ukuranTeks = (r: Rancangan) => `${r.p} x ${r.l} x ${r.t} cm`;
/** "2 pintu rotan, 3 laci, 1 rak terbuka" */
export function isiTeks(r: Rancangan) {
  return pilihanMuka
    .map(({ id, sebut }) => {
      const kolom = r.muka.filter((m) => m === id).length;
      const n = kolom * (id === 'laci' ? jumlahLaci(r) : id === 'rak' ? 1 : jumlahDaun(r));
      return n ? `${n} ${sebut}` : '';
    })
    .filter(Boolean)
    .join(', ');
}

/** Rancangan <-> teks pendek di alamat: #kabinet=tv-180-40-55-rotan.laci.rotan-miring-0-0-0 */
export const keKode = (r: Rancangan) =>
  [r.jenis, r.p, r.l, r.t, r.muka.join('.'), r.kaki, r.warna, r.dinding, r.tv].join('-');
export function dariKode(kode: string): Rancangan | null {
  const b = kode.split('-');
  if (b.length !== 9) return null;
  const [jenis, p, l, t, isi, kaki, warna, dinding, tv] = b as [
    Jenis,
    string,
    string,
    string,
    string,
    Kaki,
    string,
    string,
    string,
  ];
  const muka = isi.split('.') as Muka[];
  if (
    !Object.hasOwn(jenisKabinet, jenis) ||
    !pilihanKaki.some((k) => k.id === kaki) ||
    muka.length > 5 ||
    !muka.every((m) => pilihanMuka.some((x) => x.id === m))
  )
    return null;
  const angka = [p, l, t, warna, dinding, tv].map(Number);
  if (!angka.every(Number.isInteger)) return null;
  const [np, nl, nt, nw, nd, nv] = angka as [number, number, number, number, number, number];
  if (!warnaKayu[nw] || !warnaDinding[nd]) return null;
  const k = jenisKabinet[jenis].batas;
  const jepit = (v: number, [a, z]: [number, number]) => Math.min(z, Math.max(a, v));
  return rapikan({
    jenis,
    p: jepit(np, k.p),
    l: jepit(nl, k.l),
    t: jepit(nt, k.t),
    muka,
    kaki,
    warna: nw,
    dinding: nd,
    tv: jenis === 'tv' && (ukuranTv as readonly number[]).includes(nv) ? nv : 0,
  });
}
