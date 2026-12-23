// Studio 3D di Beranda: ruang berpanel seperti di foto workshop, dengan meja papan utuh yang bisa diputar dan diubah.
// Semua satuan sentimeter. Digambar hanya saat ada perubahan atau gerakan.
import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { acak, garisTepi, perSisi, warnaKayu, type Jok, type Rancangan } from './papan';

export type Titik = { x: number; y: number };
export type Tata = { w: number; h: number; atas: number; kanan: number; bawah: number };

/** Derau halus 2D bernilai 0..1 */
function derau(seed: number) {
  const f = acak(seed);
  const t = Float32Array.from({ length: 4096 }, f);
  const n = (x: number, y: number) => t[((x & 63) + (y & 63) * 64) & 4095]!;
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let u = x - xi;
    let v = y - yi;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const a = n(xi, yi) + (n(xi + 1, yi) - n(xi, yi)) * u;
    const b = n(xi, yi + 1) + (n(xi + 1, yi + 1) - n(xi, yi + 1)) * u;
    return a + (b - a) * v;
  };
}

function kanvasTekstur(w: number, h: number, warna: (u: number, v: number) => number[]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  const d = x.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++)
    for (let k = 0; k < w; k++, i += 4) {
      const [r, g, b] = warna(k / w, j / h);
      d.data[i] = r!;
      d.data[i + 1] = g!;
      d.data[i + 2] = b!;
      d.data[i + 3] = 255;
    }
  x.putImageData(d, 0, 0);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Daun meja dilihat dari atas: teras kayu cokelat bergaris, dan gubal kuning di kedua tepi (untuk tepi alami) */
function teksturPapan(seed: number, gubal: boolean) {
  const n = derau(seed * 7 + 5);
  const f = acak(seed + 77);
  const pusat = (f() - 0.5) * 0.7;
  const miring = (f() - 0.5) * 0.5;
  const mata = [f(), f()].map((u) => [0.15 + u * 0.7, (f() - 0.5) * 0.9] as const);
  return kanvasTekstur(1024, 384, (u, v) => {
    const s = v * 2 - 1;
    let r = Math.abs(s - pusat - miring * (u - 0.5) - (n(u * 3, 1.5) - 0.5) * 0.5) * 6.5;
    r += n(u * 4.2, s * 1.6 + 9) * 2.6 + n(u * 11, s * 5 + 30) * 0.5;
    for (const [mu, ms] of mata) {
      const d = Math.hypot((u - mu) * 5, (s - ms) * 1.6);
      r += 2.4 * Math.exp(-d * d * 7);
    }
    const c = r - Math.floor(r);
    const cincin = c < 0.82 ? c / 0.82 : (1 - c) / 0.18;
    const pita = n(r * 0.7 + 3, 4.2);
    const pori = n(u * 40, v * 300) - 0.5;
    const g = 0.95 - cincin * cincin * 0.32 - pita * 0.42 + pori * 0.22;
    let R = 60 + g * 112;
    let G = 40 + g * 88;
    let B = 27 + g * 60;
    if (gubal) {
      const batas = 0.83 + (n(u * 5, s > 0 ? 40 : 52) - 0.5) * 0.13;
      const k = Math.min(1, Math.max(0, (Math.abs(s) - batas) / 0.025));
      const p = 0.94 + pori * 0.12 - cincin * 0.05;
      R += (236 * p - R) * k;
      G += (208 * p - G) * k;
      B += (146 * p - B) * k;
    }
    return [R, G, B];
  });
}

