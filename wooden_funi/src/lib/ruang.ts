// Perancang ruangan: ukuran ruang, barang di dalamnya, cek muat, dan kode link. Tanpa 3D, supaya mudah diuji.
// Satuan sentimeter. x = 0 di dinding kiri, z = 0 di dinding belakang; x dan z barang adalah titik tengahnya.
export type JenisRuang = 'makan' | 'kamar' | 'keluarga';
export type Jenis =
  | 'makan'
  | 'dipan'
  | 'nakas'
  | 'lemari'
  | 'bufet'
  | 'tv'
  | 'sofa'
  | 'santai'
  | 'mejatamu'
  | 'kerja';
/** 0 = punggung ke dinding belakang, 1 = ke dinding kiri, 2 = ke depan, 3 = ke dinding kanan */
export type Arah = 0 | 1 | 2 | 3;
export type Barang = {
  id: number;
  jenis: Jenis;
  p: number;
  l: number;
  t: number;
  x: number;
  z: number;
  arah: Arah;
  /** Meja makan */
  kursi: number;
  /** Meja makan dan meja tamu: bundar, l = p */
  bulat: boolean;
  /** Sofa bentuk L */
  sudut: boolean;
};
export type Ruang = { jenis: JenisRuang; p: number; l: number; warna: number; barang: Barang[] };
type Kotak = { x0: number; z0: number; x1: number; z1: number };

export const batasRuang: [number, number] = [200, 800];
export const MAKS_BARANG = 10;

export const infoRuang: Record<JenisRuang, { label: string; pilihan: Jenis[] }> = {
  makan: { label: 'Ruang makan', pilihan: ['makan', 'bufet', 'lemari', 'santai'] },
  kamar: { label: 'Kamar tidur', pilihan: ['dipan', 'nakas', 'lemari', 'kerja', 'tv', 'santai'] },
  keluarga: {
    label: 'Ruang keluarga',
    pilihan: ['sofa', 'mejatamu', 'tv', 'santai', 'bufet', 'makan'],
  },
};

type Info = {
  label: string;
  /** Nama tiap sisi di panel */
  sisi: [string, string, string];
  p: [number, number];
  l: [number, number];
  t: [number, number];
  awal: [number, number, number];
  /** Kategori di Koleksi */
  kategori: 'makan' | 'tidur' | 'simpan' | 'tamu' | 'meja';
};
const PLT: Info['sisi'] = ['Panjang', 'Dalam', 'Tinggi'];
export const infoBarang: Record<Jenis, Info> = {
  makan: {
    label: 'Meja makan',
    sisi: ['Panjang', 'Lebar', 'Tinggi'],
    p: [80, 260],
    l: [70, 120],
    t: [72, 80],
    awal: [180, 90, 75],
    kategori: 'makan',
  },
  dipan: {
    label: 'Dipan',
    sisi: ['Lebar', 'Panjang', 'Kepala'],
    p: [90, 200],
    l: [190, 220],
    t: [80, 140],
    awal: [160, 200, 110],
    kategori: 'tidur',
  },
  nakas: {
    label: 'Nakas',
    sisi: PLT,
    p: [35, 80],
    l: [30, 50],
    t: [40, 75],
    awal: [45, 40, 55],
    kategori: 'tidur',
  },
  lemari: {
    label: 'Lemari',
    sisi: PLT,
    p: [60, 240],
    l: [40, 65],
    t: [150, 220],
    awal: [120, 55, 200],
    kategori: 'simpan',
  },
  bufet: {
    label: 'Kabinet',
    sisi: PLT,
    p: [80, 220],
    l: [35, 55],
    t: [70, 120],
    awal: [140, 40, 85],
    kategori: 'simpan',
  },
  tv: {
    label: 'Meja TV',
    sisi: PLT,
    p: [100, 280],
    l: [35, 50],
    t: [40, 70],
    awal: [180, 40, 50],
    kategori: 'simpan',
  },
  sofa: {
    label: 'Sofa',
    sisi: PLT,
    p: [120, 320],
    l: [70, 110],
    t: [60, 95],
    awal: [210, 85, 75],
    kategori: 'tamu',
  },
  santai: {
    label: 'Kursi santai',
    sisi: ['Lebar', 'Dalam', 'Tinggi'],
    p: [55, 95],
    l: [55, 95],
    t: [60, 95],
    awal: [70, 70, 75],
    kategori: 'tamu',
  },
  mejatamu: {
    label: 'Meja tamu',
    sisi: ['Panjang', 'Lebar', 'Tinggi'],
    p: [45, 150],
    l: [40, 100],
    t: [30, 55],
    awal: [100, 55, 40],
    kategori: 'meja',
  },
  kerja: {
    label: 'Meja kerja',
    sisi: PLT,
    p: [80, 160],
    l: [40, 70],
    t: [72, 90],
    awal: [120, 50, 76],
    kategori: 'meja',
  },
};
/** Batas ukuran satu sisi; sofa L butuh sisi dalam yang lebih panjang */
export const batasSisi = (
  b: Pick<Barang, 'jenis' | 'sudut' | 'bulat'>,
  s: 'p' | 'l' | 't',
): readonly [number, number] =>
  s === 'l' && b.sudut
    ? ([120, 200] as const)
    : s === 'p' && b.bulat
      ? ([infoBarang[b.jenis].p[0], b.jenis === 'makan' ? 180 : 130] as const)
      : infoBarang[b.jenis][s];

