// Bentuk maket tiap jenis barang: cukup dikenali dan ukurannya benar, tanpa meniru model tertentu.
// Titik nol di lantai, tengah barang. Punggung barang menghadap -z.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LEBAR_KURSI, susunKursi, TEBAL_SOFA, type Barang } from './ruang';

/** Bagian yang bisa dibuka: pintu berputar di engselnya, laci maju */
export type Gerak = { g: Group; putar: number; maju: number; z: number };
export type Maket = { g: Group; gerak: Gerak[] };

function tekstur(w: number, h: number, isi: (x: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  isi(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
/** Anyaman rotan: kotak segi delapan dengan lubang */
const teksturRotan = () =>
  tekstur(128, 128, (x) => {
    const garis = (a: number, b: number, d: number, e: number, w: number, s: string) => {
      x.strokeStyle = s;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(a, b);
      x.lineTo(d, e);
      x.stroke();
    };
    x.fillStyle = '#8d7146';
    x.fillRect(0, 0, 128, 128);
    for (let i = -1; i < 5; i++) {
      const p = i * 32 + 16;
      garis(p - 48, 0, p + 80, 128, 5, '#dcc391');
      garis(p + 48, 0, p - 80, 128, 5, '#dcc391');
    }
    for (let i = 0; i < 4; i++) {
      const p = i * 32 + 16;
      garis(0, p, 128, p, 10, '#efdcb2');
      garis(p, 0, p, 128, 10, '#efdcb2');
    }
  });
/** Serat jati memanjang, hampir putih supaya warnanya mengikuti finishing */
const teksturKayu = () =>
  tekstur(1024, 512, (x) => {
    x.fillStyle = '#f3efe9';
    x.fillRect(0, 0, 1024, 512);
    let n = 7;
    const acak = () => (n = (n * 16807) % 2147483647) / 2147483647;
    const garis = (y: number, tebal: number, pekat: number) => {
      const [f, g] = [acak() * 6.283, acak() * 6.283];
      const a = 3 + acak() * 5;
      x.strokeStyle = `rgba(${88 + acak() * 30},${50 + acak() * 20},24,${pekat})`;
      x.lineWidth = tebal;
      for (const geser of [-512, 0, 512]) {
        x.beginPath();
        for (let i = 0; i <= 1024; i += 16) {
          const u = (i / 1024) * 6.283;
          x.lineTo(i, y + geser + a * Math.sin(u + f) + a * 0.35 * Math.sin(u * 3 + g));
        }
        x.stroke();
      }
    };
    for (let i = 0; i < 26; i++) garis(acak() * 512, 8 + acak() * 22, 0.045);
    for (let i = 0; i < 190; i++) garis(acak() * 512, 0.6 + acak() * 1.5, 0.08 + acak() * 0.2);
  });
/** Ubin lantai abu bernat tipis */
export const teksturLantai = () =>
  tekstur(256, 256, (x) => {
    x.fillStyle = '#c9c8c3';
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2600; i++) {
      const g = 184 + ((i * 7919) % 34);
      x.fillStyle = `rgba(${g},${g},${g - 4},.35)`;
      x.fillRect((i * 5077) % 256, (i * 3571) % 256, 3, 3);
    }
    x.strokeStyle = '#aaa9a3';
    x.lineWidth = 2;
    x.strokeRect(0, 0, 256, 256);
  });

export function buatBahan() {
  const m = (color: string, roughness = 0.9) => new MeshStandardMaterial({ color, roughness });
  const serat = teksturKayu();
  const kayu = m('#ffffff', 0.58);
  const dalam = m('#ffffff', 0.78);
  kayu.map = dalam.map = serat;
  const rotan = m('#ffffff', 0.85);
  rotan.side = DoubleSide;
  rotan.map = teksturRotan();
  const logam = m('#c9a45c', 0.32);
  logam.metalness = 0.75;
  return {
    kayu,
    dalam,
    rotan,
    logam,
    marmer: m('#efede8', 0.3),
    jok: m('#e9e3da'),
    kain: m('#7f9db3'),
    kainTua: m('#5f7f97'),
    kasur: m('#f6f4f0'),
    layar: m('#0f1113', 0.25),
  };
}
export type Bahan = ReturnType<typeof buatBahan>;

/** UV dari posisi (cm) supaya serat kayu berukuran sama di semua bagian */
function serat(g: BufferGeometry, rebah: boolean, geser = 0) {
  const p = g.attributes.position!;
  const n = g.attributes.normal!;
  const uv = g.attributes.uv!;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const ax = Math.abs(n.getX(i));
    const ay = Math.abs(n.getY(i));
    let a = x;
    let b = y;
    if (ax > 0.7) [a, b] = [z, y];
    else if (ay > 0.7) [a, b] = [x, z];
    if (!rebah && ay <= 0.7) [a, b] = [b, a];
    uv.setXY(i, a / 120 + geser, b / 60 + geser * 1.7);
  }
  return g.index ? g.toNonIndexed() : g;
}
/** Papan kayu; x, y, z = titik tengahnya */
function papan(w: number, h: number, d: number, x = 0, y = 0, z = 0, bulat = 0) {
  const g = bulat ? new RoundedBoxGeometry(w, h, d, 2, bulat) : new BoxGeometry(w, h, d);
  return serat(g, w >= h).translate(x, y, z);
}
/** Bantal atau bagian empuk */
const empuk = (w: number, h: number, d: number, x: number, y: number, z: number, r = 5) =>
  new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.05, h / 2.05, d / 2.05)).translate(x, y, z);
