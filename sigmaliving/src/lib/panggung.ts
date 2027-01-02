// Ruang 3D yang dibangun bertahap: bata, plester, plafon, panel & lampu, lalu furnitur.
// Satuan meter. Ruang terbuka di depan (+z) seperti panggung. Digambar hanya saat ada gerakan.
import {
  AdditiveBlending,
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  RepeatWrapping,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
  type Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { panelRakit, type JenisRuang, type Pilihan } from './rakit';

// Ukuran ruang yang sedang digambar, diganti lewat aturUkuran()
let [W, D, H] = [4.4, 3, 2.8];
let [KI, KA, BLK] = [-W / 2, W / 2, -D / 2];
function aturUkuran({ lebar, panjang, tinggi }: Pilihan) {
  [W, D, H] = [lebar / 10, panjang / 10, tinggi / 10];
  [KI, KA, BLK] = [-W / 2, W / 2, -D / 2];
}
const AZ_MAKS = 0.34;

/** Satu bagian yang muncul (atau pergi) pada tahap tertentu */
type Bagian = {
  o: Object3D;
  mulai: number;
  sampai: number;
  jeda: number;
  dari: [number, number, number];
  asal: [number, number, number];
  n: number;
};

function tekstur(w: number, h: number, isi: (x: CanvasRenderingContext2D) => void, ulang = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  isi(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  if (ulang) t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
const pengacak = (n: number) => () => (n = (n * 16807) % 2147483647) / 2147483647;

/** 1 x 1 m: 4 bata ke samping, 12 baris */
const teksturBata = () =>
  tekstur(512, 512, (x) => {
    const acak = pengacak(11);
    x.fillStyle = '#b5aba0';
    x.fillRect(0, 0, 512, 512);
    const [bw, bh] = [128, 512 / 12];
    for (let b = 0; b < 12; b++)
      for (let k = -1; k < 4; k++) {
        const g = acak();
        x.fillStyle = `hsl(${13 + acak() * 7} ${40 + acak() * 12}% ${40 + g * 13}%)`;
        x.fillRect(k * bw + (b % 2 ? bw / 2 : 0) + 4, b * bh + 4, bw - 8, bh - 8);
        if (k === -1 && b % 2) {
          x.fillRect(3.5 * bw + 4, b * bh + 4, bw / 2, bh - 8);
          x.fillRect(0, b * bh + 4, bw / 2 - 4, bh - 8);
        }
      }
    for (let i = 0; i < 1800; i++) {
      x.fillStyle = `rgba(${acak() > 0.5 ? '255,240,225' : '60,30,20'},${acak() * 0.14})`;
      x.fillRect(acak() * 512, acak() * 512, 2 + acak() * 5, 2);
    }
  });
const teksturSemen = () =>
  tekstur(512, 512, (x) => {
    const acak = pengacak(5);
    x.fillStyle = '#a5a19b';
    x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      const [a, b, r] = [acak() * 512, acak() * 512, 20 + acak() * 70];
      const g = x.createRadialGradient(a, b, 0, a, b, r);
      const c = acak() > 0.5 ? '190,185,178' : '128,123,116';
      g.addColorStop(0, `rgba(${c},.28)`);
      g.addColorStop(1, `rgba(${c},0)`);
      x.fillStyle = g;
      x.fillRect(a - r, b - r, r * 2, r * 2);
    }
  });
/** Granit 60 x 60 cm */
const teksturGranit = () =>
  tekstur(512, 512, (x) => {
    const acak = pengacak(23);
    x.fillStyle = '#e9e5de';
    x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16; i++) {
      let [a, b] = [acak() * 512, acak() * 512];
      x.strokeStyle = `rgba(150,138,122,${0.06 + acak() * 0.12})`;
      x.lineWidth = 1 + acak() * 4;
      x.beginPath();
      x.moveTo(a, b);
      for (let k = 0; k < 6; k++) x.lineTo((a += 30 + acak() * 60), (b += (acak() - 0.4) * 70));
      x.stroke();
    }
    x.strokeStyle = '#bdb6ab';
    x.lineWidth = 3;
    x.strokeRect(0, 0, 512, 512);
  });
/** Serat kayu hampir putih; warnanya dari bahan. Seratnya tegak. */
const teksturKayu = () =>
  tekstur(512, 1024, (x) => {
    const acak = pengacak(7);
    x.fillStyle = '#f4f0ea';
    x.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 170; i++) {
      const [p, a, f] = [acak() * 512, 2 + acak() * 5, acak() * 6.28];
      x.strokeStyle = `rgba(70,38,18,${0.05 + acak() * 0.2})`;
      x.lineWidth = 0.6 + acak() * (i % 9 ? 1.6 : 9);
      for (const s of [-512, 0, 512]) {
        x.beginPath();
        for (let y = 0; y <= 1024; y += 32)
          x.lineTo(p + s + a * Math.sin((y / 1024) * 6.283 + f), y);
        x.stroke();
      }
    }
  });
const teksturMarmer = () =>
  tekstur(512, 512, (x) => {
    const acak = pengacak(31);
    x.fillStyle = '#f3f0ea';
    x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9; i++) {
      let [a, b] = [-20, acak() * 620 - 60];
      x.strokeStyle = `rgba(150,132,108,${0.12 + acak() * 0.28})`;
      x.lineWidth = 0.8 + acak() * 3;
      x.beginPath();
      x.moveTo(a, b);
      while (a < 540) x.lineTo((a += 20 + acak() * 40), (b += (acak() - 0.42) * 46));
      x.stroke();
    }
  });
/** Cahaya yang memudar dari tepi atas ke bawah */
const teksturPendar = () =>
  tekstur(
    64,
    128,
    (x) => {
      const g = x.createLinearGradient(0, 0, 0, 128);
      [1, 0.52, 0.24, 0.08, 0].forEach((a, i) => g.addColorStop(i / 4, `rgba(255,255,255,${a})`));
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 128);
      // Ujung kiri-kanan ikut memudar supaya tidak tampak seperti kotak
      x.globalCompositeOperation = 'destination-in';
      const s = x.createLinearGradient(0, 0, 64, 0);
      s.addColorStop(0, 'rgba(0,0,0,0)');
      s.addColorStop(0.12, '#000');
      s.addColorStop(0.88, '#000');
      s.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = s;
      x.fillRect(0, 0, 64, 128);
    },
    false,
  );