/** Papan utuh: penampang yang ditarik sepanjang garis tepinya */
function papan(r: Rancangan, tebal: number) {
  const tepi = garisTepi(r);
  const kopi = r.jenis === 'kopi';
  const N = kopi ? 72 : 96;
  const M = 8;
  const alami = r.tepi === 'alami';
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const cincin = 2 * (M + 1) + 8;
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const u = kopi ? 0.5 - 0.5 * Math.cos(Math.PI * (0.02 + 0.96 * s)) : s;
    const [a, b] = tepi(u);
    const x = (u - 0.5) * r.p;
    const w = b - a;
    const e = Math.min(0.9, w * 0.2);
    const masuk = alami ? Math.min(tebal * 0.32, w * 0.2) : 0;
    const titik = (z: number, y: number, v: number) => {
      pos.push(x, y, z);
      uv.push(u, v);
    };
    for (let k = 0; k <= M; k++) {
      const v = k / M;
      titik(a + e + (w - 2 * e) * v, 0, 0.012 + v * 0.976);
    }
    titik(b - e * 0.25, -e * 0.3, 0.992);
    titik(b, -e, 0.996);
    titik(b - masuk * 0.35, -tebal * 0.55, 0.985);
    titik(b - masuk, -tebal + 0.3, 0.97);
    for (let k = M; k >= 0; k--) {
      const v = k / M;
      titik(a + masuk + 0.4 + (w - 2 * masuk - 0.8) * v, -tebal, 0.03 + v * 0.94);
    }
    titik(a + masuk, -tebal + 0.3, 0.03);
    titik(a + masuk * 0.35, -tebal * 0.55, 0.015);
    titik(a, -e, 0.004);
    titik(a + e * 0.25, -e * 0.3, 0.008);
  }
  for (let i = 0; i < N; i++)
    for (let k = 0; k < cincin; k++) {
      const a = i * cincin + k;
      const b = i * cincin + ((k + 1) % cincin);
      idx.push(a, b, a + cincin, b, b + cincin, a + cincin);
    }
  // Penutup kedua ujung
  for (const i of [0, N]) {
    const mulai = pos.length / 3;
    for (let k = 0; k < cincin; k++) {
      const o = (i * cincin + k) * 3;
      pos.push(pos[o]!, pos[o + 1]!, pos[o + 2]!);
      uv.push((i ? 0.97 : 0.03) + pos[o + 1]! / 300, uv[(i * cincin + k) * 2 + 1]!);
    }
    for (let k = 0; k < cincin / 2 - 1; k++) {
      const a = mulai + k;
      const b = mulai + k + 1;
      const c = mulai + ((cincin + M - k) % cincin);
      const d = mulai + ((cincin + M - k - 1) % cincin);
      const segi = [a, b, c, b, d, c];
      idx.push(...(i ? segi : segi.reverse()));
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const mulus = (x: number) => x * x * (3 - 2 * x);

/** Kamera sedikit ke samping supaya sudut ruangan terlihat */
const SUDUT = 0.2;

export class Studio {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(27, 1, 20, 6000);
  private putaran = new Group();
  private meja = new Group();
  private duduk = new Group();
  private bahan = {
    papan: new MeshStandardMaterial({ roughness: 0.58 }),
    kayu: new MeshStandardMaterial({ roughness: 0.55 }),
    kain: new MeshStandardMaterial({ color: '#d9d0bf', roughness: 1 }),
    rotan: new MeshStandardMaterial({ color: '#e3c691', roughness: 0.85, side: DoubleSide }),
    besi: new MeshStandardMaterial({ color: '#1d1f21', roughness: 0.45, metalness: 0.3 }),
  };
  private kontak: Mesh;
  private tekstur = new Map<string, CanvasTexture>();
  private kursi = new Map<Jok, Group>();
  private tata: Tata = { w: 1, h: 1, atas: 0, kanan: 0, bawah: 0 };
  private ini: Rancangan | null = null;
  private tanda = '';
  private raf = 0;
  private lalu = 0;
  private lambat = 0;
  private diam: boolean;
  private kini = { az: -1.15, el: 0.2, jauh: 0, geser: 1 };
  private tuju = { az: -0.52, el: 0.27 };

  constructor(
    canvas: HTMLCanvasElement,
    siap: () => void,
    private berubah: () => void,
  ) {
    this.diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.toneMappingExposure = 1.02;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    this.scene.background = new Color('#5f717c');
    this.putaran.add(this.meja, this.duduk);
    this.scene.add(this.putaran);
    this.ruangan();

    const serat = new TextureLoader().load('/tekstur/serat.webp', () => {
      siap();
      this.jalan();
    });
    serat.wrapS = serat.wrapT = RepeatWrapping;
    serat.colorSpace = SRGBColorSpace;
    this.bahan.kayu.map = serat;

    // Bayangan lembut tepat di bawah meja
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(64, 64, 8, 64, 64, 62);
    g.addColorStop(0, 'rgba(0,0,0,.75)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    this.kontak = new Mesh(
      new PlaneGeometry(1, 1),
      new MeshBasicMaterial({
        map: new CanvasTexture(c),
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      }),
    );
    this.kontak.rotation.x = -Math.PI / 2;
    this.kontak.position.y = 0.4;
    this.putaran.add(this.kontak);
  }

  /** Dinding panel biru abu-abu berlis putih dan lantai semen, seperti latar foto di Instagram */
  private ruangan() {
    const s = this.scene;
    const n = derau(4);
    const cat = new MeshStandardMaterial({
      map: kanvasTekstur(256, 128, (u, v) => {
        const g = 1 + (n(u * 5, v * 3) - 0.5) * 0.14;
        return [101 * g, 120 * g, 131 * g];
      }),
      roughness: 0.9,
    });
    const Z = -250;
    const X = -470;
    const belakang = new Mesh(new PlaneGeometry(3600, 900), cat);
    belakang.position.set(X + 1800, 450, Z);
    const kiri = new Mesh(new PlaneGeometry(2400, 900), cat);
    kiri.rotation.y = Math.PI / 2;
    kiri.position.set(X, 450, Z + 1200);
    const lantai = new Mesh(
      new PlaneGeometry(5000, 4000),
      new MeshStandardMaterial({
        map: (() => {
          const t = kanvasTekstur(512, 512, (u, v) => {
            // Kelipatan 64 supaya sambungan ubin teksturnya tidak terlihat
            const a =
              n(u * 64, v * 64) * 0.3 + n(u * 128, v * 128) * 0.25 + n(u * 256, v * 256) * 0.45;
            const g = 0.84 + a * 0.3;
            return [180 * g, 166 * g, 146 * g];
          });
          t.wrapS = t.wrapT = RepeatWrapping;
          t.repeat.set(15, 12);
          return t;
        })(),
        roughness: 0.75,
      }),
    );
    lantai.rotation.x = -Math.PI / 2;
    for (const m of [belakang, kiri, lantai]) m.receiveShadow = true;
    s.add(belakang, kiri, lantai);

    // Lis putih: dua bingkai bersarang di tiap panel
    const kotak: [number, number, number, number, boolean][] = [];
    const bingkai = (a: number, y: number, w: number, h: number, sisi: boolean, t: number) => {
      kotak.push([a, y, w, t, sisi], [a, y + h - t, w, t, sisi]);
      kotak.push([a, y, t, h, sisi], [a + w - t, y, t, h, sisi]);
    };
    for (const sisi of [false, true])
      for (let i = 0; i < (sisi ? 9 : 18); i++) {
        const a = 28 + i * 168;
        for (const [y, h] of [
          [26, 92],
          [142, 196],
          [362, 196],
          [582, 196],
        ] as const) {
          bingkai(a, y, 140, h, sisi, 5);
          bingkai(a + 19, y + 19, 102, h - 38, sisi, 3);
        }
      }
    const lis = new InstancedMesh(
      new BoxGeometry(1, 1, 1),
      new MeshStandardMaterial({ color: '#eef0ee', roughness: 0.7 }),
      kotak.length + 2,
    );
    const m = new Matrix4();
    kotak.forEach(([a, y, w, h, sisi], i) => {
      if (sisi) m.makeScale(2.4, h, w).setPosition(X + 1.2, y + h / 2, Z + a + w / 2);
      else m.makeScale(w, h, 2.4).setPosition(X + a + w / 2, y + h / 2, Z + 1.2);
      lis.setMatrixAt(i, m);
    });
    lis.setMatrixAt(kotak.length, m.makeScale(3600, 11, 2.6).setPosition(X + 1800, 5.5, Z + 1.3));
    lis.setMatrixAt(
      kotak.length + 1,
      m.makeScale(2.6, 11, 2400).setPosition(X + 1.3, 5.5, Z + 1200),
    );
    lis.castShadow = lis.receiveShadow = true;
    lis.frustumCulled = false;
    s.add(lis);

    s.add(new HemisphereLight('#f8f6f2', '#a8a29a', 2.2));
    const l = new DirectionalLight('#fff2e2', 2.5);
    l.position.set(420, 620, 460);
    l.target.position.set(0, 20, 0);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, {
      left: -560,
      right: 560,
      top: 560,
      bottom: -560,
      near: 50,
      far: 1900,
    });
    l.shadow.radius = 5;
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.9;
    s.add(l, l.target);
    const isi = new DirectionalLight('#f1f0ee', 0.6);
    isi.position.set(-300, 260, 500);
    s.add(isi);
  }

  private tambah(g: BufferGeometry, m: MeshStandardMaterial, ke: Group = this.meja) {
    const x = new Mesh(g, m);
    x.castShadow = x.receiveShadow = true;
    ke.add(x);
    return x;
  }

  /** Kursi berlengan lengkung (gaya Selly/Heroshima); menghadap ke +z */
  private buatKursi(jok: Jok) {
    const kayu: BufferGeometry[] = [];
    const batang = (a: Vector3, b: Vector3, r1: number, r2: number) => {
      const d = b.clone().sub(a);
      const g = new CylinderGeometry(r2, r1, d.length(), 12);
      const m = new Matrix4().lookAt(new Vector3(), d, new Vector3(0, 0, 1));
      g.rotateX(-Math.PI / 2);
      g.applyMatrix4(m);
      const t = a.clone().add(b).multiplyScalar(0.5);
      g.translate(t.x, t.y, t.z);
      kayu.push(g);
    };
    const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
    for (const s of [-1, 1]) {
      batang(v(s * 25, 0, 23), v(s * 24.5, 64, 16), 1.5, 2);
      batang(v(s * 21, 0, -25), v(s * 19, 69, -20), 1.5, 2);
      batang(v(s * 24, 40, 18), v(s * 20, 40, -20), 1.7, 1.7);
    }
    batang(v(-24, 40, 18), v(24, 40, 18), 1.7, 1.7);
    batang(v(-20, 40, -20), v(20, 40, -20), 1.7, 1.7);
    const lengkung = new CatmullRomCurve3(
      [
        [-24.5, 64, 21],
        [-26, 66, 4],
        [-23, 69, -14],
        [-12, 73, -24],
        [0, 74, -26],
        [12, 73, -24],
        [23, 69, -14],
        [26, 66, 4],
        [24.5, 64, 21],
      ].map(([x, y, z]) => v(x!, y!, z!)),
    );
    const lengan = new TubeGeometry(lengkung, 44, 2.2, 10);
    kayu.push(lengan);
    const g = new Group();
    const dudukan = new RoundedBoxGeometry(46, jok === 'kain' ? 7 : 3.4, 43, 4, 1.6);
    dudukan.translate(0, jok === 'kain' ? 44.5 : 43, 0);
    const punggung = (y0: number, y1: number) => {
      const P: number[] = [];
      const U: number[] = [];
      const I: number[] = [];
      for (let i = 0; i <= 20; i++) {
        const a = -1.02 + (i / 20) * 2.04;
        for (const [k, y] of [y0, y1].entries()) {
          P.push(Math.sin(a) * 24, y - Math.abs(a) * 3, -2 - Math.cos(a) * 22.5);
          U.push(i / 20, k);
        }
        if (i < 20) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      const b = new BufferGeometry();
      b.setAttribute('position', new BufferAttribute(new Float32Array(P), 3));
      b.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2));
      b.setIndex(I);
      b.computeVertexNormals();
      return b;
    };
    const rapi = kayu.map((x) => (x.index ? x.toNonIndexed() : x));
    if (jok !== 'kain') rapi.push(dudukan.index ? dudukan.toNonIndexed() : dudukan);
    this.tambah(mergeGeometries(rapi)!, this.bahan.kayu, g);
    if (jok === 'kain') this.tambah(dudukan, this.bahan.kain, g);
    if (jok === 'rotan') {
      const p = this.tambah(punggung(54, 73), this.bahan.rotan, g);
      p.castShadow = true;
    }
    return g;
  }

  private bangun(r: Rancangan) {
    for (const m of this.meja.children) (m as Mesh).geometry.dispose();
    this.meja.clear();
    const b = this.bahan;
    const kunci = `${r.papan}-${r.tepi}`;
    let t = this.tekstur.get(kunci);
    if (!t) {
      t = teksturPapan(r.papan, r.tepi === 'alami');
      this.tekstur.set(kunci, t);
      // Simpan beberapa papan terakhir saja
      const lama = this.tekstur.keys().next().value!;
      if (this.tekstur.size > 6) {
        this.tekstur.get(lama)!.dispose();
        this.tekstur.delete(lama);
      }
    }
    b.papan.map = t;
    b.papan.needsUpdate = true;
    const w = warnaKayu[r.warna]!;
    b.papan.color.set(w.hex);
    b.kayu.color.set(w.contoh);

    const tebal = r.jenis === 'makan' ? 6.5 : r.jenis === 'kopi' ? 6 : 7;
    const top = this.tambah(papan(r, tebal), b.papan);
    top.position.y = r.t;
    const h = r.t - tebal;
    const tepi = garisTepi(r);
    const kopi = r.jenis === 'kopi';
    // Balok dengan arah serat tegak supaya gubalnya ada di sisi kiri dan kanan
    const balok = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const g = new BoxGeometry(w, h, d);
      const uv = g.attributes.uv!;
      const p = g.attributes.position!;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(i, 0.35 + p.getY(i) / 260, d > w ? p.getZ(i) / d + 0.5 : p.getX(i) / w + 0.5);
      g.translate(x, y, z);
      return this.tambah(g, b.papan);
    };
    const besi = (w: number, h: number, d: number, x: number, y: number, z: number, rx = 0) => {
      const g = new BoxGeometry(w, h, d);
      if (rx) g.rotateX(rx);
      g.translate(x, y, z);
      this.tambah(g, b.besi);
    };
    const jarak = r.p * (kopi ? 0.24 : r.p > 200 ? 0.33 : 0.35);
    for (const s of [-1, 1]) {
      const x = s * jarak;
      const [a, z] = tepi(x / r.p + 0.5);
      const lebar = (z - a) * (r.jenis === 'bangku' ? 0.86 : 0.72);
      const c = (a + z) / 2;
      if (r.kaki === 'papan') balok(r.jenis === 'makan' ? 9 : 7, h, lebar, x, h / 2, c);
      else if (r.kaki === 'bingkai') {
        const e = r.jenis === 'makan' ? 5 : 3;
        for (const k of [-1, 1]) besi(e * 1.6, h, e, x, h / 2, c + (k * (lebar - e)) / 2);
        besi(e * 1.6, e, lebar - 2 * e, x, e / 2, c);
        besi(e * 1.6, e, lebar - 2 * e, x, h - e / 2, c);
      } else if (r.kaki === 'silang') {
        const e = r.jenis === 'makan' ? 6 : 4;
        const sudut = Math.atan2(lebar - e, h);
        const pj = Math.hypot(lebar - e, h) - Math.tan(sudut) * e * 0.5;
        for (const k of [-1, 1]) besi(e * 1.5, pj, e, x + k * 0.05, h / 2, c, k * sudut);
        besi(e * 1.5, 2, lebar, x, 1, c);
        besi(e * 1.5, 2, lebar, x, h - 1, c);
      } else
        for (const k of [-1, 1]) {
          const g = new CylinderGeometry(r.jenis === 'makan' ? 4 : 3, 2, h, 20);
          g.translate(s * jarak * 1.18, h / 2, c + k * lebar * 0.42);
          this.tambah(g, b.kayu);
        }
    }

    // Kursi
    this.duduk.clear();
    const n = perSisi(r);
    if (n) {
      let k = this.kursi.get(r.jok);
      if (!k) this.kursi.set(r.jok, (k = this.buatKursi(r.jok)));
      const ruas = (r.p - 30) / n;
      for (const s of [-1, 1]) {
        if (s === 1 && r.duduk === 'bangku') {
          const pj = r.p - 40;
          const g = papan({ ...r, jenis: 'bangku', p: pj, l: 36, papan: r.papan + 1 }, 6);
          const m = this.tambah(g, b.papan, this.duduk);
          m.position.set(0, 45, r.l / 2 + 12);
          m.userData.s = s;
          for (const e of [-1, 1]) {
            const q = new BoxGeometry(6, 39, 28);
            q.translate((e * pj) / 3, -25.5, 0);
            const kk = this.tambah(q, b.kayu, this.duduk);
            kk.position.copy(m.position);
            kk.userData.s = s;
          }
          continue;
        }
        for (let i = 0; i < n; i++) {
          const c = k.clone();
          c.position.set((i - (n - 1) / 2) * ruas, 0, s * (r.l / 2 + 15));
          c.rotation.y = s > 0 ? Math.PI : 0;
          c.userData.s = s;
          this.duduk.add(c);
        }
      }
      for (const c of this.duduk.children) c.userData.z = c.position.z;
    }
    this.kontak.scale.set(r.p * 1.35, (r.l + (n ? 110 : 10)) * 1.35, 1);
  }

  perbarui(r: Rancangan) {
    const dulu = this.ini;
    if (dulu && (dulu.duduk !== r.duduk || dulu.jenis !== r.jenis || dulu.jok !== r.jok))
      this.kini.geser = 1;
    this.ini = r;
    const tanda = JSON.stringify(r);
    if (tanda !== this.tanda) this.bangun(r);
    this.tanda = tanda;
    this.jalan();
  }

  atur(t: Tata) {
    if (t.w !== this.tata.w || t.h !== this.tata.h) this.r.setSize(t.w, t.h, false);
    this.tata = t;
    if (this.ini) this.kini.jauh = this.jauhTuju(); // layar diputar atau diubah ukurannya
    this.gambar();
  }

  /** Putar meja dari tarikan jari/mouse (radian) */
  putar(az: number, el = 0) {
    this.tuju.az += az;
    this.tuju.el = Math.min(1.3, Math.max(0.1, this.tuju.el + el));
    this.jalan();
  }
  get dariAtas() {
    return this.tuju.el > 0.9;
  }
  atas(ya: boolean) {
    this.tuju.el = ya ? 1.3 : 0.27;
    this.tuju.az = ya
      ? Math.round((this.tuju.az - SUDUT) / Math.PI) * Math.PI + SUDUT
      : this.tuju.az - SUDUT - 0.52;
    this.jalan();
  }

  private jalan() {
    if (this.raf || !this.ini) return;
    this.lalu = performance.now();
    const langkah = (now: number) => {
      this.raf = 0;
      const d = this.diam ? 1 : 1 - Math.exp(-(now - this.lalu) / 170);
      const lin = this.diam ? 1 : (now - this.lalu) / 750;
      // HP yang keberatan: turunkan ketajaman supaya gerakannya tetap lancar
      if (now - this.lalu > 45 && ++this.lambat === 12 && this.r.getPixelRatio() > 1)
        this.r.setPixelRatio(1);
      this.lalu = now;
      const k = this.kini;
      const u = this.jauhTuju();
      if (!k.jauh || this.diam) k.jauh = u;
      k.az += (this.tuju.az - k.az) * d;
      k.el += (this.tuju.el - k.el) * d;
      k.jauh += (u - k.jauh) * d;
      k.geser = Math.max(0, k.geser - lin);
      this.gambar();
      if (
        Math.abs(this.tuju.az - k.az) > 0.001 ||
        Math.abs(this.tuju.el - k.el) > 0.001 ||
        Math.abs(u - k.jauh) > 0.4 ||
        k.geser > 0
      )
        this.raf = requestAnimationFrame(langkah);
    };
    this.raf = requestAnimationFrame(langkah);
  }

  /** Jarak pandang mengikuti setengah perubahan ukuran, jadi meja panjang tetap tampak lebih panjang */
  private jauhTuju() {
    const r = this.ini!;
    const acuan = r.jenis === 'makan' ? 220 : r.jenis === 'kopi' ? 90 : 160;
    const p = Math.max(r.p, (acuan + r.p) / 2);
    const n = perSisi(r);
    const { w, h, atas, kanan, bawah } = this.tata;
    const lebar = Math.max(120, w - kanan) * 0.94;
    const tinggi = Math.max(120, h - atas - bawah);
    const tl = p * 0.95 + (r.l + (n ? 90 : 10)) * 0.42;
    const tt = ((n ? 82 : r.t) + (r.l + (n ? 90 : 0)) * 0.42 + p * 0.13 + 14) * 0.8;
    const perCm = Math.min(lebar / tl, tinggi / tt, Math.max(5.2, h / 170));
    return h / (2 * Math.tan((this.cam.fov * Math.PI) / 360) * perCm);
  }

  private gambar() {
    const { w, h, atas, kanan, bawah } = this.tata;
    if (w < 2 || h < 2 || !this.ini) return;
    const k = this.kini;
    this.putaran.rotation.y = k.az;
    const g = mulus(k.geser) * 95;
    for (const c of this.duduk.children) c.position.z = c.userData.z + c.userData.s * g;
    const c = this.cam;
    const jauh = k.jauh || this.jauhTuju();
    const target = new Vector3(0, this.ini.t * 0.46, 0);
    c.aspect = w / h;
    const a = SUDUT;
    c.position
      .set(Math.sin(a) * Math.cos(k.el), Math.sin(k.el), Math.cos(a) * Math.cos(k.el))
      .multiplyScalar(jauh)
      .add(target);
    c.lookAt(target);
    c.setViewOffset(w, h, kanan / 2, h / 2 - (atas + (h - atas - bawah) / 2), w, h);
    c.updateMatrixWorld();
    this.putaran.updateMatrixWorld();
    this.r.render(this.scene, c);
    this.berubah();
  }

  /** Posisi titik pada meja (cm, ikut berputar) di layar */
  layar(x: number, y: number, z: number): Titik {
    const v = this.putaran.localToWorld(new Vector3(x, y, z)).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.tata.w, y: ((1 - v.y) / 2) * this.tata.h };
  }
  /** Sisi meja yang menghadap pengunjung: [arah x, arah z] */
  depan(): [number, number] {
    const a = this.kini.az - SUDUT;
    return [Math.sin(-a) >= 0 ? 1 : -1, Math.cos(a) >= 0 ? 1 : -1];
  }

  buang() {
    cancelAnimationFrame(this.raf);
    this.tekstur.forEach((t) => t.dispose());
    this.r.dispose();
  }
}
