// Studio 3D di Beranda: sudut dinding dua warna seperti di foto produknya, dengan kabinet yang pintu dan lacinya bisa dibuka.
// Semua satuan sentimeter. Digambar hanya saat ada perubahan atau gerakan.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Path,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  RepeatWrapping,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  jumlahDaun,
  jumlahLaci,
  lebarTv,
  tinggiKaki,
  warnaDinding,
  warnaKayu,
  type Muka,
  type Rancangan,
} from './kabinet';

export type Titik = { x: number; y: number };
/** Ruang kosong untuk kabinet di dalam kanvas, dan letak garis sudut dinding (0..1 dari lebar kanvas) */
export type Tata = {
  w: number;
  h: number;
  atas: number;
  kanan: number;
  bawah: number;
  sudut: number;
};

/** Bagian yang bisa dibuka: pintu berputar di engselnya, laci maju */
type Gerak = { g: Group; kolom: number; putar: number; maju: number; tunda: number };

const TEBAL = 2.4;
/** Miring kedua dinding terhadap layar; jumlahnya siku. Dinding kiri sejajar dengan arah awal kabinet. */
const MIRING_KIRI = 0.42;
const MIRING_KANAN = Math.PI / 2 - MIRING_KIRI;

/** Anyaman rotan: kotak segi delapan dengan lubang, digambar sekali lalu diulang */
function teksturRotan() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const garis = (a: number, b: number, d: number, e: number, w: number, s: string) => {
    x.strokeStyle = s;
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(d, e);
    x.stroke();
  };
  for (let i = -1; i < 5; i++) {
    const p = i * 32 + 16;
    for (const [w, s] of [
      [11, '#a98a55'],
      [8, '#e6cf9f'],
    ] as const) {
      garis(p - 48, 0, p + 80, 128, w * 0.55, s);
      garis(p + 48, 0, p - 80, 128, w * 0.55, s);
    }
  }
  for (let i = 0; i < 4; i++) {
    const p = i * 32 + 16;
    for (const [w, s] of [
      [13, '#a98a55'],
      [10, '#efdcb2'],
    ] as const) {
      garis(0, p, 128, p, w, s);
      garis(p, 0, p, 128, w, s);
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Serat jati: garis tipis memanjang yang sedikit bergelombang, putih supaya warnanya mengikuti finishing */
function teksturKayu() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d')!;
  x.fillStyle = '#f3efe9';
  x.fillRect(0, 0, 1024, 512);
  let n = 7;
  const acak = () => (n = (n * 16807) % 2147483647) / 2147483647;
  // Gelombangnya kelipatan penuh supaya ujung kiri dan kanan tersambung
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
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Ubin lantai abu bernat tipis */
function teksturLantai() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  x.fillStyle = '#b9bab5';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const g = 170 + ((i * 7919) % 34);
    x.fillStyle = `rgba(${g},${g},${g - 5},.35)`;
    x.fillRect((i * 5077) % 256, (i * 3571) % 256, 3, 3);
  }
  x.strokeStyle = '#a2a39e';
  x.lineWidth = 1.6;
  x.strokeRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

const kotakBulat = (s: Shape | Path, w: number, h: number, r: number) => {
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};

export class Studio {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(26, 1, 20, 6000);
  private kabinet = new Group();
  private ruang = new Group();
  private bahan = {
    kayu: new MeshStandardMaterial({ roughness: 0.56 }),
    dalam: new MeshStandardMaterial({ roughness: 0.75 }),
    rotan: new MeshStandardMaterial({ roughness: 0.85, side: DoubleSide, alphaTest: 0.4 }),
    logam: new MeshStandardMaterial({ color: '#c9a45c', roughness: 0.32, metalness: 0.75 }),
    layar: new MeshStandardMaterial({ color: '#0d0f10', roughness: 0.22 }),
    kiri: new MeshStandardMaterial({ roughness: 0.95 }),
    kanan: new MeshStandardMaterial({ roughness: 0.95 }),
    pilih: new MeshBasicMaterial({ color: '#1f6b51', transparent: true, opacity: 0.24 }),
  };
  private bayang: Mesh;
  private gerak: Gerak[] = [];
  private buka: number[] = [];
  private tata: Tata = { w: 1, h: 1, atas: 0, kanan: 0, bawah: 0, sudut: 0.5 };
  private ini: Rancangan | null = null;
  private tanda = '';
  private terpilih = -1;
  private raf = 0;
  private lalu = 0;
  private lambat = 0;
  private diam: boolean;
  private kini = { az: -1.1, el: 0.12, jauh: 0 };
  private tuju = { az: -0.42, el: 0.17 };

  constructor(
    canvas: HTMLCanvasElement,
    siap: () => void,
    private berubah: () => void,
  ) {
    this.diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    this.scene.add(this.kabinet, this.ruang);
    this.bangunRuang();

    const serat = teksturKayu();
    this.bahan.kayu.map = this.bahan.dalam.map = serat;
    this.bahan.rotan.map = teksturRotan();

    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(64, 64, 6, 64, 64, 63);
    g.addColorStop(0, 'rgba(0,0,0,.8)');
    g.addColorStop(0.6, 'rgba(0,0,0,.3)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    this.bayang = new Mesh(
      new PlaneGeometry(1, 1),
      new MeshBasicMaterial({
        map: new CanvasTexture(c),
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    );
    this.bayang.rotation.x = -Math.PI / 2;
    this.bayang.position.y = 0.3;
    this.kabinet.add(this.bayang);
    siap();
  }

  /** Dua dinding bertemu di belakang kabinet; letak sudutnya diatur di gambar() */
  private bangunRuang() {
    const b = this.bahan;
    const plin = new MeshStandardMaterial({ color: '#f2f2ee', roughness: 0.8 });
    for (const [s, m] of [
      [-1, b.kiri],
      [1, b.kanan],
    ] as const) {
      const g = new Group();
      const dinding = new Mesh(new PlaneGeometry(3000, 1400), m);
      dinding.position.set(s * 1500, 700, 0);
      const lis = new Mesh(new BoxGeometry(3000, 9, 1.6), plin);
      lis.position.set(s * 1500, 4.5, 0.8);
      dinding.receiveShadow = lis.receiveShadow = true;
      g.add(dinding, lis);
      g.rotation.y = s < 0 ? MIRING_KIRI : -MIRING_KANAN;
      this.ruang.add(g);
    }
    const t = teksturLantai();
    t.repeat.set(90, 90);
    const lantai = new Mesh(
      new PlaneGeometry(5400, 5400),
      new MeshStandardMaterial({ map: t, roughness: 0.6 }),
    );
    lantai.rotation.x = -Math.PI / 2;
    lantai.receiveShadow = true;
    this.scene.add(lantai);

    this.scene.add(new HemisphereLight('#ffffff', '#cfcdc6', 2.75));
    const l = new DirectionalLight('#fffaf4', 2.2);
    l.position.set(-330, 520, 520);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, {
      left: -330,
      right: 330,
      top: 330,
      bottom: -330,
      near: 50,
      far: 1500,
    });
    l.shadow.radius = 5;
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.6;
    this.scene.add(l, l.target);
    const isi = new DirectionalLight('#eef3f1', 0.7);
    isi.position.set(420, 200, 420);
    this.scene.add(isi);
  }

  private mesh(g: BufferGeometry, m: Material, ke: Group, kolom = -1) {
    const x = new Mesh(g, m);
    x.castShadow = x.receiveShadow = true;
    x.userData.kolom = kolom;
    ke.add(x);
    return x;
  }

  /** Papan kayu; seratnya mengikuti sisi terpanjang */
  private papan(w: number, h: number, d: number, x = 0, y = 0, z = 0, bulat = 0) {
    const g = bulat ? new RoundedBoxGeometry(w, h, d, 2, bulat) : new BoxGeometry(w, h, d);
    this.serat(g, w >= h);
    g.translate(x, y, z);
    return g.index ? g.toNonIndexed() : g;
  }
  /** UV dari posisi (cm) supaya serat kayu berukuran sama di semua bagian */
  private serat(g: BufferGeometry, rebah: boolean, geser = 0) {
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
  }

  private pintu(muka: Muka, w: number, h: number, knopDi: number, k: number, ke: Group) {
    const kayu: BufferGeometry[] = [];
    const T = 2.2;
    const b = muka === 'rotan' || muka === 'kisi' ? Math.min(5, w * 0.16) : 0;
    if (b) {
      kayu.push(
        this.papan(b, h, T, -w / 2 + b / 2),
        this.papan(b, h, T, w / 2 - b / 2),
        this.papan(w - 2 * b, b, T, 0, h / 2 - b / 2),
        this.papan(w - 2 * b, b, T, 0, -h / 2 + b / 2),
      );
    }
    if (muka === 'rotan') {
      const g = new PlaneGeometry(w - 2 * b, h - 2 * b);
      const uv = g.attributes.uv!;
      // Satu kotak anyaman kira-kira 1,6 cm, diperbesar sedikit supaya terlihat dari jauh
      for (let i = 0; i < uv.count; i++)
        uv.setXY(i, (uv.getX(i) * (w - 2 * b)) / 8, (uv.getY(i) * (h - 2 * b)) / 8);
      this.mesh(g, this.bahan.rotan, ke, k);
    } else if (muka === 'kisi') {
      const isi = h - 2 * b;
      const n = Math.max(3, Math.round(isi / 3.4));
      for (let i = 0; i < n; i++) {
        const g = new BoxGeometry(w - 2 * b, 2.5, 0.8);
        this.serat(g, true, i * 0.13);
        g.rotateX(-0.6);
        g.translate(0, -isi / 2 + ((i + 0.5) * isi) / n, 0);
        kayu.push(g.toNonIndexed());
      }
    } else if (muka === 'salur') {
      kayu.push(this.papan(w, h, T - 1, 0, 0, -0.5));
      const n = Math.max(4, Math.round(w / 2.4));
      for (let i = 0; i < n; i++) {
        const g = new CylinderGeometry(w / n / 2, w / n / 2, h, 8, 1, true, -Math.PI / 2, Math.PI);
        this.serat(g, false, i * 0.21);
        g.translate(-w / 2 + ((i + 0.5) * w) / n, 0, T / 2 - 0.6);
        kayu.push(g.toNonIndexed());
      }
    } else kayu.push(this.papan(w, h, T, 0, 0, 0, 0.5));
    this.mesh(mergeGeometries(kayu)!, this.bahan.kayu, ke, k);
    this.knop(knopDi * (w / 2 - 2.6), 0, T / 2, k, ke);
  }
  private knop(x: number, y: number, z: number, k: number, ke: Group) {
    const g = new SphereGeometry(1.15, 16, 12);
    g.scale(1, 1, 0.8);
    g.translate(x, y, z + 1);
    this.mesh(g, this.bahan.logam, ke, k);
  }

  private bangun(r: Rancangan) {
    for (const c of [...this.kabinet.children]) {
      if (c === this.bayang) continue;
      c.traverse((x) => x instanceof Mesh && x.geometry.dispose());
      this.kabinet.remove(c);
    }
    this.gerak = [];
    const b = this.bahan;
    const w = warnaKayu[r.warna]!;
    b.kayu.color.set(w.hex);
    b.dalam.color.set(w.hex).multiplyScalar(0.72);
    const d = warnaDinding[r.dinding]!;
    b.kiri.color.set(d.kiri);
    b.kanan.color.set(d.kanan);
    this.scene.background = new Color(d.kiri);

    const kaki = tinggiKaki(r);
    const h = r.t - kaki;
    const tengah = kaki + h / 2;
    const badan = new Group();
    this.kabinet.add(badan);

    // Bodi: gelang kayu bersudut bulat yang ditarik ke belakang
    const R = Math.min(6.5, h * 0.18, r.p * 0.14);
    const s = kotakBulat(new Shape(), r.p, h, R) as Shape;
    s.holes.push(kotakBulat(new Path(), r.p - 2 * TEBAL, h - 2 * TEBAL, R - TEBAL * 0.75) as Path);
    const bodi = new ExtrudeGeometry(s, {
      depth: r.l - 0.8,
      bevelEnabled: true,
      bevelSize: 0.4,
      bevelThickness: 0.4,
      bevelSegments: 2,
      curveSegments: 10,
    });
    bodi.translate(0, tengah, -r.l / 2 + 0.4);
    this.serat(bodi, true, 0.3);
    this.mesh(bodi, b.kayu, badan);
    const dw = r.p - 2 * TEBAL;
    const dh = h - 2 * TEBAL;
    this.mesh(this.papan(dw + 1, dh + 1, 0.8, 0, tengah, -r.l / 2 + 1.2), b.dalam, badan);

    // Kaki
    if (r.kaki === 'kotak')
      this.mesh(this.papan(r.p - 12, kaki, r.l - 9, 0, kaki / 2, -1), b.dalam, badan);
    else {
      const kayu: BufferGeometry[] = [];
      const miring = r.kaki === 'miring' ? 0.24 : 0;
      const ax = r.p / 2 - Math.min(18, r.p * 0.17);
      const az = r.l / 2 - 6;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const g = new CylinderGeometry(2.5, 1.5, kaki / Math.cos(miring), 16);
          this.serat(g, false);
          g.applyMatrix4(new Matrix4().makeRotationZ(sx * miring));
          g.applyMatrix4(new Matrix4().makeRotationX(-sz * miring * 0.45));
          g.translate(sx * (ax + (Math.tan(miring) * kaki) / 2), kaki / 2 + 0.2, sz * az);
          kayu.push(g.toNonIndexed());
        }
        kayu.push(this.papan(3.4, 2.6, r.l - 10, sx * ax, kaki - 1.3, 0));
      }
      this.mesh(mergeGeometries(kayu)!, b.kayu, badan);
    }

    // Kolom
    const n = r.muka.length;
    const kw = (dw - (n - 1) * 1.8) / n;
    const sekat: BufferGeometry[] = [];
    const depan = r.l / 2 - 2;
    r.muka.forEach((m, k) => {
      const cx = -dw / 2 + kw / 2 + k * (kw + 1.8);
      if (k) sekat.push(this.papan(1.8, dh, r.l - 3, cx - kw / 2 - 0.9, tengah, -0.7));
      const g = new Group();
      badan.add(g);
      if (m === 'laci') {
        const jumlah = jumlahLaci(r);
        const lh = dh / jumlah;
        for (let i = 0; i < jumlah; i++) {
          const laci = new Group();
          laci.position.set(cx, tengah + dh / 2 - (i + 0.5) * lh, depan);
          g.add(laci);
          this.mesh(this.papan(kw - 0.5, lh - 0.6, 2.2, 0, 0, 0, 0.45), b.kayu, laci, k);
          const dl = r.l - 7;
          const t = lh * 0.6;
          const y = -lh * 0.12;
          this.mesh(
            mergeGeometries([
              this.papan(1, t, dl, -kw / 2 + 2, y, -dl / 2),
              this.papan(1, t, dl, kw / 2 - 2, y, -dl / 2),
              this.papan(kw - 4, t, 1, 0, y, -dl),
              this.papan(kw - 4, 0.8, dl, 0, y - t / 2, -dl / 2),
            ])!,
            b.dalam,
            laci,
            k,
          );
          for (const x of kw > 46 ? [-kw * 0.28, kw * 0.28] : [0]) this.knop(x, 0, 1.1, k, laci);
          // Laci atas terbuka lebih jauh supaya semua isinya kelihatan
          this.gerak.push({
            g: laci,
            kolom: k,
            putar: 0,
            maju: (r.l - 10) * (0.35 + (0.5 * (i + 1)) / jumlah),
            tunda: i * 0.07,
          });
        }
      } else {
        // Rak di belakang pintu atau rak terbuka
        const rak = Math.max(1, Math.round(dh / 38));
        for (let i = 1; i <= rak; i++)
          sekat.push(
            this.papan(kw, 1.6, r.l - 6, cx, tengah - dh / 2 + (i * dh) / (rak + 1), -1.6),
          );
        if (m === 'rak') {
          this.hiasan(cx, tengah - dh / 2, kw, dh / (rak + 1), rak, k, g);
        } else {
          const daun = jumlahDaun(r);
          const pw = kw / daun;
          for (let i = 0; i < daun; i++) {
            const kiri = daun === 2 ? i === 0 : cx <= 0;
            const engsel = new Group();
            const x0 = cx - kw / 2 + i * pw;
            engsel.position.set(kiri ? x0 : x0 + pw, tengah, depan);
            const isi = new Group();
            isi.position.x = ((kiri ? 1 : -1) * pw) / 2;
            engsel.add(isi);
            g.add(engsel);
            this.pintu(m, pw - 0.5, dh - 0.5, kiri ? 1 : -1, k, isi);
            this.gerak.push({
              g: engsel,
              kolom: k,
              putar: (kiri ? -1 : 1) * 1.85,
              maju: 0,
              tunda: i * 0.05,
            });
          }
        }
      }
    });
    if (sekat.length) this.mesh(mergeGeometries(sekat)!, b.dalam, badan);
    // Bidang bening supaya kolom mana pun bisa ditekan, termasuk rak terbuka
    r.muka.forEach((_, k) => {
      const m = new Mesh(new PlaneGeometry(kw, dh), b.pilih);
      m.position.set(-dw / 2 + kw / 2 + k * (kw + 1.8), tengah, r.l / 2 + 0.2);
      m.userData.kolom = k;
      m.userData.sorot = true;
      m.visible = false;
      badan.add(m);
    });

    if (r.tv) {
      const tw = lebarTv(r.tv);
      const th = (tw * 9) / 16;
      const g = new Group();
      g.position.set(0, r.t + 5, -r.l * 0.12);
      this.mesh(
        new RoundedBoxGeometry(tw + 1.6, th + 1.6, 3, 2, 0.6).translate(0, th / 2 + 0.8, 0),
        b.layar,
        g,
      );
      for (const x of [-1, 1])
        this.mesh(new BoxGeometry(2, 6, r.l * 0.55).translate(x * tw * 0.36, -2, 0), b.layar, g);
      this.kabinet.add(g);
    }
    this.bayang.scale.set(r.p * 1.35, r.l * 2.1, 1);
  }

  /** Buku dan mangkuk kecil supaya ukuran raknya terbaca */
  private hiasan(
    cx: number,
    y0: number,
    kw: number,
    th: number,
    rak: number,
    k: number,
    ke: Group,
  ) {
    const warna = ['#e9e4d8', '#2d6b55', '#c98b52', '#34466a', '#d9cdb4'];
    for (let i = 0; i <= rak; i++) {
      const y = y0 + i * th + (i ? 0.8 : 0);
      const tinggi = Math.min(20, th * 0.66);
      if (i % 2) {
        const g = new CylinderGeometry(tinggi * 0.36, tinggi * 0.22, tinggi * 0.55, 24);
        g.translate(cx + kw * 0.12, y + tinggi * 0.275, -2);
        this.mesh(g, new MeshStandardMaterial({ color: '#d8d5cc', roughness: 0.7 }), ke, k);
        continue;
      }
      let x = cx - kw * 0.38;
      for (let j = 0; j < 5 && x < cx + kw * 0.2; j++) {
        const t = 2.2 + ((j * 13 + i * 7) % 4) * 0.5;
        const hh = tinggi * (0.82 + ((j * 7 + i) % 4) * 0.06);
        const g = new BoxGeometry(t, hh, Math.min(15, kw * 0.5));
        g.translate(x + t / 2, y + hh / 2, -2);
        this.mesh(
          g,
          new MeshStandardMaterial({ color: warna[(i + j) % 5]!, roughness: 0.85 }),
          ke,
          k,
        );
        x += t + 0.25;
      }
    }
  }

  perbarui(r: Rancangan, terpilih: number) {
    const lama = this.ini;
    this.ini = r;
    this.terpilih = terpilih;
    const tanda = JSON.stringify(r);
    if (tanda !== this.tanda) {
      if (!lama || lama.jenis !== r.jenis) this.buka = [];
      const posisi = this.gerak.map((g) => [g.kolom, this.nilai.get(g.g) ?? 0] as const);
      this.bangun(r);
      // Bagian yang sudah terbuka tetap terbuka setelah ukurannya diubah
      for (const g of this.gerak) {
        const p = posisi.find(([k]) => k === g.kolom);
        this.nilai.set(g.g, p ? p[1] : 0);
      }
    }
    this.tanda = tanda;
    this.jalan();
  }
  private nilai = new WeakMap<Group, number>();

  atur(t: Tata) {
    if (t.w !== this.tata.w || t.h !== this.tata.h) this.r.setSize(t.w, t.h, false);
    this.tata = t;
    if (this.ini) this.kini.jauh = this.jauhTuju();
    this.gambar();
  }

  putar(az: number, el = 0) {
    this.tuju.az += az;
    this.tuju.el = Math.min(0.7, Math.max(0.04, this.tuju.el + el));
    this.jalan();
  }
  /** Buka atau tutup satu kolom, atau semuanya bila kolom = -1 */
  bukaKolom(kolom: number, ya?: boolean) {
    const n = this.ini?.muka.length ?? 0;
    if (kolom < 0) for (let i = 0; i < n; i++) this.buka[i] = ya ? 1 : 0;
    else this.buka[kolom] = (ya ?? !this.buka[kolom]) ? 1 : 0;
    this.jalan();
  }
  get adaTerbuka() {
    return !!this.ini?.muka.some((m, i) => m !== 'rak' && this.buka[i]);
  }
  /** Kolom di titik layar (px dalam kanvas), -1 bila tidak kena */
  kena(x: number, y: number) {
    const c = new Raycaster();
    c.setFromCamera(new Vector2((x / this.tata.w) * 2 - 1, 1 - (y / this.tata.h) * 2), this.cam);
    const h = c.intersectObject(this.kabinet, true).find((i) => i.object.userData.kolom >= 0);
    return (h?.object.userData.kolom as number) ?? -1;
  }

  private jalan() {
    if (this.raf || !this.ini) return;
    this.lalu = performance.now();
    const langkah = (now: number) => {
      this.raf = 0;
      const dt = now - this.lalu;
      const d = this.diam ? 1 : 1 - Math.exp(-dt / 170);
      // HP yang keberatan: turunkan ketajaman supaya gerakannya tetap lancar
      if (dt > 45 && ++this.lambat === 12 && this.r.getPixelRatio() > 1) this.r.setPixelRatio(1);
      this.lalu = now;
      const k = this.kini;
      const u = this.jauhTuju();
      if (!k.jauh || this.diam) k.jauh = u;
      k.az += (this.tuju.az - k.az) * d;
      k.el += (this.tuju.el - k.el) * d;
      k.jauh += (u - k.jauh) * d;
      let sibuk =
        Math.abs(this.tuju.az - k.az) > 0.001 ||
        Math.abs(this.tuju.el - k.el) > 0.001 ||
        Math.abs(u - k.jauh) > 0.4;
      for (const g of this.gerak) {
        const tuju = this.buka[g.kolom] ?? 0;
        let v = this.nilai.get(g.g) ?? 0;
        v += (tuju - v) * (this.diam ? 1 : d * (1 - g.tunda));
        if (Math.abs(tuju - v) < 0.002) v = tuju;
        else sibuk = true;
        this.nilai.set(g.g, v);
      }
      this.gambar();
      if (sibuk) this.raf = requestAnimationFrame(langkah);
    };
    this.raf = requestAnimationFrame(langkah);
  }

  /** Jarak kamera supaya kabinet (dan TV-nya) muat di ruang kosong */
  private jauhTuju() {
    const r = this.ini!;
    const acuan = { tv: 180, bufet: 150, nakas: 70, lemari: 120 }[r.jenis];
    const p = Math.max(r.p, (acuan + r.p) / 2, r.tv ? lebarTv(r.tv) : 0);
    const { w, h, atas, kanan, bawah } = this.tata;
    const lebar = Math.max(110, w - kanan) * 0.86;
    const tinggi = Math.max(110, h - atas - bawah);
    const terbuka = this.adaTerbuka ? 26 : 0;
    const tl = p * 0.96 + r.l * 0.55 + terbuka;
    const tt = this.puncak(r) * 1.04 + r.l * 0.35 + p * 0.07;
    const perCm = Math.min(lebar / tl, tinggi / tt, h / 105);
    return h / (2 * Math.tan((this.cam.fov * Math.PI) / 360) * perCm);
  }
  private puncak = (r: Rancangan) => r.t + (r.tv ? (lebarTv(r.tv) * 9) / 16 + 7 : 0);

  private gambar() {
    const { w, h, atas, kanan, bawah, sudut } = this.tata;
    if (w < 2 || h < 2 || !this.ini) return;
    const k = this.kini;
    this.kabinet.rotation.y = -k.az;
    for (const g of this.gerak) {
      const v = this.nilai.get(g.g) ?? 0;
      if (g.putar) g.g.rotation.y = g.putar * v;
      else g.g.position.z = this.ini.l / 2 - 2 + g.maju * v;
    }
    this.kabinet.traverse((m) => {
      if (m.userData.sorot)
        m.visible = m.userData.kolom === this.terpilih && !this.buka[this.terpilih];
    });
    const c = this.cam;
    const jauh = k.jauh || this.jauhTuju();
    const y = this.puncak(this.ini) * 0.47;
    c.aspect = w / h;
    c.position.set(0, y + Math.sin(k.el) * jauh, Math.cos(k.el) * jauh);
    c.lookAt(0, y, 0);
    c.setViewOffset(w, h, kanan / 2, h / 2 - (atas + (h - atas - bawah) / 2), w, h);
    c.updateMatrixWorld();
    // Garis sudut dinding diletakkan di posisi layar yang diminta, sejauh mungkin ke belakang sampai kabinet
    // bisa berputar penuh tanpa menembus dinding kiri maupun kanan
    const D = Math.cos(k.el) * jauh;
    const q = ((sudut * w - (w - kanan) / 2) / h) * 2 * Math.tan((c.fov * Math.PI) / 360);
    const R = Math.hypot(this.ini.p, this.ini.l) / 2 + 8;
    const z = Math.max(
      (R + q * D * Math.sin(MIRING_KIRI)) / (Math.cos(MIRING_KIRI) - q * Math.sin(MIRING_KIRI)),
      (R - q * D * Math.sin(MIRING_KANAN)) / (Math.cos(MIRING_KANAN) + q * Math.sin(MIRING_KANAN)),
    );
    this.ruang.position.set(q * (D + z), 0, -z);
    this.scene.updateMatrixWorld();
    this.r.render(this.scene, c);
    this.berubah();
  }

  /** Titik pada kabinet (cm, ikut berputar) di layar */
  layar(x: number, y: number, z: number): Titik {
    const v = this.kabinet.localToWorld(new Vector3(x, y, z)).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.tata.w, y: ((1 - v.y) / 2) * this.tata.h };
  }
  /** Sisi kabinet yang menghadap pengunjung: [arah x, arah z] */
  depan(): [number, number] {
    return [Math.sin(this.kini.az) >= 0 ? 1 : -1, Math.cos(this.kini.az) >= 0 ? 1 : -1];
  }

  buang() {
    cancelAnimationFrame(this.raf);
    this.bahan.rotan.map?.dispose();
    this.r.dispose();
  }
}