/** Nama finishing dari caption Instagram */
export const warnaKayu = [
  { nama: 'bleaching', hex: '#dcbf95' },
  { nama: 'natural', hex: '#c08d55' },
  { nama: 'salak tua', hex: '#5a3226' },
  { nama: 'black doff', hex: '#35302e' },
] as const;

const jepit = (v: number, a: number, z: number) => Math.min(z, Math.max(a, v));

// ---------- Kursi meja makan ----------
/** Bagian kursi yang menonjol dari tepi meja saat dirapatkan */
export const KURSI = 28;
/** Jarak dari tepi meja supaya kursi bisa ditarik */
export const TARIK = 75;
export const LEBAR_KURSI = 55;
export const maksKursi = (b: Pick<Barang, 'p' | 'bulat'>) =>
  b.bulat ? Math.min(10, Math.floor((b.p * Math.PI) / 68)) : 2 * Math.floor(b.p / LEBAR_KURSI) + 2;
/** Kursi per sisi panjang, lalu di kepala meja */
export function susunKursi(b: Pick<Barang, 'p' | 'kursi'>): [number, number, number, number] {
  const sisi = Math.min(Math.floor(b.kursi / 2), Math.floor(b.p / LEBAR_KURSI));
  const sisa = b.kursi - sisi * 2;
  return [sisi, sisi, sisa > 0 ? 1 : 0, sisa > 1 ? 1 : 0];
}
/** Tebal bagian utama sofa L */
export const TEBAL_SOFA = 90;

/** Bidang lantai yang dipakai barang, relatif ke titik tengahnya sebelum diputar */
function jejakLokal(b: Barang): Kotak[] {
  const [a, c] = [b.p / 2, b.l / 2];
  if (b.jenis === 'makan' && b.kursi) {
    if (b.bulat) return [{ x0: -a - KURSI, z0: -a - KURSI, x1: a + KURSI, z1: a + KURSI }];
    const [blk, , kn, kr] = susunKursi(b);
    const z = blk ? KURSI : 0;
    return [{ x0: -a - (kr ? KURSI : 0), z0: -c - z, x1: a + (kn ? KURSI : 0), z1: c + z }];
  }
  if (b.jenis === 'kerja') return [{ x0: -a, z0: -c, x1: a, z1: c + 30 }];
  if (b.sudut)
    return [
      { x0: -a, z0: -c, x1: a, z1: -c + TEBAL_SOFA },
      { x0: a - TEBAL_SOFA, z0: -c, x1: a, z1: c },
    ];
  return [{ x0: -a, z0: -c, x1: a, z1: c }];
}
const putarTitik = (x: number, z: number, k: Arah): [number, number] =>
  k === 0 ? [x, z] : k === 1 ? [z, -x] : k === 2 ? [-x, -z] : [-z, x];
