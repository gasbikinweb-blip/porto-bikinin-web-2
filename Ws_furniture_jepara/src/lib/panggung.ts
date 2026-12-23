// Panggung 3D di pembuka Beranda: ruangan berdinding putih dengan cahaya jendela dan satu furnitur dari balok kayu.
// Semua satuan sentimeter. Digambar ulang hanya saat ada perubahan (tidak ada animasi terus-menerus).
import {
  BoxGeometry,
  type BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Path,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Jenis = 'meja' | 'bufet' | 'dipan' | 'lemari';
/** p = panjang, l = lebar/kedalaman, t = tinggi */
export type Ukuran = { p: number; l: number; t: number };
export type Titik = { x: number; y: number };
export type Tata = { w: number; h: number; kiri: number; atas: number; bawah: number };

/** UV mengikuti ukuran asli (1 tekstur = 90 cm) dan serat searah sisi terpanjang */
function uvKayu(g: BufferGeometry, w: number, h: number, d: number, geser: number) {
  const pos = g.attributes.position!;
  const nor = g.attributes.normal!;
  const uv = g.attributes.uv!;
  const panjang = w >= h && w >= d ? 0 : h >= d ? 1 : 2;
  for (let i = 0; i < pos.count; i++) {
    const p = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const n = [Math.abs(nor.getX(i)), Math.abs(nor.getY(i)), Math.abs(nor.getZ(i))];
    const tegak = n.indexOf(Math.max(...n));
    const lain = [0, 1, 2].filter((a) => a !== tegak);
    const u = lain.includes(panjang) ? panjang : lain[0]!;
    const v = lain.find((a) => a !== u)!;
    uv.setXY(i, p[u]! / 90 + geser, p[v]! / 45 + geser * 1.7);
  }
}

export class Panggung {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(26, 1, 50, 4000);
  private isi = new Group();
  private kayu = new MeshStandardMaterial({ roughness: 0.55 });
  private kain = new MeshStandardMaterial({ color: '#f1eee8', roughness: 1 });
  private kontak: Mesh;
  private dinding: Mesh;
  private pintu = new Group();
  private tata: Tata = { w: 1, h: 1, kiri: 0, atas: 0, bawah: 0 };
  private maks: Ukuran = { p: 300, l: 120, t: 110 };
  private no = 0;

  constructor(canvas: HTMLCanvasElement, siap: () => void) {
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    const s = this.scene;
    s.background = new Color('#e9e5dd');

    const serat = new TextureLoader().load('/tekstur/serat.webp', siap);
    serat.wrapS = serat.wrapT = RepeatWrapping;
    serat.colorSpace = SRGBColorSpace;
    serat.anisotropy = 8;
    this.kayu.map = serat;
    this.kayu.bumpMap = serat;
    this.kayu.bumpScale = 0.25;

    // Ruangan
    const cat = new MeshStandardMaterial({ color: '#efebe3', roughness: 1 });
    this.dinding = new Mesh(new PlaneGeometry(4000, 1600), cat);
    this.dinding.receiveShadow = true;
    const lantai = new Mesh(
      new PlaneGeometry(4000, 2000),
      new MeshStandardMaterial({ color: '#c3bbae', roughness: 0.9 }),
    );
    lantai.rotation.x = -Math.PI / 2;
    lantai.receiveShadow = true;
    s.add(this.dinding, lantai, this.isi, this.pintu);

    // Pintu rumah 80 x 205 cm sebagai pembanding skala
    const putih = new MeshStandardMaterial({ color: '#e3ded4', roughness: 0.8 });
    const balok = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const m = new Mesh(new BoxGeometry(w, h, d), putih);
      m.position.set(x, y + h / 2, z);
      m.castShadow = m.receiveShadow = true;
      this.pintu.add(m);
    };
    balok(80, 205, 1.5, 0, 0, 0.7);
    balok(7, 212, 4, -43.5, 0, 2);
    balok(7, 212, 4, 43.5, 0, 2);
    balok(94, 7, 4, 0, 205, 2);
    for (const [y, h] of [
      [18, 78],
      [108, 82],
    ] as const)
      balok(56, h, 1.4, 0, y, 2);
    const kenop = new Mesh(
      new SphereGeometry(2.8, 20, 16),
      new MeshStandardMaterial({ color: '#4a443c', roughness: 0.4 }),
    );
    kenop.position.set(-34, 100, 5);
    this.pintu.add(kenop);

    // Cahaya: langit-langit lembut + matahari lewat jendela berpetak
    s.add(new HemisphereLight('#ffffff', '#d8cdbb', 3));
    const arah = new Vector3(-420, 430, 520);
    const m = new DirectionalLight('#fff0da', 2);
    m.position.copy(arah);
    m.target.position.set(20, 40, 0);
    m.castShadow = true;
    m.shadow.mapSize.set(3072, 3072);
    Object.assign(m.shadow.camera, {
      left: -1000,
      right: 1000,
      top: 900,
      bottom: -900,
      near: 10,
      far: 2600,
    });
    m.shadow.radius = 3;
    m.shadow.bias = -0.0006;
    m.shadow.normalBias = 1.2;
    s.add(m, m.target);
    const kusen = new Shape();
    kusen
      .moveTo(-1400, -1400)
      .lineTo(1400, -1400)
      .lineTo(1400, 1400)
      .lineTo(-1400, 1400)
      .closePath();
    for (let a = 0; a < 3; a++)
      for (let b = 0; b < 2; b++) {
        const x = -196 + a * 134;
        const y = -150 + b * 160;
        const l = new Path();
        l.moveTo(x, y)
          .lineTo(x, y + 150)
          .lineTo(x + 124, y + 150)
          .lineTo(x + 124, y)
          .closePath();
        kusen.holes.push(l);
      }
    const jendela = new Mesh(
      new ShapeGeometry(kusen),
      new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide }),
    );
    jendela.castShadow = true;
    jendela.position.copy(arah).sub(m.target.position).multiplyScalar(0.72).add(m.target.position);
    jendela.lookAt(arah);
    s.add(jendela);

    // Bayangan lembut di bawah furnitur
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    x.filter = 'blur(12px)';
    x.fillStyle = '#000';
    x.fillRect(26, 26, 76, 76);
    this.kontak = new Mesh(
      new PlaneGeometry(1, 1),
      new MeshBasicMaterial({
        map: new CanvasTexture(c),
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
    );
    this.kontak.rotation.x = -Math.PI / 2;
    this.kontak.position.y = 0.3;
    s.add(this.kontak);
  }

  private balok(
    a: [number, number, number],
    u: [number, number, number],
    { bahan = this.kayu, radius = 0.6 }: { bahan?: MeshStandardMaterial; radius?: number } = {},
  ) {
    const [w, h, d] = u;
    const g = new RoundedBoxGeometry(
      w,
      h,
      d,
      radius > 2 ? 5 : 2,
      Math.min(radius, h / 2.01, w / 2.01, d / 2.01),
    );
    uvKayu(g, w, h, d, (this.no++ * 0.37) % 1);
    const m = new Mesh(g, bahan);
    m.position.set(a[0] + w / 2, a[1] + h / 2, a[2] + d / 2);
    m.castShadow = m.receiveShadow = true;
    this.isi.add(m);
  }

  /** Titik asal furnitur: tengah lantai. x ke kanan, z ke arah pengunjung */
  private susun(jenis: Jenis, { p, l, t }: Ukuran) {
    const k = -p / 2;
    const b = -l / 2;
    const f = l / 2;
    const kaki = (h: number, e = 4.5) => {
      for (const x of [k + 5, -k - 5 - e])
        for (const z of [b + 4, f - 4 - e]) this.balok([x, 0, z], [e, h, e]);
    };
    // Pintu berbilah: bingkai tipis + bilah
    const pintu = (x: number, y: number, w: number, h: number, tegak: boolean) => {
      this.balok([x, y, f - 0.4], [w, h, 1], { radius: 0.2 });
      const panjang = tegak ? w : h;
      const n = Math.floor((panjang - 3) / 3.4);
      const jarak = (panjang - 3) / n;
      for (let i = 0; i < n; i++)
        if (tegak)
          this.balok([x + 1.5 + i * jarak + 0.5, y + 1.5, f + 0.4], [jarak - 1, h - 3, 1.4], {
            radius: 0.4,
          });
        else
          this.balok([x + 3.5, y + 1.5 + i * jarak + 0.5, f + 0.4], [w - 7, jarak - 1, 1.4], {
            radius: 0.4,
          });
    };
    if (jenis === 'meja') {
      const masuk = p * 0.13;
      this.balok([k + masuk, 0, b + 9], [8, t - 5, l - 18]);
      this.balok([-k - masuk - 8, 0, b + 9], [8, t - 5, l - 18]);
      // Daun meja dari beberapa papan
      const n = Math.max(3, Math.round(l / 17));
      for (let i = 0; i < n; i++)
        this.balok([k, t - 5, b + (i * l) / n], [p, 5, l / n], { radius: 0.35 });
    } else if (jenis === 'bufet') {
      const y = 14;
      const h = t - y;
      const w = p * 0.33;
      kaki(y);
      this.balok([k, y, b], [p, 2.5, l]);
      this.balok([k, t - 2.5, b], [p, 2.5, l]);
      this.balok([k, y + 2.5, b], [2.5, h - 5, l]);
      this.balok([-k - 2.5, y + 2.5, b], [2.5, h - 5, l]);
      this.balok([k + 2.5, y + 2.5, b], [p - 5, h - 5, 1.5]);
      this.balok([k + w, y + 2.5, b], [2, h - 5, l - 1]);
      this.balok([-k - w - 2, y + 2.5, b], [2, h - 5, l - 1]);
      pintu(k + 2.8, y + 2.8, w - 3, h - 5.6, true);
      pintu(-k - w + 0.2, y + 2.8, w - 3, h - 5.6, true);
      const laci = (h - 5) * 0.42;
      this.balok([k + w + 2.3, y + 2.8, b + 2], [p - 2 * w - 4.6, laci - 1, l - 2]);
      this.balok([k + w + 2, y + 2.5 + laci, b], [p - 2 * w - 4, 1.8, l - 0.5]);
    } else if (jenis === 'dipan') {
      kaki(14, 6);
      this.balok([k, 14, b], [p, 17, 4], { radius: 1 });
      this.balok([k, 14, f - 4], [p, 17, 4], { radius: 1 });
      this.balok([k, 14, b + 4], [4, 17, l - 8], { radius: 1 });
      this.balok([-k - 4, 14, b + 4], [4, 17, l - 8], { radius: 1 });
      this.balok([k, 24, b - 1], [p, 70, 4.5], { radius: 1.5 });
      this.balok([k + 4.5, 20, b + 4.5], [p - 9, 30, l - 9], { bahan: this.kain, radius: 6 });
      const n = p >= 140 ? 2 : 1;
      const w = Math.min(66, (p - 24) / n);
      for (let i = 0; i < n; i++)
        this.balok([(i - n / 2) * (w + 4) + 2, 48, b + 9], [w, 14, 40], {
          bahan: this.kain,
          radius: 6.9,
        });
    } else {
      const y = 9;
      const n = Math.max(2, Math.round(p / 45));
      const w = (p - 5) / n;
      kaki(y, 5);
      this.balok([k, y, b], [p, t - y, l - 0.6]);
      this.balok([k - 1, t - 0.5, b], [p + 2, 2.5, l + 1.5]);
      for (let i = 0; i < n; i++) pintu(k + 2.5 + i * w + 0.25, y + 2.5, w - 0.5, t - y - 5, false);
    }
  }

  perbarui(jenis: Jenis, u: Ukuran, maks: Ukuran, warna: string) {
    this.no = 0;
    this.maks = maks;
    for (const m of this.isi.children) (m as Mesh).geometry.dispose();
    this.isi.clear();
    this.kayu.color.set(warna);
    this.susun(jenis, u);
    this.kontak.scale.set(u.p * 1.5, u.l * 1.6, 1);
    const belakang = -maks.l / 2 - 14;
    this.dinding.position.set(0, 800, belakang);
    this.pintu.position.set(maks.p / 2 - 10, 0, belakang);
    this.gambar();
  }

  atur(t: Tata) {
    this.tata = t;
    this.r.setSize(t.w, t.h, false);
    this.gambar();
  }

  /** Kamera dipasang sejauh ukuran terbesar masih muat, dan digeser supaya furnitur berada di area kosong */
  private gambar() {
    const { w, h, kiri, atas, bawah } = this.tata;
    if (w < 2 || h < 2) return;
    const { p, l, t } = this.maks;
    const lebar = w - kiri;
    const tinggi = h - atas - bawah;
    const c = this.cam;
    const tan = Math.tan((c.fov * Math.PI) / 360);
    // piksel per cm yang diinginkan pada jarak target
    const perCm = Math.min(
      lebar / (p * 0.94 + l * 0.5 + 62),
      tinggi / (Math.max(t, 95) + l * 0.36 + 34),
    );
    const jarak = h / (2 * tan * perCm);
    const target = new Vector3(0, Math.max(t, 95) * 0.42, 0);
    c.aspect = w / h;
    const az = 0.4;
    const el = 0.27;
    c.position
      .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
      .multiplyScalar(jarak)
      .add(target);
    c.lookAt(target);
    c.setViewOffset(w, h, -kiri / 2, h / 2 - (atas + tinggi / 2), w, h);
    c.updateMatrixWorld();
    this.r.render(this.scene, c);
  }

  /** Posisi titik ruang (cm) di layar (px relatif kanvas) */
  layar(x: number, y: number, z: number): Titik {
    const v = new Vector3(x, y, z).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.tata.w, y: ((1 - v.y) / 2) * this.tata.h };
  }

  buang() {
    this.r.dispose();
  }
}
