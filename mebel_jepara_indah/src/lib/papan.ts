// Rancangan meja yang dipakai bersama oleh studio 3D, denah ruangan, pesan WhatsApp, dan link rancangan.
export type Jenis = 'makan' | 'kopi' | 'bangku';
export type Tepi = 'alami' | 'lurus';
export type Kaki = 'papan' | 'bingkai' | 'silang' | 'kayu';
export type Duduk = 'kursi' | 'bangku' | 'kosong';
export type Jok = 'kayu' | 'rotan' | 'kain';
export type Sisi = 'p' | 'l' | 't';
export type Rancangan = {
  jenis: Jenis;
  p: number;
  l: number;
  t: number;
  tepi: Tepi;
  kaki: Kaki;
  duduk: Duduk;
  jok: Jok;
  warna: number;
  /** Nomor papan: menentukan lekuk tepi dan serat */
  papan: number;
};

export const jenisMeja: Record<
  Jenis,
  { label: string; sebut: string; awal: Partial<Rancangan>; batas: Record<Sisi, [number, number]> }
> = {
  makan: {
    label: 'Meja makan',
    sebut: 'meja makan',
    awal: { p: 220, l: 90, t: 75, kaki: 'papan', duduk: 'kursi' },
    batas: { p: [120, 320], l: [70, 120], t: [70, 90] },
  },
  kopi: {
    label: 'Meja kopi',
    sebut: 'meja kopi',
    awal: { p: 90, l: 80, t: 40, kaki: 'bingkai', duduk: 'kosong', tepi: 'alami' },
    batas: { p: [60, 140], l: [50, 100], t: [30, 55] },
  },
  bangku: {
    label: 'Bangku',
    sebut: 'bangku panjang',
    awal: { p: 160, l: 38, t: 45, kaki: 'papan', duduk: 'kosong' },
    batas: { p: [80, 260], l: [30, 50], t: [40, 55] },
  },
};

export const warnaKayu = [
  { nama: 'natural', hex: '#ffffff', contoh: '#a07a55' },
  { nama: 'cokelat madu', hex: '#dcb48f', contoh: '#99623a' },
  { nama: 'walnut', hex: '#9d8474', contoh: '#654a39' },
  { nama: 'hitam', hex: '#544b48', contoh: '#352e2b' },
] as const;

export const pilihanKaki: { id: Kaki; label: string; sebut: string }[] = [
  { id: 'papan', label: 'Papan', sebut: 'kaki papan kayu' },
  { id: 'bingkai', label: 'Besi kotak', sebut: 'kaki besi kotak' },
  { id: 'silang', label: 'Besi silang', sebut: 'kaki besi silang' },
  { id: 'kayu', label: 'Kayu bulat', sebut: 'empat kaki kayu' },
];
export const pilihanDuduk: { id: Duduk; label: string }[] = [
  { id: 'kursi', label: 'Kursi' },
  { id: 'bangku', label: 'Kursi + bangku' },
  { id: 'kosong', label: 'Meja saja' },
];
export const pilihanJok: { id: Jok; label: string; sebut: string }[] = [
  { id: 'kain', label: 'Jok kain', sebut: 'jok kain' },
  { id: 'rotan', label: 'Rotan', sebut: 'sandaran rotan' },
  { id: 'kayu', label: 'Kayu', sebut: 'dudukan kayu' },
];

export const awal: Rancangan = {
  jenis: 'makan',
  p: 220,
  l: 90,
  t: 75,
  tepi: 'alami',
  kaki: 'papan',
  duduk: 'kursi',
  jok: 'kain',
  warna: 0,
  papan: 3,
};

/** Kursi per sisi panjang, kira-kira 60 cm untuk tiap orang */
export const perSisi = (r: Rancangan) =>
  r.jenis === 'makan' && r.duduk !== 'kosong' ? Math.floor((r.p - 24) / 62) : 0;

export function acak(seed: number) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Garis tepi papan di posisi u (0..1): [belakang, depan] dalam cm dari tengah */
export function garisTepi(r: Pick<Rancangan, 'jenis' | 'l' | 'tepi' | 'papan'>) {
  const f = acak(r.papan + 11);
  const fase = Array.from({ length: 6 }, () => f() * 6.283);
  const lekuk = (s: number, u: number) =>
    0.56 * Math.sin(u * 5.2 + fase[s]!) +
    0.3 * Math.sin(u * 12.4 + fase[s + 2]!) +
    0.14 * Math.sin(u * 31 + fase[s + 4]!);
  const h = r.l / 2;
  return (u: number): [number, number] => {
    if (r.jenis === 'kopi') {
      const n = r.tepi === 'alami' ? 2.2 : 2;
      const w = h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), n)), 1 / n);
      if (r.tepi === 'lurus') return [-w, w];
      return [-w * (0.86 + 0.14 * lekuk(0, u)), w * (0.86 + 0.14 * lekuk(1, u))];
    }
    if (r.tepi === 'lurus') return [-h, h];
    const a = Math.min(6.5, r.l * 0.075);
    return [-h + a * (1 + lekuk(0, u)), h - a * (1 + lekuk(1, u))];
  };
}

const ukuranTeks = (r: Rancangan) => `${r.p} x ${r.l} x ${r.t} cm`;
export function ringkas(r: Rancangan) {
  const n = perSisi(r);
  return {
    ukuran: ukuranTeks(r),
    orang: n * 2,
    kursi:
      r.duduk === 'bangku' && n
        ? `${n} kursi dan 1 bangku panjang`
        : n
          ? `${n * 2} kursi`
          : 'tanpa kursi',
  };
}

const daftar = {
  jenis: ['makan', 'kopi', 'bangku'],
  tepi: ['alami', 'lurus'],
  kaki: ['papan', 'bingkai', 'silang', 'kayu'],
  duduk: ['kursi', 'bangku', 'kosong'],
  jok: ['kayu', 'rotan', 'kain'],
} as const;

/** Rancangan <-> teks pendek di alamat: #meja=makan-220-90-75-alami-papan-kursi-kain-0-3 */
export const keKode = (r: Rancangan) =>
  [r.jenis, r.p, r.l, r.t, r.tepi, r.kaki, r.duduk, r.jok, r.warna, r.papan].join('-');
export function dariKode(kode: string): Rancangan | null {
  const [jenis, p, l, t, tepi, kaki, duduk, jok, warna, papan, lebih] = kode.split('-');
  const ada = <T extends string>(d: readonly T[], x?: string): x is T => d.includes(x as T);
  if (
    lebih !== undefined ||
    !ada(daftar.jenis, jenis) ||
    !ada(daftar.tepi, tepi) ||
    !ada(daftar.kaki, kaki) ||
    !ada(daftar.duduk, duduk) ||
    !ada(daftar.jok, jok)
  )
    return null;
  const b = jenisMeja[jenis].batas;
  const [np, nl, nt, nw, ns] = [p, l, t, warna, papan].map(Number) as [
    number,
    number,
    number,
    number,
    number,
  ];
  if (![np, nl, nt, nw, ns].every(Number.isInteger) || !warnaKayu[nw] || ns < 0 || ns > 999)
    return null;
  const jepit = (v: number, [a, z]: [number, number]) => Math.min(z, Math.max(a, v));
  return {
    jenis,
    p: jepit(np, b.p),
    l: jepit(nl, b.l),
    t: jepit(nt, b.t),
    tepi,
    kaki,
    duduk: jenis === 'makan' ? duduk : 'kosong',
    jok,
    warna: nw,
    papan: ns,
  };
}