function buatBahan() {
  const m = (color: string, roughness = 0.85, map?: CanvasTexture) =>
    new MeshStandardMaterial({ color, roughness, map: map ?? null });
  const kayu = teksturKayu();
  const emas = m('#d0a04a', 0.3);
  emas.metalness = 0.8;
  const pendar = new MeshBasicMaterial({
    map: teksturPendar(),
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  return {
    bata: m('#ffffff', 0.95, teksturBata()),
    semen: m('#ffffff', 0.95, teksturSemen()),
    granit: m('#ffffff', 0.28, teksturGranit()),
    plester: m('#f1ece5', 0.95),
    putih: m('#fbf8f3', 0.8),
    hollow: m('#2f7d57', 0.55),
    pvc: m('#b87642', 0.5, kayu),
    panel: m('#ffffff', 0.62, kayu),
    terang: m('#e2d6c6', 0.7, kayu),
    kabinet: m('#c6beb5', 0.6),
    marmer: m('#ffffff', 0.25, teksturMarmer()),
    hitam: m('#16161a', 0.25),
    gelap: m('#2b2625', 0.7),
    kain: m('#aaa39c', 0.95),
    sprei: m('#f7f4ef', 0.95),
    daun: m('#5d7f4f', 0.9),
    bunga: m('#f4efe2', 0.95),
    cermin: m('#c9d3d6', 0.08),
    merah: m('#a5122a', 0.9),
    emas,
    lampu: new MeshBasicMaterial({ color: '#ffe0ad', toneMapped: false }),
    pendar,
  };
}
type Bahan = ReturnType<typeof buatBahan>;

/** UV mengikuti ukuran meter supaya tekstur tidak melar */
function ukurUv(g: BufferGeometry, skala: number, rebah = false, geser = 0) {
  const [p, n, uv] = [g.attributes.position!, g.attributes.normal!, g.attributes.uv!];
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    let [a, b] = [x, y];
    if (Math.abs(n.getX(i)) > 0.7) a = z;
    else if (Math.abs(n.getY(i)) > 0.7) b = z;
    if (rebah) [a, b] = [b, a];
    uv.setXY(i, a * skala + geser, b * skala + geser * 0.37);
  }
  return g;
}

export class Panggung {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(30, 1, 0.1, 60);
  private b: Bahan = buatBahan();
  private isi = new Group();
  private bagian: Bagian[] = [];
  private langit = new HemisphereLight('#ffffff', '#cfc4b8', 2.2);
  private siang = new DirectionalLight('#fff6ea', 2.4);
  private titik = [new PointLight('#fff', 0, 6, 1.6), new PointLight('#fff', 0, 6, 1.6)];
  private rangka: Object3D[] = [];
  private tahap = 0;
  private kunci = '';
  private urut = 0;
  private w = 1;
  private h = 1;
  private raf = 0;
  private lalu = 0;
  private lambat = 0;
  private diam: boolean;
  private kini = { az: 0.3, el: 0.16, nyala: 0 };
  private tuju = { az: 0.17, el: 0.09 };

  constructor(canvas: HTMLCanvasElement) {
    this.diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    const s = this.siang;
    s.position.set(2.6, 3.1, 7);
    s.target.position.set(-0.3, 0.9, -1);
    s.castShadow = true;
    s.shadow.mapSize.set(2048, 2048);
    Object.assign(s.shadow.camera, {
      left: -4.2,
      right: 4.2,
      top: 3.9,
      bottom: -3.6,
      near: 1,
      far: 14,
    });
    s.shadow.bias = -0.0004;
    s.shadow.normalBias = 0.015;
    s.shadow.radius = 4;
    this.titik[0]!.position.set(-1.1, 2.35, 0.1);
    this.titik[1]!.position.set(1.1, 2.35, 0.1);
    this.scene.add(this.isi, this.langit, s, s.target, ...this.titik);
  }

  // ---------- Alat susun ----------
  private balok(
    [w, h, d]: [number, number, number],
    bahan: Material,
    [x, y, z]: [number, number, number],
    o: { skala?: number; rebah?: boolean; bulat?: number } = {},
  ) {
    const g = o.bulat ? new RoundedBoxGeometry(w, h, d, 3, o.bulat) : new BoxGeometry(w, h, d);
    if (!o.bulat) ukurUv(g, o.skala ?? 1, o.rebah, (this.urut++ % 7) * 0.13);
    const m = new Mesh(g, bahan);
    m.position.set(x, y + h / 2, z); // y = sisi bawah
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  private tabung(
    r1: number,
    r2: number,
    h: number,
    bahan: Material,
    x: number,
    y: number,
    z: number,
  ) {
    const m = new Mesh(new CylinderGeometry(r1, r2, h, 28), bahan);
    m.position.set(x, y + h / 2, z);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  /** Cahaya di dinding belakang; putar 0 = memudar ke bawah */
  private pendar(w: number, h: number, x: number, y: number, z: number, putar = 0, ry = 0) {
    const m = new Mesh(new PlaneGeometry(w, h), this.b.pendar);
    m.position.set(x, y, z);
    m.rotation.set(0, ry, putar);
    return m;
  }
  private kumpul(...o: Object3D[]) {
    const g = new Group();
    g.add(...o);
    return g;
  }
  private pasang(
    o: Object3D,
    mulai: number,
    jeda = 0,
    dari: [number, number, number] = [0, 0, 0],
    sampai = 9,
  ) {
    const asal = o.position.toArray() as [number, number, number];
    this.bagian.push({ o, mulai, sampai, jeda, dari, asal, n: 0 });
    this.isi.add(o);
  }

  // ---------- Isi ruang ----------
  private cangkang(plafon: number) {
    const b = this.b;
    const t = 0.12;
    // Bata dan lantai semen: selalu ada, sisi depannya tetap terlihat sebagai potongan
    this.pasang(
      this.kumpul(
        this.balok([W + t * 2, H + 0.14, t], b.bata, [0, 0, BLK - t / 2]),
        this.balok([t, H + 0.14, D], b.bata, [KI - t / 2, 0, 0]),
        this.balok([t, H + 0.14, D], b.bata, [KA + t / 2, 0, 0]),
        this.balok([W + t * 2, 0.14, D + t], b.semen, [0, -0.14, -t / 2], { skala: 0.5 }),
      ),
      0,
    );
    // Rangka hollow plafon, hijau seperti di foto proyeknya
    const rangka: Object3D[] = [];
    const [nx, nz] = [Math.round(W / 0.88), Math.round(D / 0.75)];
    for (let i = 0; i <= nx; i++)
      rangka.push(this.balok([0.04, 0.04, D], b.hollow, [KI + 0.04 + (i * (W - 0.08)) / nx, H, 0]));
    for (let i = 0; i <= nz; i++)
      rangka.push(
        this.balok([W, 0.04, 0.04], b.hollow, [0, H - 0.02, BLK + 0.04 + (i * (D - 0.08)) / nz]),
      );
    this.rangka = rangka;
    this.pasang(this.kumpul(...rangka), 0, 0.15, [0, 0.5, 0]);

    // Alat tukang, pergi setelah dinding selesai
    const tangga: Object3D[] = [];
    for (const s of [-1, 1]) {
      const k = this.balok([0.05, 2.1, 0.05], b.emas, [s * 0.2, 0, 0]);
      tangga.push(k);
    }
    for (let i = 0; i < 6; i++)
      tangga.push(this.balok([0.4, 0.035, 0.05], b.emas, [0, 0.3 + i * 0.32, 0]));
    const gt = this.kumpul(...tangga);
    gt.position.set(KA - 0.95, 0, BLK + 0.38);
    gt.rotation.x = -0.15;
    this.pasang(gt, 0, 0.1, [0, 0, 1.2], 1);
    const alat = this.kumpul(
      this.balok([0.55, 0.16, 0.36], b.kain, [KI + 0.9, 0, BLK + 0.75], { bulat: 0.06 }),
      this.balok([0.55, 0.16, 0.36], b.kain, [KI + 0.96, 0.15, BLK + 0.73], { bulat: 0.06 }),
      this.balok([0.55, 0.16, 0.36], b.kain, [KI + 0.88, 0.3, BLK + 0.76], { bulat: 0.06 }),
      this.tabung(0.16, 0.12, 0.28, b.merah, KI + 1.4, 0, BLK + 1.1),
      this.tabung(0.16, 0.12, 0.28, b.merah, KA - 1.5, 0, BLK + 0.65),
    );
    this.pasang(alat, 0, 0.2, [0, 0, 1.2], 1);

    // Plester: tiga bidang yang turun menutup bata
    const p = 0.02;
    this.pasang(this.balok([W, H, p], b.plester, [0, 0, BLK + p / 2]), 1, 0, [0, -H, 0]);
    this.pasang(this.balok([p, H, D], b.plester, [KI + p / 2, 0, 0]), 1, 0.12, [0, -H, 0]);
    this.pasang(this.balok([p, H, D], b.plester, [KA - p / 2, 0, 0]), 1, 0.12, [0, -H, 0]);
    const nl = Math.round(D / 0.6);
    for (let i = 0; i < nl; i++)
      this.pasang(
        this.balok([W, 0.015, D / nl], b.granit, [0, 0, BLK + (D / nl) * (i + 0.5)], {
          skala: 1 / 0.6,
        }),
        1,
        0.3 + i * 0.09,
        [0, 0, 1.6],
      );

    // Plafon
    const pf = 2;
    if (plafon === 0) {
      const n = Math.round(D / 0.2);
      for (let i = 0; i < n; i++)
        this.pasang(
          this.balok([W, 0.03, D / n - 0.008], b.pvc, [0, H - 0.07, BLK + (D / n) * (i + 0.5)], {
            skala: 0.9,
            rebah: true,
          }),
          pf,
          i * 0.035,
          [-W * 0.35, 0, 0],
        );
    } else {
      this.pasang(this.balok([W, 0.03, D], b.putih, [0, H - 0.05, 0]), pf, 0, [0, 0.45, 0]);
      const [lw, t2] = [0.42, 0.1];
      this.pasang(
        this.kumpul(
          this.balok([W, t2, lw], b.putih, [0, H - 0.16, BLK + 0.1 + lw / 2]),
          this.balok([lw, t2, D - lw], b.putih, [KI + lw / 2, H - 0.16, lw / 2]),
          this.balok([lw, t2, D - lw], b.putih, [KA - lw / 2, H - 0.16, lw / 2]),
        ),
        pf,
        0.25,
        [0, 0.45, 0],
      );
      const r = this.balok([W - lw * 2, 0.02, 0.02], b.lampu, [
        0,
        H - 0.085,
        BLK + 0.1 + lw + 0.012,
      ]);
      r.castShadow = false;
      this.pasang(r, 3, 0.3);
    }
    // Plafon tidak menjatuhkan bayangan, supaya dinding tidak terbelah garis gelap
    for (const q of this.bagian) if (q.mulai === pf) q.o.traverse((x) => (x.castShadow = false));
    const tinggi = plafon === 0 ? H - 0.078 : H - 0.168;
    for (const [i, x] of [0.21 - W / 2, -W * 0.15, W * 0.15, W / 2 - 0.21].entries()) {
      const xx = plafon === 0 ? x * 0.84 : x;
      const l = this.tabung(
        0.055,
        0.055,
        0.01,
        b.lampu,
        xx,
        tinggi,
        plafon === 0 ? -0.2 : i % 3 ? BLK + 0.33 : 0.1,
      );
      l.castShadow = false;
      this.pasang(l, pf, 0.6 + i * 0.07);
    }
  }

  /** Kisi tegak di dinding belakang dari x0 sampai x1 */
  private kisi(
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    bahan: Material,
    jeda: number,
    tebal = 0.04,
  ) {
    const n = Math.round((x1 - x0) / 0.075);
    const l = (x1 - x0) / n;
    this.pasang(
      this.balok([x1 - x0, y1 - y0, 0.02], bahan, [(x0 + x1) / 2, y0, BLK + 0.03]),
      3,
      jeda,
      [0, y1 - y0, 0],
    );
    for (let i = 0; i < n; i++)
      this.pasang(
        this.balok([l * 0.58, y1 - y0, tebal], bahan, [
          x0 + l * (i + 0.5),
          y0,
          BLK + 0.04 + tebal / 2,
        ]),
        3,
        jeda + 0.15 + i * 0.022,
        [0, y1 - y0, 0],
      );
  }
  private garisLampu(w: number, h: number, x: number, y: number, z: number, jeda = 0.9) {
    const m = this.balok([w, h, 0.012], this.b.lampu, [x, y, z]);
    m.castShadow = false;
    this.pasang(m, 3, jeda);
  }
  private bunga(x: number, y: number, z: number, s = 1) {
    const isi: Object3D[] = [this.tabung(0.075 * s, 0.05 * s, 0.17 * s, this.b.emas, 0, 0, 0)];
    const acak = pengacak(17);
    for (let i = 0; i < 11; i++) {
      const m = new Mesh(new SphereGeometry(0.055 * s, 10, 8), this.b.bunga);
      m.position.set(
        (acak() - 0.5) * 0.19 * s,
        (0.2 + acak() * 0.11) * s,
        (acak() - 0.5) * 0.16 * s,
      );
      m.castShadow = true;
      isi.push(m);
    }
    const g = this.kumpul(...isi);
    g.position.set(x, y, z);
    return g;
  }
  private tanaman(x: number, z: number) {
    const isi: Object3D[] = [this.tabung(0.15, 0.11, 0.32, this.b.putih, 0, 0, 0)];
    for (let i = 0; i < 9; i++) {
      const m = new Mesh(new SphereGeometry(1, 10, 8), this.b.daun);
      const a = i * 2.4;
      m.scale.set(0.06, 0.34, 0.015);
      m.position.set(Math.cos(a) * 0.13, 0.55 + (i % 3) * 0.13, Math.sin(a) * 0.13);
      m.rotation.set(Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.5);
      m.castShadow = true;
      isi.push(m);
    }
    const g = this.kumpul(...isi);
    g.position.set(x, 0.015, z);
    return g;
  }

  private ruangTv(atas: number) {
    const b = this.b;
    const batas = KI + W * 0.664;
    const z = BLK + 0.02;
    // Panel terang dengan alur
    const n = Math.max(2, Math.round((batas - KI) / 0.97));
    const lb = (batas - 0.1 - (KI + 0.02)) / n;
    for (let i = 0; i < n; i++)
      this.pasang(
        this.balok([lb - 0.012, atas, 0.04], b.terang, [KI + 0.02 + lb * (i + 0.5), 0, z + 0.02], {
          skala: 0.7,
        }),
        3,
        i * 0.12,
        [0, 0, 1.4],
      );
    this.kisi(batas, KA - 0.02, 0, atas, b.panel, 0.25);
    this.garisLampu(0.035, atas - 0.02, batas - 0.05, 0, z + 0.03);
    this.garisLampu(0.03, atas - 0.02, KI + 0.05, 0, z + 0.05);
    this.pasang(this.pendar(atas, 0.75, batas - 0.44, atas / 2, z + 0.046, -Math.PI / 2), 3, 0.9);
    this.pasang(this.pendar(atas, 0.5, KI + 0.3, atas / 2, z + 0.046, Math.PI / 2), 3, 0.9);

    // Kabinet rendah dengan laci
    const kl = W - 0.5;
    const laci = Math.round(kl / 0.78);
    const kab: Object3D[] = [
      this.balok([kl, 0.4, 0.42], b.panel, [0, 0.14, 0], { rebah: true, skala: 0.7 }),
      this.balok([kl + 0.04, 0.03, 0.45], b.panel, [0, 0.54, 0], { rebah: true, skala: 0.7 }),
    ];
    for (let i = 1; i < laci; i++)
      kab.push(this.balok([0.008, 0.36, 0.01], b.hitam, [-kl / 2 + (kl / laci) * i, 0.16, 0.21]));
    kab.push(this.balok([kl * 0.4, 0.008, 0.01], b.hitam, [0, 0.34, 0.21]));
    for (const x of [0.15 - kl / 2, 0, kl / 2 - 0.15])
      kab.push(this.balok([0.03, 0.14, 0.03], b.hitam, [x, 0, 0.14]));
    const gk = this.kumpul(...kab);
    gk.position.set(0, 0.015, BLK + 0.33);
    this.pasang(gk, 4, 0, [0, 0, 2.2]);
    // Ukuran TV mengikuti lebar dinding, 43 sampai 75 inci
    const ltv = Math.min(1.68, Math.max(0.96, W * 0.33));
    const tv = this.kumpul(
      this.balok([ltv, ltv * 0.572, 0.04], b.hitam, [0, 0, 0], { bulat: 0.012 }),
      this.balok([ltv - 0.04, ltv * 0.572 - 0.05, 0.004], b.gelap, [0, 0.03, 0.021]),
    );
    tv.position.set((KI + batas) / 2 + 0.06, 0.92, z + 0.09);
    const xs = (batas + KA) / 2;
    const lr = Math.min(1.1, (KA - batas) * 0.575);
    this.pasang(tv, 4, 0.25, [0, 0, 1.8]);
    for (let i = 0; i < 3; i++)
      this.pasang(
        this.balok([lr, 0.035, 0.22], b.terang, [xs, 1.02 + i * 0.34, BLK + 0.2], {
          rebah: true,
        }),
        4,
        0.35 + i * 0.08,
        [1.4, 0, 0],
      );
    this.pasang(this.bunga(0.33 - kl / 2, 0.585, BLK + 0.33, 1.25), 4, 0.6, [0, 0.8, 0]);
    const cincin = new Mesh(new TorusGeometry(0.1, 0.035, 12, 28), b.putih);
    cincin.position.set(xs + 0.13, 0.72, BLK + 0.34);
    cincin.castShadow = true;
    this.pasang(
      this.kumpul(
        cincin,
        this.tabung(0.05, 0.07, 0.3, b.emas, xs - 0.3, 0.585, BLK + 0.3),
        this.tabung(0.045, 0.06, 0.16, b.emas, xs - 0.22, 1.055, BLK + 0.2),
        this.tabung(0.05, 0.05, 0.11, b.merah, xs + 0.16, 1.395, BLK + 0.2),
        this.tabung(0.05, 0.04, 0.13, b.putih, xs - 0.12, 1.735, BLK + 0.2),
      ),
      4,
      0.7,
      [0, 0.8, 0],
    );
    // Sofa membelakangi dinding kiri dan karpet
    const zd = 0.5 + (D - 3) * 0.4;
    this.pasang(
      this.balok([Math.min(2.6, W * 0.477), 0.02, 1.35], b.kain, [0, 0.015, zd + 0.05], {
        bulat: 0.01,
      }),
      4,
      0.3,
      [0, 0, 1.6],
    );
    const sofa = this.kumpul(
      this.balok([0.82, 0.28, 1.55], b.kabinet, [0, 0.1, 0], { bulat: 0.07 }),
      this.balok([0.24, 0.66, 1.55], b.kabinet, [-0.32, 0.1, 0], { bulat: 0.08 }),
      this.balok([0.6, 0.16, 0.66], b.sprei, [0.1, 0.34, -0.34], { bulat: 0.06 }),
      this.balok([0.6, 0.16, 0.66], b.sprei, [0.1, 0.34, 0.34], { bulat: 0.06 }),
      this.balok([0.16, 0.36, 0.38], b.merah, [-0.1, 0.48, -0.45], { bulat: 0.07 }),
    );
    sofa.position.set(KI + 0.48, 0.015, zd);
    this.pasang(sofa, 4, 0.45, [-1, 0, 1.6]);
    this.pasang(
      this.kumpul(
        this.tabung(0.36, 0.36, 0.05, b.panel, 0.1, 0.36, zd + 0.05),
        this.tabung(0.04, 0.2, 0.33, b.hitam, 0.1, 0.03, zd + 0.05),
      ),
      4,
      0.55,
      [0, 0, 1.6],
    );
    this.pasang(this.tanaman(KA - 0.35, zd - 0.3), 4, 0.75, [0.8, 0, 0.8]);
  }

  private ruangKamar(atas: number) {
    const b = this.b;
    const z = BLK + 0.02;
    const x1 = KI + Math.min(1.9, Math.max(1.35, W * 0.386));
    const np = Math.max(2, Math.round((KA - x1) / 0.9));
    // Panel abu berbingkai di belakang ranjang
    for (let i = 0; i < np; i++)
      for (let k = 0; k < 2; k++) {
        const lb = (KA - 0.02 - x1) / np;
        const t = k ? atas - 1.45 : 1.45;
        this.pasang(
          this.balok([lb - 0.02, t - 0.02, 0.03], b.kabinet, [
            x1 + lb * (i + 0.5),
            k ? 1.45 : 0,
            z + 0.015,
          ]),
          3,
          (i + k) * 0.08,
          [0, 0, 1.2],
        );
      }
    this.kisi(KI + 0.5, x1, 0, atas, b.panel, 0.2);
    this.garisLampu(0.025, atas, x1 + 0.005, 0, z + 0.04);
    this.pasang(this.pendar(atas, 0.6, x1 + 0.31, atas / 2, z + 0.036, Math.PI / 2), 3, 0.9);

    // Cermin oval berlampu, meja rias melayang
    const oval = (w: number, h: number, t: number, bahan: Material) => {
      const s = new Shape();
      const r = w / 2;
      s.absarc(0, h / 2 - r, r, 0, Math.PI, false);
      s.absarc(0, -h / 2 + r, r, Math.PI, Math.PI * 2, false);
      return new Mesh(
        new ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 20 }),
        bahan,
      );
    };
    const xm = (KI + 0.48 + x1) / 2;
    const lm0 = Math.min(1.05, x1 - KI - 0.62);
    const c1 = oval(0.58, 1.12, 0.02, b.lampu);
    c1.position.set(xm, 1.55, z + 0.075);
    const c2 = oval(0.52, 1.06, 0.03, b.cermin);
    c2.position.set(xm, 1.55, z + 0.075);
    this.pasang(this.kumpul(c1, c2), 3, 1, [0, 0, 1]);
    const meja = this.kumpul(
      this.balok([lm0, 0.19, 0.4], b.kabinet, [0, 0, 0], { bulat: 0.06 }),
      this.balok([0.008, 0.14, 0.01], b.gelap, [0, 0.025, 0.2]),
    );
    meja.position.set(xm, 0.68, BLK + 0.28);
    this.pasang(meja, 4, 0, [0, 0, 1.8]);
    this.pasang(this.pendar(lm0 + 0.05, 0.5, xm, 0.42, z + 0.09), 4, 0.5);
    this.pasang(this.tabung(0.2, 0.18, 0.42, b.kain, xm, 0.015, BLK + 0.72), 4, 0.35, [0, 0, 1.6]);
    this.pasang(this.bunga(xm + lm0 / 2 - 0.165, 0.87, BLK + 0.26, 0.8), 4, 0.7, [0, 0.7, 0]);

    // Panggung kayu dengan cahaya di bawahnya, ranjang, dan sandaran berjok
    const lp0 = Math.min(2.2, KA - x1 - 0.16);
    const xr = (x1 + KA) / 2 - 0.05;
    const lk = lp0 - 0.48;
    const nj = Math.round(lk / 0.44);
    this.pasang(
      this.balok([lp0, 0.2, 2.15], b.terang, [xr, 0.05, BLK + 1.12], { rebah: true, skala: 0.8 }),
      4,
      0.05,
      [0, 0, 2],
    );
    const g = this.balok([lp0 - 0.08, 0.03, 0.02], b.lampu, [xr, 0.022, BLK + 2.19]);
    g.castShadow = false;
    this.pasang(g, 4, 0.6);
    const lp = this.pendar(lp0 + 0.1, 0.55, xr, 0.02, BLK + 2.48);
    lp.rotation.x = -Math.PI / 2;
    this.pasang(lp, 4, 0.6);
    for (let i = 0; i < nj; i++)
      this.pasang(
        this.balok(
          [lk / nj + 0.01, 0.78 - Math.abs(i - (nj - 1) / 2) * 0.09, 0.1],
          b.kain,
          [xr - lk / 2 + (lk / nj) * (i + 0.5), 0.4, BLK + 0.13],
          { bulat: 0.045 },
        ),
        4,
        0.15 + i * 0.05,
        [0, 0, 1.6],
      );
    this.pasang(
      this.kumpul(
        this.balok([lk, 0.3, 1.95], b.sprei, [xr, 0.25, BLK + 1.14], { bulat: 0.08 }),
        this.balok([lk + 0.04, 0.1, 1.1], b.kain, [xr, 0.48, BLK + 1.6], { bulat: 0.045 }),
        ...(lk > 1.4 ? [-0.4, 0.4] : [0]).map((x) =>
          this.balok([0.66, 0.15, 0.4], b.sprei, [xr + x, 0.54, BLK + 0.45], { bulat: 0.07 }),
        ),
        this.balok([0.42, 0.13, 0.28], b.merah, [xr, 0.56, BLK + 0.76], { bulat: 0.06 }),
      ),
      4,
      0.25,
      [0, 0, 2.4],
    );
    // Lemari di kiri dengan rak berlampu
    const pl = Math.min(2.4, Math.max(1.2, D / 2));
    const nd = Math.round(pl / 0.5);
    const lm: Object3D[] = [
      this.balok([0.5, atas - 0.02, pl], b.terang, [0, 0, 0], { skala: 0.7 }),
    ];
    for (let i = 1; i < nd; i++)
      lm.push(this.balok([0.01, atas - 0.1, 0.008], b.gelap, [0.25, 0.04, (i / nd - 0.5) * pl]));
    for (let i = 0; i < nd; i++)
      lm.push(this.balok([0.02, 0.3, 0.02], b.emas, [0.262, 1, (i / nd - 0.5) * pl + 0.07]));
    const gl = this.kumpul(...lm);
    gl.position.set(KI + 0.27, 0.015, BLK + 0.03 + pl / 2);
    this.pasang(gl, 4, 0.1, [-1.2, 0, 0]);
  }

  private ruangDapur(atas: number) {
    const b = this.b;
    const z = BLK + 0.02;
    const t = 0.86;
    const bw = W - 1.35;
    const sl = Math.min(2.4, Math.max(0.65, D - 1.7));
    const nb = Math.round(bw / 0.61);
    const xb = KI + 0.03 + bw / 2;
    // Dinding motif marmer dan garis lampu di bawah kabinet gantung
    this.pasang(
      this.balok([W - 0.04, 0.66, 0.02], b.marmer, [0, t + 0.02, z + 0.01], { skala: 0.8 }),
      3,
      0,
      [0, 0, 1.2],
    );
    this.pasang(
      this.balok([0.02, 0.66, sl + 0.6], b.marmer, [KI + 0.03, t + 0.02, BLK + 0.32 + sl / 2], {
        skala: 0.8,
      }),
      3,
      0.1,
      [0, 0, 1.2],
    );
    this.kisi(KI + 0.02, KA - 0.02, atas - 0.24, atas, b.panel, 0.2);
    this.garisLampu(bw, 0.018, xb, 1.53, z + 0.3);
    this.pasang(this.pendar(bw + 0.05, 0.6, xb, 1.24, z + 0.032), 3, 0.9);
    const ps = this.pendar(sl + 0.6, 0.6, KI + 0.05, 1.24, BLK + 0.32 + sl / 2, 0, Math.PI / 2);
    this.pasang(ps, 3, 0.9);

    const pintu = (
      w: number,
      h: number,
      n: number,
      y: number,
      dx: number,
      bahan: Material,
      d: number,
    ) => {
      const o: Object3D[] = [];
      for (let i = 0; i < n; i++)
        o.push(
          this.balok([w / n - 0.012, h, 0.02], bahan, [dx - w / 2 + (w / n) * (i + 0.5), y, d], {
            skala: 0.7,
          }),
        );
      return o;
    };
    // Kabinet bawah belakang dan kiri
    const bawah = this.kumpul(
      this.balok([bw, t - 0.1, 0.54], b.gelap, [0, 0.06, 0]),
      ...pintu(bw - 0.02, t - 0.14, nb, 0.09, 0, b.kabinet, 0.275),
      this.balok([bw, 0.04, 0.6], b.marmer, [0, t - 0.04, 0.01]),
    );
    bawah.position.set(KI + bw / 2 + 0.03, 0.015, BLK + 0.3);
    this.pasang(bawah, 4, 0, [0, 0, 2.2]);
    const samping = this.kumpul(
      this.balok([sl, t - 0.1, 0.54], b.kabinet, [0, 0.06, 0]),
      ...pintu(sl - 0.02, t - 0.14, Math.max(1, Math.round(sl / 0.65)), 0.09, 0, b.kabinet, 0.275),
      this.balok([sl, 0.04, 0.6], b.marmer, [0, t - 0.04, 0.01]),
    );
    samping.rotation.y = Math.PI / 2;
    samping.position.set(KI + 0.32, 0.015, BLK + 0.6 + sl / 2);
    this.pasang(samping, 4, 0.1, [-1.4, 0, 0.8]);
    // Kabinet gantung sampai kisi
    const hg = atas - 0.24 - 1.55;
    const gantung = this.kumpul(
      this.balok([bw, hg, 0.33], b.kabinet, [0, 0, 0]),
      ...pintu(bw - 0.01, hg - 0.02, nb, 0.01, 0, b.kabinet, 0.175),
    );
    gantung.position.set(KI + bw / 2 + 0.03, 1.55, BLK + 0.2);
    this.pasang(gantung, 4, 0.2, [0, 0, 1.8]);
    for (let i = 1; i < nb; i++)
      this.pasang(
        this.balok([0.01, hg, 0.01], b.gelap, [KI + 0.03 + (bw / nb) * i, 1.55, BLK + 0.38]),
        4,
        0.35,
        [0, 0, 1.8],
      );
    // Kompor, bak cuci, dan mesin kopi (kalau mejanya cukup panjang)
    const [xo, xc, xp] = [KI + bw * 0.31, KI + bw * 0.77, KI + bw * 0.574];
    this.pasang(
      this.kumpul(
        this.balok([0.62, 0.012, 0.4], b.hitam, [xo, t + 0.015, BLK + 0.32], { bulat: 0.005 }),
        this.balok([0.6, 0.02, 0.4], b.hitam, [xc, t + 0.012, BLK + 0.32], { bulat: 0.008 }),
        this.tabung(0.014, 0.014, 0.32, b.hitam, xc, t + 0.02, BLK + 0.13),
        this.balok([0.022, 0.022, 0.18], b.hitam, [xc, t + 0.33, BLK + 0.21]),
        ...(bw > 2.6
          ? [
              this.balok([0.2, 0.32, 0.22], b.hitam, [xp, t + 0.015, BLK + 0.26], { bulat: 0.03 }),
              this.tabung(0.05, 0.05, 0.12, b.putih, xp + 0.17, t + 0.015, BLK + 0.2),
            ]
          : []),
      ),
      4,
      0.5,
      [0, 0.7, 0],
    );
    // Lemari tinggi: rak terbuka dan kulkas
    const xk = KI + bw + 0.03;
    const lt = KA - 0.03 - xk;
    const rt = 0.36;
    const tk = Math.min(1.95, atas - 0.82);
    const nr = Math.floor((atas - 0.3) / 0.43) + 1;
    const tinggi: Object3D[] = [
      this.balok([0.03, atas - 0.26, 0.6], b.panel, [xk + 0.02, 0.015, BLK + 0.32]),
      this.balok([0.03, atas - 0.26, 0.6], b.panel, [xk + rt, 0.015, BLK + 0.32]),
      this.balok([rt, atas - 0.26, 0.03], b.panel, [xk + rt / 2, 0.015, BLK + 0.06]),
      this.balok([lt - rt, atas - 0.32 - tk, 0.6], b.kabinet, [
        xk + rt + (lt - rt) / 2,
        tk + 0.07,
        BLK + 0.32,
      ]),
    ];
    for (let i = 0; i < nr; i++)
      tinggi.push(
        this.balok([rt, 0.03, 0.58], b.panel, [xk + rt / 2, 0.05 + i * 0.43, BLK + 0.32], {
          rebah: true,
        }),
      );
    this.pasang(this.kumpul(...tinggi), 4, 0.15, [1.6, 0, 0]);
    const kl = lt - rt - 0.08;
    const ku = this.kumpul(
      this.balok([kl, tk, 0.58], b.hitam, [0, 0, 0], { bulat: 0.02 }),
      this.balok([kl, 0.01, 0.006], b.kain, [0, 0.78, 0.29]),
      this.balok([0.018, 0.5, 0.02], b.kain, [-kl / 2 + 0.07, 0.95, 0.3]),
    );
    ku.position.set(xk + rt + (lt - rt) / 2 + 0.01, 0.03, BLK + 0.34);
    this.pasang(ku, 4, 0.35, [0, 0, 1.8]);
    this.pasang(
      this.kumpul(
        ...[0, 1, 2, 3].map((i) =>
          this.tabung(
            0.06,
            0.05 + (i % 2) * 0.015,
            0.16,
            [b.putih, b.emas, b.merah, b.putih][i]!,
            xk + rt / 2,
            0.51 + i * 0.43,
            BLK + 0.36,
          ),
        ),
      ),
      4,
      0.75,
      [0, 0.5, 0],
    );
    // Meja bar di kanan dengan kursi dan lampu gantung
    const bl = Math.min(1.8, Math.max(0.7, D - 1.7));
    const [z0, xj] = [BLK + 1.4, KA - 0.58];
    const dua = bl > 1;
    this.pasang(
      this.kumpul(
        this.balok([0.55, 0.05, bl], b.panel, [xj, 0.92, z0 + bl / 2], { rebah: true }),
        this.balok([0.5, 0.9, 0.05], b.panel, [xj, 0.015, z0 + bl - 0.05]),
      ),
      4,
      0.3,
      [1.6, 0, 0],
    );
    for (const [i, zk] of (dua ? [z0 + bl * 0.31, z0 + bl * 0.71] : [z0 + bl / 2]).entries())
      this.pasang(
        this.kumpul(
          this.tabung(0.17, 0.17, 0.07, b.kain, xj - 0.54, 0.62, zk),
          this.tabung(0.02, 0.02, 0.6, b.emas, xj - 0.54, 0.03, zk),
          this.tabung(0.16, 0.17, 0.02, b.emas, xj - 0.54, 0.015, zk),
        ),
        4,
        0.5 + i * 0.06,
        [0, 0, 1.4],
      );
    for (const zk of dua ? [z0 + bl * 0.27, z0 + bl * 0.69] : [z0 + bl / 2]) {
      const bola = new Mesh(new SphereGeometry(0.075, 18, 14), b.lampu);
      bola.position.set(xj, 1.76, zk);
      const kap = new Mesh(new TorusGeometry(0.12, 0.008, 8, 6), b.emas);
      kap.position.set(xj, 1.8, zk);
      kap.rotation.x = Math.PI / 2;
      this.pasang(
        this.kumpul(bola, kap, this.tabung(0.006, 0.006, atas - 1.84, b.hitam, xj, 1.84, zk)),
        4,
        0.65,
        [0, 1.2, 0],
      );
    }
  }

  /** Ganti ruang atau pilihan. Bagian yang sudah terpasang tetap di tempatnya. */
  atur(jenis: JenisRuang, p: Pilihan, tahap: number) {
    const b = this.b;
    b.panel.color.set(panelRakit[p.panel]!.hex);
    const warna = p.lampu ? '#f4f6ff' : '#ffdcae';
    b.lampu.color.set(p.lampu ? '#ffffff' : '#ffe3b4');
    b.pendar.color.set(warna).multiplyScalar(0.62);
    for (const t of this.titik) t.color.set(p.lampu ? '#f4f6ff' : '#ffe9cf');
    const { lebar, panjang, tinggi } = p;
    const bentuk = `${jenis} ${lebar} ${panjang} ${tinggi}`;
    const [lama, kunci] = [this.kunci, `${bentuk}/${p.plafon}`];
    if (kunci !== lama) {
      this.copot();
      aturUkuran(p);
      this.titik[0]!.position.set(-W / 4, H - 0.45, 0.1);
      this.titik[1]!.position.set(W / 4, H - 0.45, 0.1);
      this.kunci = kunci;
      this.urut = 0;
      this.cangkang(p.plafon);
      const atas = p.plafon ? H - 0.165 : H - 0.075;
      if (jenis === 'tv') this.ruangTv(atas);
      else if (jenis === 'kamar') this.ruangKamar(atas);
      else this.ruangDapur(atas);
      // Ruangnya tetap: yang sudah ada langsung terpasang; plafon baru turun dari atas
      const samaRuang = lama.startsWith(`${jenis} `);
      const samaBentuk = lama.startsWith(`${bentuk}/`);
      for (const q of this.bagian)
        if (samaRuang && (!samaBentuk || q.mulai !== 2) && q.mulai <= this.tahap)
          q.n = this.tahap < q.sampai ? 1 : 0;
        else if (q.mulai === 0) q.n = 1;
    }
    this.tahap = tahap;
    for (const o of this.rangka) o.castShadow = tahap < 2;
    this.jalan();
  }
  private copot() {
    this.isi.traverse((x) => x instanceof Mesh && (x.geometry as BufferGeometry).dispose());
    this.isi.clear();
    this.bagian = [];
  }

  ukuran(w: number, h: number) {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.r.setSize(w, h, false);
    this.gambar();
  }
  putar(az: number, el = 0) {
    this.tuju.az = Math.min(AZ_MAKS, Math.max(-AZ_MAKS, this.tuju.az + az));
    this.tuju.el = Math.min(0.3, Math.max(-0.04, this.tuju.el + el));
    this.jalan();
  }

  private mulaiTahap = 0;
  private tahapLama = 0;
  private jalan() {
    const now = performance.now();
    if (this.tahap !== this.tahapLama) {
      this.tahapLama = this.tahap;
      this.mulaiTahap = now;
    }
    if (this.raf) return;
    this.lalu = now;
    const langkah = (t: number) => {
      this.raf = 0;
      const dt = Math.max(0, t - this.lalu);
      this.lalu = t;
      if (dt > 45 && ++this.lambat === 12 && this.r.getPixelRatio() > 1) this.r.setPixelRatio(1);
      let sibuk = false;
      const lama = (t - this.mulaiTahap) / 1000;
      for (const q of this.bagian) {
        const tuju = this.tahap >= q.mulai && this.tahap < q.sampai ? 1 : 0;
        if (q.n === tuju) continue;
        if (this.diam) q.n = tuju;
        else {
          if (tuju && lama < q.jeda) {
            sibuk = true;
            continue;
          }
          q.n = tuju ? Math.min(1, q.n + dt / 620) : Math.max(0, q.n - dt / 300);
        }
        if (q.n !== tuju) sibuk = true;
      }
      const k = this.kini;
      const d = this.diam ? 1 : 1 - Math.exp(-dt / 220);
      const nyala = Math.max(0, this.tahap - 1) / 3;
      k.az += (this.tuju.az - k.az) * d;
      k.el += (this.tuju.el - k.el) * d;
      k.nyala += (nyala - k.nyala) * d * 0.6;
      if (Math.abs(this.tuju.az - k.az) + Math.abs(this.tuju.el - k.el) > 0.0008) sibuk = true;
      if (Math.abs(nyala - k.nyala) > 0.004) sibuk = true;
      this.gambar();
      if (sibuk) this.raf = requestAnimationFrame(langkah);
    };
    this.raf = requestAnimationFrame(langkah);
  }

  private gambar() {
    if (this.w < 2 || this.h < 2 || !this.bagian.length) return;
    for (const q of this.bagian) {
      q.o.visible = q.n > 0;
      const s = 1 - Math.pow(1 - q.n, 3);
      const sisa = 1 - s;
      q.o.position.set(
        q.asal[0] + q.dari[0] * sisa,
        q.asal[1] + q.dari[1] * sisa,
        q.asal[2] + q.dari[2] * sisa,
      );
      // Bagian tanpa arah datang (lampu, cahaya) muncul dengan membesar sedikit
      if (!q.dari[0] && !q.dari[1] && !q.dari[2]) q.o.scale.setScalar(0.6 + 0.4 * s);
    }
    const { az, el, nyala } = this.kini;
    this.langit.intensity = 2.3 - nyala * 1.05;
    this.siang.intensity = 2.5 - nyala * 1.15;
    for (const t of this.titik) t.intensity = nyala * 5.5;

    const c = this.cam;
    c.aspect = this.w / this.h;
    const tan = Math.tan((c.fov * Math.PI) / 360);
    // Bukaan depan ruang harus muat; diputar sedikit butuh jarak tambahan
    const jauh =
      D / 2 +
      Math.max((H / 2 + 0.2) / tan, (W / 2 + 0.2) / (tan * c.aspect)) * (1 + Math.abs(az) * 0.22);
    const [ty, tz] = [H / 2 + 0.01, 0];
    c.position.set(
      Math.sin(az) * Math.cos(el) * jauh,
      ty + Math.sin(el) * jauh,
      tz + Math.cos(az) * Math.cos(el) * jauh,
    );
    c.lookAt(0, ty, tz);
    c.updateProjectionMatrix();
    this.r.render(this.scene, c);
  }

  buang() {
    cancelAnimationFrame(this.raf);
    this.copot();
    for (const m of Object.values(this.b)) {
      m.map?.dispose();
      m.dispose();
    }
    this.r.dispose();
  }
}