/** Bidang lantai barang di dalam ruang */
export const jejak = (b: Barang): Kotak[] =>
  jejakLokal(b).map((q) => {
    const [ax, az] = putarTitik(q.x0, q.z0, b.arah);
    const [cx, cz] = putarTitik(q.x1, q.z1, b.arah);
    return {
      x0: b.x + Math.min(ax, cx),
      z0: b.z + Math.min(az, cz),
      x1: b.x + Math.max(ax, cx),
      z1: b.z + Math.max(az, cz),
    };
  });
export const bingkai = (b: Barang): Kotak =>
  jejak(b).reduce((a, q) => ({
    x0: Math.min(a.x0, q.x0),
    z0: Math.min(a.z0, q.z0),
    x1: Math.max(a.x1, q.x1),
    z1: Math.max(a.z1, q.z1),
  }));

const tabrakan = (a: Barang, b: Barang) =>
  jejak(a).some((q) =>
    jejak(b).some(
      (r) => q.x0 < r.x1 - 0.5 && r.x0 < q.x1 - 0.5 && q.z0 < r.z1 - 0.5 && r.z0 < q.z1 - 0.5,
    ),
  );
const keluar = (r: Ruang, b: Barang) => {
  const q = bingkai(b);
  return q.x0 < -0.5 || q.z0 < -0.5 || q.x1 > r.p + 0.5 || q.z1 > r.l + 0.5;
};

/** Kembalikan ke dalam ruang; dekat dinding langsung menempel */
export function masukkan(r: Pick<Ruang, 'p' | 'l'>, b: Barang, tempel = 0): Barang {
  const q = bingkai(b);
  const geser = (a: number, z: number, maks: number) => {
    if (z - a > maks) return maks / 2 - (a + z) / 2; // tidak akan muat: taruh di tengah
    if (a < tempel) return -a;
    if (z > maks - tempel) return maks - z;
    return 0;
  };
  return { ...b, x: b.x + geser(q.x0, q.x1, r.p), z: b.z + geser(q.z0, q.z1, r.l) };
}

export type Celah = { cm: number; dari: [number, number]; ke: [number, number] };
/** Jarak kosong di empat sisi barang: [depan, kanan, belakang, kiri] menurut ruang */
export function celah(r: Ruang, b: Barang): [Celah, Celah, Celah, Celah] {
  const saya = jejak(b);
  const lain = r.barang.filter((o) => o.id !== b.id).flatMap(jejak);
  const cari = (sumbu: 'x' | 'z', maju: boolean): Celah => {
    let hasil: Celah | null = null;
    const [s0, s1, m0, m1] =
      sumbu === 'x' ? (['x0', 'x1', 'z0', 'z1'] as const) : (['z0', 'z1', 'x0', 'x1'] as const);
    const ujung = sumbu === 'x' ? r.p : r.l;
    for (const q of saya) {
      const tepi = maju ? q[s1] : q[s0];
      const calon = [{ batas: maju ? ujung : 0, a: q[m0], z: q[m1] }];
      for (const o of lain) {
        const [a, z] = [Math.max(q[m0], o[m0]), Math.min(q[m1], o[m1])];
        if (z - a < 1) continue;
        if (maju ? o[s0] >= tepi - 0.5 : o[s1] <= tepi + 0.5)
          calon.push({ batas: maju ? o[s0] : o[s1], a, z });
      }
      for (const c of calon) {
        const cm = Math.max(0, Math.round(maju ? c.batas - tepi : tepi - c.batas));
        if (hasil && hasil.cm <= cm) continue;
        const m = (c.a + c.z) / 2;
        hasil =
          sumbu === 'x'
            ? { cm, dari: [tepi, m], ke: [c.batas, m] }
            : { cm, dari: [m, tepi], ke: [m, c.batas] };
      }
    }
    return hasil!;
  };
  return [cari('z', true), cari('x', true), cari('z', false), cari('x', false)];
}
/** Sisi barang (0 depan, 1 kanan, 2 belakang, 3 kiri) menjadi sisi ruang */
const sisiRuang = (b: Barang, s: number) => (b.arah + s) % 4;