/** Kaki bulat mengecil ke bawah */
const kaki = (x: number, z: number, h: number, r = 2.4) =>
  serat(new CylinderGeometry(r, r * 0.65, h, 14), false).translate(x, h / 2, z);
/** Tiang bersalur, ciri khas mejanya */
function pilar(rx: number, rz: number, h: number, x = 0, z = 0) {
  const n = Math.round(((rx + rz) / 2) * 1.5);
  const s = new Shape();
  const langkah = n * 6;
  for (let i = 0; i < langkah; i++) {
    const a = (i / langkah) * Math.PI * 2;
    const k = 0.95 + 0.05 * Math.abs(Math.sin((a * n) / 2));
    if (i) s.lineTo(Math.cos(a) * rx * k, Math.sin(a) * rz * k);
    else s.moveTo(rx * k, 0);
  }
  const g = new ExtrudeGeometry(s, { depth: h, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  return serat(g, false).translate(x, 0, z);
}
/** Daun meja bersudut tumpul atau bundar */
const daun = (b: Barang, tebal: number) =>
  b.bulat
    ? new CylinderGeometry(b.p / 2, b.p / 2 - 1, tebal, 72).translate(0, b.t - tebal / 2, 0)
    : (() => {
        const [a, c, r] = [b.p / 2, b.l / 2, Math.min(b.p, b.l) * 0.16];
        const s = new Shape();
        s.moveTo(-a + r, -c);
        s.absarc(a - r, -c + r, r, -Math.PI / 2, 0, false);
        s.absarc(a - r, c - r, r, 0, Math.PI / 2, false);
        s.absarc(-a + r, c - r, r, Math.PI / 2, Math.PI, false);
        s.absarc(-a + r, -c + r, r, Math.PI, Math.PI * 1.5, false);
        const g = new ExtrudeGeometry(s, {
          depth: tebal - 0.8,
          bevelSize: 0.4,
          bevelThickness: 0.4,
          bevelSegments: 2,
          curveSegments: 12,
        });
        return g.rotateX(-Math.PI / 2).translate(0, b.t - tebal + 0.4, 0);
      })();

export function buatMaket(b: Barang, bahan: Bahan): Maket {
  const g = new Group();
  const gerak: Gerak[] = [];
  const isi = (m: Material, bagian: BufferGeometry[], ke = g) => {
    if (!bagian.length) return;
    const semua = bagian.map((x) => (x.index ? x.toNonIndexed() : x));
    const x = new Mesh(semua.length > 1 ? mergeGeometries(semua)! : semua[0]!, m);
    x.castShadow = x.receiveShadow = true;
    ke.add(x);
  };
  /** Kursi makan menghadap +z, titik nol di tengah dudukan */
  const kursi = (x: number, z: number, putar: number) => {
    const k = new Group();
    k.position.set(x, 0, z);
    k.rotation.y = putar;
    isi(
      bahan.kayu,
      [
        kaki(-19, 18, 44, 1.9),
        kaki(19, 18, 44, 1.9),
        papan(3.4, 78, 3.4, -20, 39, -20, 1),
        papan(3.4, 78, 3.4, 20, 39, -20, 1),
        papan(42, 4, 42, 0, 42, 0, 1),
      ],
      k,
    );
    isi(bahan.jok, [empuk(43, 6, 42, 0, 47, 1, 2.6), empuk(43, 22, 5, 0, 68, -19, 2.4)], k);
    g.add(k);
  };
  const { p, l, t } = b;
  const [a, c] = [p / 2, l / 2];

  /** Kabinet: badan kayu, lalu tiap kolom berisi pintu rotan atau laci */
  const kabinet = (kolom: ('pintu' | 'laci')[], tk: number) => {
    const h = t - tk;
    const y0 = tk + h / 2;
    const T = 2.4;
    isi(bahan.kayu, [
      papan(p, T, l, 0, t - T / 2, 0, 0.6),
      papan(p, T, l, 0, tk + T / 2, 0, 0.6),
      papan(T, h - 2 * T, l, -a + T / 2, y0, 0),
      papan(T, h - 2 * T, l, a - T / 2, y0, 0),
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => kaki(x * (a - 8), z * (c - 7), tk))),
    ]);
    const n = kolom.length;
    const kw = (p - 2 * T) / n;
    const dh = h - 2 * T;
    const dalam = [papan(p - 2 * T, dh, 1, 0, y0, -c + 1)];
    kolom.forEach((jenis, i) => {
      const cx = -a + T + kw * (i + 0.5);
      if (i) dalam.push(papan(1.8, dh, l - 4, cx - kw / 2, y0, -1));
      if (jenis === 'laci') {
        const baris = Math.max(2, Math.round(dh / 22));
        const lh = dh / baris;
        for (let j = 0; j < baris; j++) {
          const laci = new Group();
          const z = c - 1.6;
          laci.position.set(cx, y0 + dh / 2 - lh * (j + 0.5), z);
          isi(bahan.kayu, [papan(kw - 0.7, lh - 0.8, 2.2, 0, 0, 0, 0.4)], laci);
          const dl = l - 8;
          isi(
            bahan.dalam,
            [
              papan(1, lh * 0.55, dl, -kw / 2 + 2, -lh * 0.12, -dl / 2),
              papan(1, lh * 0.55, dl, kw / 2 - 2, -lh * 0.12, -dl / 2),
              papan(kw - 4, 0.8, dl, 0, -lh * 0.38, -dl / 2),
            ],
            laci,
          );
          isi(bahan.logam, [new SphereGeometry(1.2, 14, 10).translate(0, 0, 1.8)], laci);
          g.add(laci);
          gerak.push({ g: laci, putar: 0, maju: (l - 12) * (0.35 + (0.45 * (j + 1)) / baris), z });
        }
        return;
      }
      const rak = Math.max(1, Math.round(dh / 40));
      for (let j = 1; j <= rak; j++)
        dalam.push(papan(kw, 1.6, l - 6, cx, y0 - dh / 2 + (j * dh) / (rak + 1), -1.5));
      const kiri = n % 2 === 0 ? i % 2 === 0 : cx <= 0;
      const engsel = new Group();
      const z = c - 1.6;
      engsel.position.set(cx + ((kiri ? -1 : 1) * kw) / 2, y0, z);
      const w = kw - 0.7;
      const dx = ((kiri ? 1 : -1) * kw) / 2;
      const hp = dh - 0.7;
      const r = Math.min(5, w * 0.14);
      isi(
        bahan.kayu,
        [
          papan(r, hp, 2.2, dx - w / 2 + r / 2),
          papan(r, hp, 2.2, dx + w / 2 - r / 2),
          papan(w - 2 * r, r, 2.2, dx, hp / 2 - r / 2),
          papan(w - 2 * r, r, 2.2, dx, -hp / 2 + r / 2),
        ],
        engsel,
      );
      const anyam = new PlaneGeometry(w - 2 * r, hp - 2 * r);
      const uv = anyam.attributes.uv!;
      for (let j = 0; j < uv.count; j++)
        uv.setXY(j, (uv.getX(j) * (w - 2 * r)) / 11, (uv.getY(j) * (hp - 2 * r)) / 11);
      isi(bahan.rotan, [anyam.translate(dx, 0, 0)], engsel);
      isi(
        bahan.logam,
        [new SphereGeometry(1.2, 14, 10).translate(dx + (kiri ? 1 : -1) * (w / 2 - r / 2), 0, 1.8)],
        engsel,
      );
      g.add(engsel);
      gerak.push({ g: engsel, putar: (kiri ? -1 : 1) * 1.8, maju: 0, z });
    });
    isi(bahan.dalam, dalam);
  };

  switch (b.jenis) {
    case 'makan': {
      isi(bahan.marmer, [daun(b, 3)]);
      if (b.bulat) isi(bahan.kayu, [pilar(p * 0.21, p * 0.21, t - 3)]);
      else
        isi(bahan.kayu, [
          papan(p * 0.72, 6, l * 0.5, 0, t - 6, 0),
          ...[-1, 1].map((s) => pilar(Math.min(15, p * 0.1), l * 0.3, t - 3, s * p * 0.27)),
        ]);
      if (!b.kursi) break;
      const maju = 4; // dudukan masuk ke bawah meja
      if (b.bulat)
        for (let i = 0; i < b.kursi; i++) {
          const u = (i / b.kursi) * Math.PI * 2;
          const r = a + maju;
          kursi(Math.sin(u) * r, Math.cos(u) * r, u + Math.PI);
        }
      else {
        const [blk, dpn, kn, kr] = susunKursi(b);
        const jarak = Math.min(p / Math.max(1, blk), LEBAR_KURSI * 1.35);
        for (let i = 0; i < blk; i++) {
          const x = (i - (blk - 1) / 2) * jarak;
          kursi(x, -c - maju, 0);
          if (i < dpn) kursi(x, c + maju, Math.PI);
        }
        if (kn) kursi(a + maju, 0, -Math.PI / 2);
        if (kr) kursi(-a - maju, 0, Math.PI / 2);
      }
      break;
    }
    case 'dipan': {
      const T = 5;
      isi(bahan.kayu, [
        papan(T, 16, l - T, -a + T / 2, 24, T / 2, 1),
        papan(T, 16, l - T, a - T / 2, 24, T / 2, 1),
        papan(p, 16, T, 0, 24, c - T / 2, 1),
        ...[-1, 1].flatMap((x) => [papan(6, 17, 6, x * (a - 3), 8.5, c - 3, 1)]),
        // Kepala dipan
        papan(6, t, T, -a + 3, t / 2, -c + T / 2, 1.5),
        papan(6, t, T, a - 3, t / 2, -c + T / 2, 1.5),
        papan(p - 10, 6, T, 0, t - 3, -c + T / 2, 1.5),
        papan(p - 10, 6, T, 0, 46, -c + T / 2, 1),
        papan(5, t - 50, T - 1, 0, (t + 46) / 2, -c + T / 2),
      ]);
      const anyam = new PlaneGeometry(p - 12, t - 52);
      const uv = anyam.attributes.uv!;
      for (let j = 0; j < uv.count; j++)
        uv.setXY(j, (uv.getX(j) * (p - 12)) / 11, (uv.getY(j) * (t - 52)) / 11);
      isi(bahan.rotan, [anyam.translate(0, (t + 46) / 2, -c + T / 2)]);
      const km = l - T - 4;
      isi(bahan.kasur, [
        empuk(p - 8, 24, km, 0, 40, T / 2, 6),
        ...(p > 125 ? [-1, 1] : [0]).map((x) =>
          empuk(p > 125 ? p * 0.38 : p * 0.6, 12, 38, x * p * 0.225, 56, -c + 32, 6),
        ),
      ]);
      isi(bahan.kain, [empuk(p - 5, 20, km * 0.6, 0, 44.5, c - T - km * 0.3 + 1, 6)]);
      isi(bahan.kainTua, [empuk(p - 4, 21, 32, 0, 44.6, c - T - km * 0.6 + 14, 6)]);
      break;
    }
    case 'nakas':
      kabinet(['laci'], Math.min(16, t * 0.28));
      break;
    case 'lemari':
      kabinet(
        Array.from({ length: Math.max(1, Math.round(p / 52)) }, () => 'pintu'),
        8,
      );
      break;
    case 'bufet':
    case 'tv': {
      const n = Math.max(2, Math.round(p / 52));
      kabinet(
        Array.from({ length: n }, (_, i) => (i === Math.floor(n / 2) && n > 2 ? 'laci' : 'pintu')),
        Math.min(16, t * 0.26),
      );
      if (b.jenis === 'tv') {
        const w = Math.min(p * 0.66, 145);
        const h = (w * 9) / 16;
        isi(bahan.layar, [
          new RoundedBoxGeometry(w, h, 3, 2, 0.6).translate(0, t + 6 + h / 2, -c * 0.3),
          new BoxGeometry(2, 7, 18).translate(-w * 0.32, t + 3.5, -c * 0.3),
          new BoxGeometry(2, 7, 18).translate(w * 0.32, t + 3.5, -c * 0.3),
        ]);
      }
      break;
    }
    case 'sofa':
    case 'santai': {
      const kecil = b.jenis === 'santai';
      const d = b.sudut ? TEBAL_SOFA : l; // dalam bagian utama
      const cz = -c + d / 2;
      const lengan = kecil ? 9 : 14;
      const duduk = 42;
      isi(bahan.kayu, [
        papan(p - 6, 6, d - 6, 0, 15, cz, 1),
        ...(b.sudut ? [papan(d - 6, 6, l - 6, a - d / 2, 15, 0, 1)] : []),
        ...[
          [-a + 8, -c + 8],
          [a - 8, -c + 8],
          [-a + 8, -c + d - 8],
          [a - 8, c - 8],
          ...(b.sudut ? [[a - d + 8, c - 8]] : []),
        ].map(([x, z]) => kaki(x!, z!, 13, 2.6)),
      ]);
      const badan = [
        empuk(p, duduk - 28, d, 0, 24, cz, 4),
        empuk(p, t - 18, 18, 0, 18 + (t - 18) / 2, -c + 9, 7), // sandaran
        empuk(lengan, 40, d, -a + lengan / 2, 38, cz, 5),
      ];
      if (b.sudut)
        badan.push(
          empuk(d, duduk - 28, l, a - d / 2, 24, 0, 4),
          empuk(lengan, t - 18, l, a - lengan / 2, 18 + (t - 18) / 2, 0, 6),
        );
      else badan.push(empuk(lengan, 40, d, a - lengan / 2, 38, cz, 5));
      isi(bahan.kainTua, badan);
      const x0 = -a + lengan;
      const lebar = p - lengan * 2 - (b.sudut ? d - lengan : 0);
      const n = kecil ? 1 : Math.max(1, Math.round(lebar / 75));
      const w = lebar / n;
      const alas: BufferGeometry[] = [];
      for (let i = 0; i < n; i++) {
        const x = x0 + w * (i + 0.5);
        alas.push(
          empuk(w - 0.6, 13, d - 20, x, duduk - 5, cz + 9, 5),
          empuk(w - 3, Math.max(16, t - duduk - 4), 13, x, duduk + (t - duduk) / 2, -c + 23, 6),
        );
      }
      if (b.sudut)
        alas.push(
          empuk(d - lengan - 0.6, 13, l - 19, a - lengan - (d - lengan) / 2, duduk - 5, 9, 5),
          empuk(
            d - lengan - 4,
            Math.max(16, t - duduk - 4),
            13,
            a - lengan - (d - lengan) / 2,
            duduk + (t - duduk) / 2,
            -c + 23,
            6,
          ),
        );
      isi(kecil ? bahan.jok : bahan.kain, alas);
      break;
    }
    case 'mejatamu': {
      const tebal = 4;
      if (b.bulat)
        isi(bahan.kayu, [serat(daun(b, tebal), true), pilar(p * 0.33, p * 0.33, t - tebal)]);
      else
        isi(bahan.kayu, [
          serat(daun(b, tebal), true),
          ...[-1, 1].map((s) => pilar(p * 0.11, l * 0.32, t - tebal, s * p * 0.28)),
        ]);
      break;
    }
    case 'kerja':
      isi(bahan.kayu, [
        papan(p, 3, l, 0, t - 1.5, 0, 0.8),
        papan(p - 10, 11, l - 8, 0, t - 8.5, 0),
        ...[-1, 1].flatMap((x) => [-1, 1].map((z) => kaki(x * (a - 6), z * (c - 6), t - 13))),
      ]);
      isi(
        bahan.logam,
        [-1, 1].map((x) => new SphereGeometry(1.2, 14, 10).translate(x * p * 0.22, t - 8.5, c - 3)),
      );
      kursi(0, c + 6, Math.PI);
      break;
  }
  return { g, gerak };
}
