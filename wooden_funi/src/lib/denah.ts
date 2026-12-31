// Ruangan 3D di Beranda, seperti rumah boneka: dinding yang membelakangi kamera hilang sendiri.
// Satuan sentimeter. Digambar hanya saat ada perubahan atau gerakan.
import {
  BoxGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { buatBahan, buatMaket, teksturLantai, type Maket } from './maket';
import { bingkai, warnaKayu, type Barang, type Ruang } from './ruang';

export type Titik = { x: number; y: number };
const TINGGI = 235;
const ZOOM_MAKS = 3;
const punyaPintu = (b: Barang) => ['lemari', 'bufet', 'tv', 'nakas'].includes(b.jenis);

type Isi = Maket & { tanda: string; buka: number; nilai: number };

export class Denah {
  private r: WebGLRenderer;
  private scene = new Scene();
  private cam = new PerspectiveCamera(30, 1, 20, 9000);
  private bahan = buatBahan();
  private dinding: Mesh[] = [];
  private lis: Mesh[] = [];
  private lantai: Mesh;
  private alas: Mesh;
  private lampu = new DirectionalLight('#fff9f0', 2.3);
  private isi = new Map<number, Isi>();
  private tanda: Mesh;
  private ruang: Ruang | null = null;
  private terpilih = 0;
  private w = 1;
  private h = 1;
  private raf = 0;
  private lalu = 0;
  private lambat = 0;
  private diam: boolean;
  private kini = { az: 1.15, el: 0.95, jauh: 0, y: 0, zoom: 1, fx: 0, fy: 0, fz: 0 };
  private tuju = { az: 0.62, el: 0.62, zoom: 1, fx: 0, fy: 0, fz: 0 };
  private tahan = false;

  constructor(
    canvas: HTMLCanvasElement,
    private berubah: () => void,
  ) {
    this.diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = (this.r = new WebGLRenderer({ canvas, antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;

    const cat = new MeshStandardMaterial({ color: '#f1efeb', roughness: 0.95 });
    const catLis = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 });
    for (let i = 0; i < 4; i++) {
      // Hanya sisi dalam yang digambar, jadi dinding di dekat kamera tidak menutupi isinya
      const d = new Mesh(new PlaneGeometry(1, 1), cat);
      const s = new Mesh(new PlaneGeometry(1, 1), catLis);
      d.receiveShadow = s.receiveShadow = true;
      this.dinding.push(d);
      this.lis.push(s);
      this.scene.add(d, s);
    }
    this.lantai = new Mesh(
      new PlaneGeometry(1, 1),
      new MeshStandardMaterial({ map: teksturLantai(), roughness: 0.65 }),
    );
    this.lantai.rotation.x = -Math.PI / 2;
    this.lantai.receiveShadow = true;
    this.alas = new Mesh(
      new BoxGeometry(1, 1, 1),
      new MeshStandardMaterial({ color: '#a9a7a1', roughness: 0.9 }),
    );
    this.tanda = new Mesh(
      new PlaneGeometry(1, 1),
      new MeshBasicMaterial({
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        side: DoubleSide,
      }),
    );
    this.tanda.rotation.x = -Math.PI / 2;
    this.tanda.position.y = 0.6;
    this.scene.add(this.lantai, this.alas, this.tanda);

    this.scene.add(new HemisphereLight('#ffffff', '#d5d2cb', 2.5));
    const l = this.lampu;
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    l.shadow.radius = 5;
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.8;
    this.scene.add(l, l.target);
  }

  perbarui(r: Ruang, terpilih: number, bermasalah: boolean) {
    const lama = this.ruang;
    this.ruang = r;
    this.terpilih = terpilih;
    if (lama && lama.jenis !== r.jenis) {
      this.isi.forEach((m) => this.copot(m));
      this.isi.clear();
    }
    if (!lama || lama.p !== r.p || lama.l !== r.l) this.aturRuang(r);
    const w = warnaKayu[r.warna]!.hex;
    this.bahan.kayu.color.set(w);
    this.bahan.dalam.color.set(w).multiplyScalar(0.72);

    const ada = new Set(r.barang.map((b) => b.id));
    for (const [id, m] of this.isi)
      if (!ada.has(id)) {
        this.copot(m);
        this.isi.delete(id);
      }
    for (const b of r.barang) {
      const tanda = [b.jenis, b.p, b.l, b.t, b.kursi, b.bulat, b.sudut].join();
      let m = this.isi.get(b.id);
      if (!m || m.tanda !== tanda) {
        if (m) this.copot(m);
        const [buka, nilai] = m ? [m.buka, m.nilai] : [0, 0];
        m = { ...buatMaket(b, this.bahan), tanda, buka, nilai };
        m.g.userData.id = b.id;
        this.isi.set(b.id, m);
        this.scene.add(m.g);
      }
      m.g.position.set(b.x, 0, b.z);
      m.g.rotation.y = (b.arah * Math.PI) / 2;
    }
    const s = r.barang.find((b) => b.id === terpilih);
    this.tanda.visible = !!s;
    if (s) {
      const q = bingkai(s);
      this.tanda.scale.set(q.x1 - q.x0 + 8, q.z1 - q.z0 + 8, 1);
      this.tanda.position.set((q.x0 + q.x1) / 2, 0.6, (q.z0 + q.z1) / 2);
      (this.tanda.material as MeshBasicMaterial).color = new Color(
        bermasalah ? '#d8261c' : '#1b84c9',
      );
    }
    this.jalan();
  }
  private copot(m: Isi) {
    m.g.traverse((x) => x instanceof Mesh && x.geometry.dispose());
    this.scene.remove(m.g);
  }

  private aturRuang({ p, l }: Ruang) {
    // Urutan: belakang, kiri, depan, kanan; semuanya menghadap ke dalam
    const tata = [
      [p / 2, 0, p, 0],
      [0, l / 2, l, Math.PI / 2],
      [p / 2, l, p, Math.PI],
      [p, l / 2, l, -Math.PI / 2],
    ] as const;
    tata.forEach(([x, z, w, ry], i) => {
      const [d, s] = [this.dinding[i]!, this.lis[i]!];
      d.position.set(x, TINGGI / 2, z);
      d.scale.set(w, TINGGI, 1);
      s.position.set(x + Math.sin(ry) * 0.6, 5, z + Math.cos(ry) * 0.6);
      s.scale.set(w, 10, 1);
      d.rotation.y = s.rotation.y = ry;
    });
    this.lantai.position.set(p / 2, 0, l / 2);
    this.lantai.scale.set(p, l, 1);
    (this.lantai.material as MeshStandardMaterial).map!.repeat.set(p / 60, l / 60);
    this.alas.position.set(p / 2, -6.2, l / 2);
    this.alas.scale.set(p + 5, 12, l + 5);
    const R = Math.hypot(p, l) / 2 + 40;
    const c = this.lampu.shadow.camera;
    Object.assign(c, { left: -R, right: R, top: R, bottom: -R, near: 50, far: 2600 });
    c.updateProjectionMatrix();
    this.lampu.target.position.set(p / 2, 0, l / 2);
    this.lampu.position.set(p / 2 + 330, 900, l / 2 + 520);
  }

  ukuran(w: number, h: number) {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.r.setSize(w, h, false);
    if (this.ruang) {
      const u = this.pandang();
      this.kini.jauh = u.jauh;
      this.kini.y = u.y;
      this.gambar();
    }
  }
  putar(az: number, el = 0) {
    this.tuju.az += az;
    this.tuju.el = Math.min(1.5, Math.max(0.28, this.tuju.el + el));
    this.jalan();
  }
  /** Perbesar atau perkecil; mengembalikan perbesaran yang dipakai */
  zoom(kali: number) {
    this.tuju.zoom = Math.min(ZOOM_MAKS, Math.max(1, this.tuju.zoom * kali));
    if (this.tuju.zoom < 1.02) this.tuju.zoom = 1;
    this.jalan();
    return this.tuju.zoom;
  }
  /** Selama barang digeser, kamera diam supaya barangnya tidak lari dari jari */
  tahanFokus(ya: boolean) {
    this.tahan = ya;
    if (!ya) this.jalan();
  }
  /** Saat diperbesar, kamera mengarah ke barang yang dipilih, atau ke tengah ruang */
  private aturFokus(y: number) {
    if (this.tahan) return;
    const { p, l, barang } = this.ruang!;
    const b = barang.find((q) => q.id === this.terpilih);
    const k = Math.min(1, (this.tuju.zoom - 1) / 0.6);
    this.tuju.fx = b ? (b.x - p / 2) * k : 0;
    this.tuju.fz = b ? (b.z - l / 2) * k : 0;
    this.tuju.fy = ((b ? b.t / 2 : 45) - y) * k;
  }
  dariAtas(ya: boolean) {
    if (ya) {
      // Lurus dengan dinding, supaya terbaca seperti denah
      this.tuju.az = Math.round(this.tuju.az / (Math.PI / 2)) * (Math.PI / 2);
      this.tuju.el = 1.5;
    } else {
      this.tuju.az += 0.62;
      this.tuju.el = 0.62;
    }
    this.jalan();
  }
  /** Buka atau tutup pintu dan laci satu barang */
  buka(id: number, ya?: boolean) {
    const m = this.isi.get(id);
    const b = this.ruang?.barang.find((x) => x.id === id);
    if (!m || !b || !punyaPintu(b)) return;
    m.buka = (ya ?? !m.buka) ? 1 : 0;
    this.jalan();
  }

  private sinar(x: number, y: number) {
    const c = new Raycaster();
    c.setFromCamera(new Vector2((x / this.w) * 2 - 1, 1 - (y / this.h) * 2), this.cam);
    return c;
  }
  /** Barang di titik layar (px dalam kanvas), 0 bila tidak kena */
  kena(x: number, y: number): number {
    const h = this.sinar(x, y).intersectObjects(
      [...this.isi.values()].map((m) => m.g),
      true,
    )[0];
    let o = h?.object ?? null;
    while (o && !o.userData.id) o = o.parent;
    return (o?.userData.id as number) ?? 0;
  }
  /** Titik di lantai (cm) di bawah titik layar */
  diLantai(x: number, y: number): [number, number] | null {
    const v = this.sinar(x, y).ray.intersectPlane(new Plane(new Vector3(0, 1, 0)), new Vector3());
    return v && [v.x, v.z];
  }
  /** Titik ruang (cm) di layar */
  layar(x: number, y: number, z: number): Titik {
    const v = new Vector3(x, y, z).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h };
  }
  /** Sisi ruang yang menghadap kamera: [arah x, arah z] */
  dekat(): [number, number] {
    return [Math.sin(this.kini.az) >= 0 ? 1 : -1, Math.cos(this.kini.az) >= 0 ? 1 : -1];
  }

  /** Jarak dan tinggi bidik kamera supaya seluruh ruangan pas di kanvas */
  private pandang() {
    const { p, l } = this.ruang!;
    const { az, el } = this.tuju;
    const [sa, ca, se, ce] = [Math.sin(az), Math.cos(az), Math.sin(el), Math.cos(el)];
    const tanV = Math.tan((this.cam.fov * Math.PI) / 360);
    const tanH = (tanV * this.w) / this.h;
    // Sudut lantai, ditambah ujung atas dinding yang terlihat
    const titik: [number, number, number][] = [];
    for (const x of [-p / 2, p / 2])
      for (const z of [-l / 2, l / 2]) {
        titik.push([x, 0, z]);
        if (x * sa < 0 || z * ca < 0) titik.push([x, TINGGI, z]);
      }
    const tepiX = 46 / this.w; // ruang untuk tulisan ukuran
    const tepiY = 34 / this.h;
    const muat = (y: number) => {
      let [atas, bawah, sisi] = [0, 0, 0];
      for (const [x, t, z] of titik) {
        const kanan = x * ca - z * sa;
        const naik = -x * sa * se + (t - y) * ce - z * ca * se;
        const maju = x * sa * ce + (t - y) * se + z * ca * ce;
        sisi = Math.max(sisi, maju + Math.abs(kanan) / (tanH * (1 - 2 * tepiX)));
        atas = Math.max(atas, maju + naik / (tanV * (1 - tepiY)));
        bawah = Math.max(bawah, maju - naik / (tanV * (1 - 2 * tepiY)));
      }
      return { atas, bawah, sisi };
    };
    // Cari tinggi bidik yang membuat jarak ke tepi atas dan bawah seimbang
    let [a, z] = [-250, 350];
    for (let i = 0; i < 18; i++) {
      const y = (a + z) / 2;
      const m = muat(y);
      if (m.atas > m.bawah) a = y;
      else z = y;
    }
    const y = (a + z) / 2;
    const m = muat(y);
    return { y, jauh: Math.max(m.atas, m.bawah, m.sisi) };
  }

  private jalan() {
    if (this.raf || !this.ruang) return;
    this.lalu = performance.now();
    const langkah = (now: number) => {
      this.raf = 0;
      const dt = now - this.lalu;
      const d = this.diam ? 1 : 1 - Math.exp(-dt / 160);
      // HP yang keberatan: turunkan ketajaman supaya gerakannya tetap lancar
      if (dt > 45 && ++this.lambat === 12 && this.r.getPixelRatio() > 1) this.r.setPixelRatio(1);
      this.lalu = now;
      const k = this.kini;
      const u = this.pandang();
      this.aturFokus(u.y);
      if (!k.jauh || this.diam) [k.jauh, k.y] = [u.jauh, u.y];
      k.az += (this.tuju.az - k.az) * d;
      k.el += (this.tuju.el - k.el) * d;
      k.jauh += (u.jauh - k.jauh) * d;
      k.y += (u.y - k.y) * d;
      for (const s of ['zoom', 'fx', 'fy', 'fz'] as const) k[s] += (this.tuju[s] - k[s]) * d;
      let sibuk =
        Math.abs(this.tuju.zoom - k.zoom) > 0.002 ||
        Math.hypot(this.tuju.fx - k.fx, this.tuju.fy - k.fy, this.tuju.fz - k.fz) > 0.4 ||
        Math.abs(this.tuju.az - k.az) > 0.001 ||
        Math.abs(this.tuju.el - k.el) > 0.001 ||
        Math.abs(u.jauh - k.jauh) > 0.4;
      for (const m of this.isi.values()) {
        if (m.nilai === m.buka) continue;
        m.nilai += (m.buka - m.nilai) * d;
        if (Math.abs(m.buka - m.nilai) < 0.003) m.nilai = m.buka;
        else sibuk = true;
      }
      this.gambar();
      if (sibuk) this.raf = requestAnimationFrame(langkah);
    };
    this.raf = requestAnimationFrame(langkah);
  }

  private gambar() {
    if (this.w < 2 || this.h < 2 || !this.ruang) return;
    for (const m of this.isi.values())
      for (const g of m.gerak) {
        if (g.putar) g.g.rotation.y = g.putar * m.nilai;
        else g.g.position.z = g.z + g.maju * m.nilai;
      }
    const { p, l } = this.ruang;
    const { az, el, fx, fz } = this.kini;
    const jauh = this.kini.jauh / this.kini.zoom;
    const y = this.kini.y + this.kini.fy;
    const [tx, tz] = [p / 2 + fx, l / 2 + fz];
    const c = this.cam;
    c.aspect = this.w / this.h;
    c.position.set(
      tx + Math.sin(az) * Math.cos(el) * jauh,
      y + Math.sin(el) * jauh,
      tz + Math.cos(az) * Math.cos(el) * jauh,
    );
    c.lookAt(tx, y, tz);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
    this.r.render(this.scene, c);
    this.berubah();
  }

  buang() {
    cancelAnimationFrame(this.raf);
    for (const m of this.isi.values()) this.copot(m);
    this.bahan.kayu.map?.dispose();
    this.bahan.rotan.map?.dispose();
    this.r.dispose();
  }
}