// ---------- Cek muat ----------
export type Masalah = { ids: number[]; berat: boolean; judul: string; teks: string };
const depanMin: Partial<Record<Jenis, [number, string]>> = {
  lemari: [60, 'supaya pintunya bisa dibuka'],
  bufet: [50, 'supaya pintunya bisa dibuka'],
  tv: [45, 'supaya lacinya bisa ditarik'],
  nakas: [30, 'supaya lacinya bisa ditarik'],
  sofa: [30, 'untuk kaki'],
  santai: [30, 'untuk kaki'],
  kerja: [40, 'untuk menarik kursinya'],
};
export function periksa(r: Ruang): Masalah[] {
  const m: Masalah[] = [];
  r.barang.forEach((b, i) => {
    const nama = infoBarang[b.jenis].label;
    if (keluar(r, b)) {
      m.push({
        ids: [b.id],
        berat: true,
        judul: `${nama} tidak muat`,
        teks: `Ruangnya terlalu kecil. Kecilkan ${nama.toLowerCase()} atau coba putar.`,
      });
      return;
    }
    for (const o of r.barang.slice(i + 1))
      if (tabrakan(b, o))
        m.push({
          ids: [b.id, o.id],
          berat: true,
          judul: `${nama} dan ${infoBarang[o.jenis].label.toLowerCase()} bertumpuk`,
          teks: 'Geser salah satunya, atau kecilkan ukurannya.',
        });
  });
  if (m.length) return m;
  for (const b of r.barang) {
    const nama = infoBarang[b.jenis].label;
    const c = celah(r, b);
    const kurang = (judul: string, teks: string) =>
      m.push({ ids: [b.id], berat: false, judul, teks });
    if (b.jenis === 'makan' && b.kursi) {
      const [blk, dpn, kn, kr] = susunKursi(b);
      const ada = b.bulat ? [1, 1, 1, 1] : [dpn, kn, blk, kr];
      const sempit = ada
        .map((n, s) => (n ? c[sisiRuang(b, s)]!.cm + KURSI : 999))
        .reduce((a, z) => Math.min(a, z));
      if (sempit < TARIK)
        kurang(
          'Kursinya sulit ditarik',
          `Jarak tersempit dari tepi meja ${sempit} cm. Sisakan sekitar ${TARIK} cm.`,
        );
    }
    if (b.jenis === 'dipan') {
      const lega = Math.max(c[sisiRuang(b, 1)]!.cm, c[sisiRuang(b, 3)]!.cm);
      if (lega < 50)
        kurang('Sulit naik ke dipan', `Sisi yang paling lega ${lega} cm. Sisakan sekitar 50 cm.`);
    }
    const d = depanMin[b.jenis];
    const depan = c[sisiRuang(b, 0)]!.cm;
    if (d && depan < d[0])
      kurang(
        `Depan ${nama.toLowerCase()} terlalu sempit`,
        `Tinggal ${depan} cm. Sisakan sekitar ${d[0]} cm ${d[1]}.`,
      );
  }
  return m;
}

// ---------- Menaruh barang ----------
export const barangBaru = (jenis: Jenis, isi: Partial<Barang> = {}): Barang => {
  const [p, l, t] = infoBarang[jenis].awal;
  return {
    id: 0,
    jenis,
    p,
    l,
    t,
    x: 0,
    z: 0,
    arah: 0,
    kursi: jenis === 'makan' ? 6 : 0,
    bulat: false,
    sudut: false,
    ...isi,
  };
};

/** Cari tempat kosong yang masuk akal; null bila ruangnya sudah penuh */
export function tambah(r: Ruang, baru: Barang): { ruang: Ruang; id: number } | null {
  const id = Math.max(0, ...r.barang.map((b) => b.id)) + 1;
  const calon: Barang[] = [];
  const taruh = (x: number, z: number, arah: Arah) =>
    calon.push(masukkan(r, { ...baru, id, x, z, arah }));
  const cari = (j: Jenis) => r.barang.find((b) => b.jenis === j);

  const dipan = cari('dipan');
  if (baru.jenis === 'nakas' && dipan)
    for (const s of [-1, 1]) {
      const [dx, dz] = putarTitik(
        s * (dipan.p / 2 + baru.p / 2 + 5),
        -dipan.l / 2 + baru.l / 2,
        dipan.arah,
      );
      taruh(dipan.x + dx, dipan.z + dz, dipan.arah);
    }
  const sofa = cari('sofa');
  if (baru.jenis === 'mejatamu' && sofa) {
    const [dx, dz] = putarTitik(
      sofa.sudut ? -TEBAL_SOFA / 2 : 0,
      (sofa.sudut ? -sofa.l / 2 + TEBAL_SOFA : sofa.l / 2) + 40 + baru.l / 2,
      sofa.arah,
    );
    taruh(sofa.x + dx, sofa.z + dz, sofa.arah);
  }
  const lawan = baru.jenis === 'sofa' ? cari('tv') : baru.jenis === 'tv' ? sofa : undefined;
  const urut: Arah[] = lawan ? [((lawan.arah + 2) % 4) as Arah, 0, 1, 3, 2] : [0, 1, 3, 2];
  const diTengah = baru.jenis === 'makan' || baru.jenis === 'mejatamu';
  if (diTengah) {
    for (const a of [0, 1] as Arah[]) taruh(r.p / 2, r.l / 2, a);
    for (let z = 0; z <= r.l; z += 20)
      for (let x = 0; x <= r.p; x += 20) for (const a of [0, 1] as Arah[]) taruh(x, z, a);
  }
  for (const a of urut) {
    const panjang = a % 2 ? r.l : r.p;
    // Dari tengah dinding ke arah sudut
    for (let i = 0; i <= panjang / 2; i += 10)
      for (const s of i ? [1, -1] : [1]) {
        const m = panjang / 2 + s * i;
        if (a === 0) taruh(m, 0, a);
        else if (a === 1) taruh(0, m, a);
        else if (a === 2) taruh(m, r.l, a);
        else taruh(r.p, m, a);
      }
  }
  const dasar = periksa(r).length;
  let cadangan: Ruang | null = null;
  for (const b of calon) {
    if (keluar(r, b) || r.barang.some((o) => tabrakan(o, b))) continue;
    const q = { ...r, barang: [...r.barang, b] };
    if (periksa(q).length <= dasar) return { ruang: q, id };
    cadangan ??= q;
  }
  return cadangan && { ruang: cadangan, id };
}

const susun = (jenis: JenisRuang, p: number, l: number, isi: Barang[]): Ruang =>
  isi.reduce<Ruang>((r, b) => tambah(r, b)?.ruang ?? r, { jenis, p, l, warna: 2, barang: [] });
export const ruangAwal: Record<JenisRuang, Ruang> = {
  makan: susun('makan', 400, 350, [barangBaru('makan'), barangBaru('bufet', { p: 160 })]),
  kamar: susun('kamar', 350, 400, [
    barangBaru('dipan'),
    barangBaru('nakas'),
    barangBaru('nakas'),
    barangBaru('lemari'),
  ]),
  keluarga: susun('keluarga', 400, 400, [
    barangBaru('tv'),
    barangBaru('sofa'),
    barangBaru('mejatamu'),
  ]),
};

/** Ubah satu barang, dirapikan supaya ukurannya masuk akal dan tetap di dalam ruang */
export function ubahBarang(r: Ruang, id: number, isi: Partial<Barang>, tempel = 0): Ruang {
  return {
    ...r,
    barang: r.barang.map((b) => {
      if (b.id !== id) return b;
      const n = { ...b, ...isi };
      if (isi.sudut !== undefined && isi.sudut !== b.sudut) n.l = isi.sudut ? 150 : 85;
      if (isi.bulat === false && b.bulat) n.l = infoBarang[b.jenis].awal[1];
      return masukkan(r, rapikan(n), tempel);
    }),
  };
}
function rapikan(b: Barang): Barang {
  const n = { ...b };
  const j = n.jenis;
  n.bulat &&= j === 'makan' || j === 'mejatamu';
  n.sudut &&= j === 'sofa';
  for (const s of ['p', 'l', 't'] as const) n[s] = jepit(Math.round(n[s]), ...batasSisi(n, s));
  if (n.sudut) n.p = Math.max(n.p, 180);
  if (n.bulat) n.l = n.p;
  n.kursi = j === 'makan' ? jepit(Math.round(n.kursi), 0, maksKursi(n)) : 0;
  return n;
}
export const ubahUkuran = (r: Ruang, isi: Partial<Pick<Ruang, 'p' | 'l'>>): Ruang => {
  const n = { ...r, ...isi };
  return { ...n, barang: n.barang.map((b) => masukkan(n, b)) };
};

// ---------- Teks & link ----------
export const meter = (cm: number) => (cm / 100).toLocaleString('id-ID');
export function ukuranTeks(b: Barang) {
  if (b.jenis === 'dipan') return `${b.p} x ${b.l} cm`;
  if (b.bulat) return `diameter ${b.p}, tinggi ${b.t} cm`;
  return `${b.p} x ${b.l} x ${b.t} cm`;
}
export const barangTeks = (b: Barang) =>
  `${infoBarang[b.jenis].label}${b.sudut ? ' L' : ''} ${ukuranTeks(b)}${b.kursi ? `, ${b.kursi} kursi` : ''}`;

/** Ruang <-> teks pendek di alamat: #ruang=makan,400.350.2,makan.180.90.75.200.175.0.6 */
export const keKode = (r: Ruang) =>
  [
    r.jenis,
    [r.p, r.l, r.warna].join('.'),
    ...r.barang.map((b) =>
      [
        b.jenis,
        b.p,
        b.l,
        b.t,
        Math.round(b.x),
        Math.round(b.z),
        b.arah,
        `${b.kursi}${b.bulat ? 'b' : ''}${b.sudut ? 's' : ''}`,
      ].join('.'),
    ),
  ].join(',');
export function dariKode(kode: string): Ruang | null {
  const [jenis = '', dasar = '', ...isi] = kode.split(',');
  const u = dasar.split('.').map(Number);
  if (!Object.hasOwn(infoRuang, jenis) || u.length !== 3 || !u.every(Number.isInteger)) return null;
  const [p, l, warna] = u as [number, number, number];
  if (!warnaKayu[warna] || isi.length > MAKS_BARANG) return null;
  const r: Ruang = {
    jenis: jenis as JenisRuang,
    p: jepit(p, ...batasRuang),
    l: jepit(l, ...batasRuang),
    warna,
    barang: [],
  };
  for (const [i, s] of isi.entries()) {
    const f = s.split('.');
    const o = f[7]?.match(/^(\d{1,2})(b?)(s?)$/);
    const a = f.slice(1, 7).map(Number);
    if (!Object.hasOwn(infoBarang, f[0]!) || !o || a.length !== 6 || !a.every(Number.isInteger))
      return null;
    const [bp, bl, bt, x, z, arah] = a as [number, number, number, number, number, number];
    if (arah < 0 || arah > 3) return null;
    r.barang.push(
      masukkan(
        r,
        rapikan({
          id: i + 1,
          jenis: f[0] as Jenis,
          p: bp,
          l: bl,
          t: bt,
          x,
          z,
          arah: arah as Arah,
          kursi: Number(o[1]),
          bulat: !!o[2],
          sudut: !!o[3],
        }),
      ),
    );
  }
  return r;
}

// ---------- Dari model di Koleksi ----------
const angka: Record<string, number> = {
  dua: 2,
  tiga: 3,
  empat: 4,
  lima: 5,
  enam: 6,
  delapan: 8,
};
type ModelProduk = {
  slug: string;
  name: string;
  category: string;
  text: string;
  specs: { label: string; value: string }[];
};
/** Barang seukuran model di Koleksi; null bila ukurannya tidak tertulis atau jenisnya tidak ada di sini */
export function dariProduk(m: ModelProduk): { ruang: JenisRuang; barang: Barang } | null {
  const u = m.specs.find((s) => s.label === 'Ukuran')?.value;
  if (!u) return null;
  const d = u.match(/diameter (\d+)(?:, tinggi (\d+))?/i);
  const k = u.match(/(\d+) x (\d+)(?: x (\d+))?/);
  const buat = (ruang: JenisRuang, jenis: Jenis, isi: Partial<Barang>) => ({
    ruang,
    barang: rapikan(
      barangBaru(
        jenis,
        Object.fromEntries(Object.entries(isi).filter(([, v]) => v !== undefined && v === v)),
      ),
    ),
  });
  const plt = { p: Number(k?.[1]), l: Number(k?.[2]), t: k?.[3] ? Number(k[3]) : undefined };
  switch (m.category) {
    case 'makan': {
      if (!d && !k) return null;
      const n = `${m.name}. ${m.text}`
        .toLowerCase()
        .match(/\b(\d|dua|tiga|empat|lima|enam|delapan) kursi/)?.[1];
      // Satu bangku dihitung dua orang
      const bangku = /bangku/i.test(m.name) ? 2 : 0;
      const kursi = m.slug.startsWith('meja-')
        ? 0
        : n
          ? (angka[n] ?? Number(n)) + bangku
          : d || plt.p <= 150
            ? 4
            : 6;
      return buat(
        'makan',
        'makan',
        d ? { p: Number(d[1]), bulat: true, kursi } : { ...plt, kursi },
      );
    }
    case 'tidur':
      if (m.slug.startsWith('nakas')) return k && buat('kamar', 'nakas', plt);
      // "120, 140, 160, atau 180 x 200 cm": pakai 160 yang paling umum
      return k && buat('kamar', 'dipan', { p: u.includes('160') ? 160 : plt.p, l: 200 });
    case 'simpan':
      return k && buat('keluarga', plt.t! <= 70 ? 'tv' : 'bufet', plt);
    case 'tamu': {
      if (!k || u.startsWith('Meja')) return null;
      if (m.slug.startsWith('armchair')) return buat('keluarga', 'santai', plt);
      const sudut = /sofa L\b/i.test(m.name);
      const sisi = Number(u.match(/sisi L (\d+)/)?.[1] ?? plt.l);
      return buat('keluarga', 'sofa', { p: plt.p, l: sudut ? sisi : plt.l, sudut });
    }
    case 'meja':
      if (/^meja-(kerja|konsol)/.test(m.slug)) return k && buat('kamar', 'kerja', plt);
      if (d) return buat('keluarga', 'mejatamu', { p: Number(d[1]), t: Number(d[2]), bulat: true });
      return k && buat('keluarga', 'mejatamu', plt);
  }
  return null;
}
/** Ruang bawaan dengan satu model dari Koleksi di dalamnya; ruangnya diperbesar bila perlu */
export function ruangUntuk(m: ModelProduk): { ruang: Ruang; id: number } | null {
  const h = dariProduk(m);
  if (!h) return null;
  const dasar = ruangAwal[h.ruang];
  for (let tambahan = 0; tambahan <= 400; tambahan += 50) {
    const kosong: Ruang = {
      ...dasar,
      p: dasar.p + tambahan,
      l: dasar.l + tambahan,
      barang: [],
    };
    const u = tambah(kosong, h.barang);
    if (u && !periksa(u.ruang).length) {
      // Teman-temannya ikut ditaruh selama masih muat
      let ruang = u.ruang;
      for (const b of dasar.barang) {
        if (b.jenis === h.barang.jenis) continue;
        const t = tambah(ruang, b);
        if (t && !periksa(t.ruang).length) ruang = t.ruang;
      }
      return { ruang, id: u.id };
    }
  }
  return null;
}
