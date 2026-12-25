// Panggung 3D di Beranda: satu ruangan digambar dua kali. Kiri garis pembatas = gambar kerja (garis & ukuran),
// kanan = hasil jadi (bahan & lampu). Semua satuan meter. Digambar hanya saat ada perubahan atau gerakan.
import {
  AdditiveBlending,
  NeutralToneMapping,
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Raycaster,
  RepeatWrapping,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
  type Object3D,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { cariHpl, type RuangId, type Slot } from './ruang';

/** Kotak kosong di kanvas untuk ruangan, dalam piksel CSS */
export type Tata = { x: number; y: number; w: number; h: number };
export type Setelan = {
  ruang: RuangId;
  warna: Record<Slot, string>;
  lampu: boolean;
  bongkar: boolean;
};

const HASIL = 0;
const GAMBAR = 1;
const WARNA_GARIS = '#f0dfc3';
const WARNA_BIDANG = '#1d3a2f';

type Gerak = { g: Group; putar: number; maju: number; buka: number; tuju: number; asal: Vector3 };
type Modul = { g: Group; asal: Vector3; arah: Vector3; urut: number };
type Lampu = { p: PointLight; terang: number };
type Isi = {
  akar: Group;
  modul: Modul[];
  gerak: Gerak[];
  ukuran: Group;
  pusat: Vector3;
  luas: { w: number; h: number; d: number };
  yaw: number;
  batas: number;
};

/* ---------- Tekstur ---------- */
const kanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
};
function acakan(n: number) {
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}
const jadikan = (c: HTMLCanvasElement) => {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
/** Serat kayu tegak; 1 tekstur = 1 meter */
function teksturSerat(dasar: string, serat: string) {
  const [c, x] = kanvas(512, 1024);
  const r = acakan(11);
  x.fillStyle = dasar;
  x.fillRect(0, 0, 512, 1024);
  x.strokeStyle = serat;
  for (let i = 0; i < 210; i++) {
    const px = r() * 512;
    const a = 1 + r() * 5;
    const f = r() * 6.283;
    x.globalAlpha = 0.04 + r() * 0.2;
    x.lineWidth = 0.6 + r() * r() * 5;
    for (const geser of [-512, 0, 512]) {
      x.beginPath();
      for (let y = 0; y <= 1024; y += 32)
        x.lineTo(px + geser + a * Math.sin((y / 1024) * 6.283 + f), y);
      x.stroke();
    }
  }
  return jadikan(c);
}
function teksturKeramik() {
  const [c, x] = kanvas(512, 256);
  const r = acakan(5);
  x.fillStyle = '#d9d3c7';
  x.fillRect(0, 0, 512, 256);
  for (let b = 0; b < 4; b++)
    for (let k = -1; k < 3; k++) {
      const s = 240 + r() * 10;
      x.fillStyle = `rgb(${s},${s - 2},${s - 8})`;
      x.fillRect(k * 256 + (b % 2) * 128 + 2, b * 64 + 2, 252, 60);
    }
  return jadikan(c);
}
function teksturLantai() {
  const [c, x] = kanvas(512, 512);
  x.fillStyle = '#c4b8a6';
  x.fillRect(0, 0, 512, 512);
  x.strokeStyle = '#a5988a';
  x.lineWidth = 3;
  x.strokeRect(0, 0, 512, 512);
  return jadikan(c);
}
function teksturParket() {
  const [c, x] = kanvas(1024, 512);
  const r = acakan(23);
  for (let b = 0; b < 4; b++)
    for (let k = -1; k < 2; k++) {
      const l = 47 + r() * 7;
      const px = k * 1024 + ((b * 370) % 1024);
      x.fillStyle = `hsl(31 33% ${l}%)`;
      x.fillRect(px, b * 128, 1024, 128);
      x.fillStyle = 'rgba(70,42,20,.10)';
      for (let i = 0; i < 26; i++) x.fillRect(px, b * 128 + r() * 128, 1024, 1 + r() * 2);
      x.fillStyle = 'rgba(50,30,15,.45)';
      x.fillRect(px, b * 128, 2, 128);
      x.fillRect(px, b * 128, 1024, 2);
    }
  return jadikan(c);
}
function teksturBatu() {
  const [c, x] = kanvas(512, 512);
  const r = acakan(31);
  x.fillStyle = '#efece6';
  x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1500; i++) {
    x.fillStyle = `rgba(${120 + r() * 60},${110 + r() * 50},${95 + r() * 50},.35)`;
    x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2);
  }
  return jadikan(c);
}
/** Cahaya lampu garis yang jatuh di dinding: terang di atas, habis di bawah */
function teksturCahaya() {
  const [c, x] = kanvas(128, 128);
  const g = x.createLinearGradient(0, 0, 0, 128);
  for (let i = 0; i <= 8; i++)
    g.addColorStop(i / 8, `rgba(255,255,255,${Math.pow(1 - i / 8, 2.2).toFixed(3)})`);
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  x.globalCompositeOperation = 'destination-in';
  const s = x.createLinearGradient(0, 0, 128, 0);
  s.addColorStop(0, 'rgba(0,0,0,0)');
  s.addColorStop(0.14, '#000');
  s.addColorStop(0.86, '#000');
  s.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = s;
  x.fillRect(0, 0, 128, 128);
  return jadikan(c);
}

/* ---------- Panggung ---------- */
export function buatPanggung(
  el: HTMLCanvasElement,
  aksi: { siap: () => void; arahkan: (bisa: boolean) => void },
) {
  const gl = new WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  gl.toneMapping = NeutralToneMapping;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFShadowMap;
  gl.shadowMap.autoUpdate = false;
  gl.setScissorTest(true);
  gl.autoClear = false;
  const scene = new Scene();
  const pm = new PMREMGenerator(gl);
  const env = pm.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  pm.dispose();
  const cam = new PerspectiveCamera(30, 1, 0.1, 60);

  /* Bahan */
  const std = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) =>
    new MeshStandardMaterial({ roughness: 0.6, envMapIntensity: 0.5, ...o });
  const serat = new Map<string, CanvasTexture>();
  const slot: Record<Slot, MeshStandardMaterial> = {
    satu: std({ roughness: 0.5 }),
    dua: std({ roughness: 0.55 }),
  };
  const keramik = teksturKeramik();
  const lantai = teksturLantai();
  const parket = teksturParket();
  const batu = teksturBatu();
  const cahaya = teksturCahaya();
  const m = {
    dinding: std({ color: '#cdbfa9', roughness: 0.95 }),
    keramik: std({ map: keramik, roughness: 0.3 }),
    lantai: std({ map: lantai, roughness: 0.4 }),
    parket: std({ map: parket, roughness: 0.55 }),
    batu: std({ map: batu, roughness: 0.3 }),
    dalam: std({ color: '#dcd8cf' }),
    putih: std({ color: '#eceae4' }),
    hitam: std({ color: '#1a1b1c', roughness: 0.35 }),
    kulkas: std({ color: '#2f3336', roughness: 0.35, metalness: 0.6, envMapIntensity: 0.9 }),
    layar: std({ color: '#08090a', roughness: 0.12, envMapIntensity: 1 }),
    emas: std({ color: '#b98d4e', roughness: 0.32, metalness: 0.85, envMapIntensity: 1.2 }),
    krem: std({ color: '#ddccb4', roughness: 0.95 }),
    karpet: std({ color: '#cfc4b3', roughness: 1 }),
    daun: std({ color: '#5f7d4c', roughness: 0.8 }),
    tanah: std({ color: '#a46a49', roughness: 0.85 }),
    cermin: std({ color: '#cfd6d6', roughness: 0.05, metalness: 1, envMapIntensity: 1.3 }),
    kain1: std({ color: '#8c7a68', roughness: 1 }),
    kain2: std({ color: '#d9d2c7', roughness: 1 }),
    kain3: std({ color: '#4f5f57', roughness: 1 }),
    kaca: new MeshStandardMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.12,
      roughness: 0.05,
      envMapIntensity: 1.2,
      depthWrite: false,
    }),
    garisLampu: new MeshStandardMaterial({ color: '#fff4dd', emissive: '#ffcb82' }),
    sinar: new MeshBasicMaterial({
      map: cahaya,
      color: '#ffb45e',
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      opacity: 0,
    }),
  };
  const ber1m = new Set<Material>([slot.satu, slot.dua, m.batu, m.keramik, m.lantai, m.parket]);
  const bidang = new MeshBasicMaterial({
    color: WARNA_BIDANG,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: 1.5,
    polygonOffsetUnits: 2,
  });
  const pena = new LineMaterial({ color: WARNA_GARIS, linewidth: 1.4, toneMapped: false });
  const penaTipis = new LineMaterial({
    color: '#d8b07a',
    linewidth: 1.1,
    toneMapped: false,
  });

  /* Cahaya */
  const langit = new HemisphereLight('#fffaf0', '#b9a88f', 1.5);
  const matahari = new DirectionalLight('#fff1dc', 2.6);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(2048, 2048);
  matahari.shadow.radius = 4;
  matahari.shadow.bias = -0.0004;
  matahari.shadow.normalBias = 0.02;
  Object.assign(matahari.shadow.camera, {
    left: -4,
    right: 4,
    top: 4,
    bottom: -3,
    near: 1,
    far: 16,
  });
  scene.add(langit, matahari, matahari.target);
  // Jumlah lampu tetap supaya bahan tidak perlu disusun ulang saat ruang berganti
  const lampu: Lampu[] = Array.from({ length: 5 }, () => {
    const p = new PointLight('#ffd3a3', 0, 3.2, 1.7);
    scene.add(p);
    return { p, terang: 0 };
  });

  /* ---------- Pembuat bentuk ---------- */
  const tambahGaris = (g: Object3D, geo: BufferGeometry, x: number, y: number, z: number) => {
    const e = new EdgesGeometry(geo, 25);
    const p = e.getAttribute('position');
    const list = ((g.userData.garis as number[] | undefined) ??
      (g.userData.garis = [])) as number[];
    for (let i = 0; i < p.count; i++) list.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z);
    e.dispose();
  };
  const pasang = (
    g: Object3D,
    geo: BufferGeometry,
    mat: Material,
    [x, y, z]: readonly [number, number, number],
    garis = true,
  ) => {
    const a = new Mesh(geo, mat);
    a.position.set(x, y, z);
    a.castShadow = mat !== m.kaca && mat !== m.garisLampu;
    a.receiveShadow = true;
    g.add(a);
    if (garis) {
      const b = new Mesh(geo, bidang);
      b.position.copy(a.position);
      b.layers.set(GAMBAR);
      g.add(b);
      tambahGaris(g, geo, x, y, z);
    }
    return a;
  };
  /** Balok dari sudut kiri-bawah-belakang (x, y, z) */
  const balok = (
    g: Object3D,
    mat: Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    garis = true,
    rebah = false,
  ) => {
    const geo = new BoxGeometry(w, h, d);
    if (ber1m.has(mat)) {
      const n = geo.getAttribute('normal');
      const p = geo.getAttribute('position');
      const uv = geo.getAttribute('uv');
      for (let i = 0; i < uv.count; i++) {
        const [px, py, pz] = [p.getX(i) + x + w / 2, p.getY(i) + y + h / 2, p.getZ(i) + z + d / 2];
        const [u, v] =
          Math.abs(n.getY(i)) > 0.5 ? [pz, px] : Math.abs(n.getX(i)) > 0.5 ? [pz, py] : [px, py];
        const skala =
          mat === m.keramik ? 2.5 : mat === m.lantai ? 1.65 : mat === m.parket ? 0.8 : 1;
        if (rebah || mat === m.parket) uv.setXY(i, v * skala, u * skala);
        else uv.setXY(i, u * skala, v * skala * (mat === m.keramik ? 2 : 1));
      }
    }
    return pasang(g, geo, mat, [x + w / 2, y + h / 2, z + d / 2], garis);
  };
  const tabung = (
    g: Object3D,
    mat: Material,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    r2 = r,
    sisi = 28,
  ) => pasang(g, new CylinderGeometry(r2, r, h, sisi), mat, [x, y + h / 2, z]);

  const buatIsi = (id: RuangId): Isi & { lampu: { di: Vector3; terang: number }[] } => {
    const akar = new Group();
    const modul: Modul[] = [];
    const gerak: Gerak[] = [];
    const titik: { di: Vector3; terang: number }[] = [];
    const ukuran = new Group();
    akar.add(ukuran);

    const mod = (induk: Object3D, arah: [number, number, number]) => {
      const g = new Group();
      induk.add(g);
      modul.push({ g, asal: new Vector3(), arah: new Vector3(...arah), urut: modul.length });
      return g;
    };
    const bergerak = (
      g: Object3D,
      x: number,
      y: number,
      z: number,
      putar: number,
      maju: number,
    ) => {
      const d = new Group();
      d.position.set(x, y, z);
      g.add(d);
      const k: Gerak = { g: d, putar, maju, buka: 0, tuju: 0, asal: d.position.clone() };
      d.userData.gerak = k;
      gerak.push(k);
      return d;
    };
    const T = 0.018;
    /** Badan kabinet berongga, terbuka di depan */
    const badan = (
      g: Object3D,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      luar: Material = m.dalam,
      rak = 1,
    ) => {
      balok(g, luar, x, y, z, T, h, d);
      balok(g, luar, x + w - T, y, z, T, h, d);
      balok(g, luar, x + T, y, z, w - 2 * T, T, d, false);
      balok(g, luar, x + T, y + h - T, z, w - 2 * T, T, d, false);
      balok(g, m.dalam, x + T, y + T, z, w - 2 * T, h - 2 * T, 0.008, false);
      for (let i = 1; i <= rak; i++)
        balok(g, m.dalam, x + T, y + (h * i) / (rak + 1), z, w - 2 * T, T, d - 0.04, false);
    };
    const gagang = (d: Object3D, x: number, y: number, h: number, mat: Material) =>
      balok(d, mat, x, y, 0.02, 0.014, h, 0.022);
    /** Daun pintu datar */
    const pintu = (
      g: Object3D,
      mat: Material,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      engsel: 'kiri' | 'kanan',
      pegang: Material | null = m.hitam,
      diAtas = false,
    ) => {
      const kiri = engsel === 'kiri';
      const d = bergerak(g, kiri ? x : x + w, y, z, kiri ? -1.75 : 1.75, 0);
      const s = 0.003;
      balok(d, mat, kiri ? s : -w + s, s, 0, w - 2 * s, h - 2 * s, 0.02);
      if (pegang) gagang(d, kiri ? w - 0.05 : -w + 0.036, diAtas ? 0.05 : h - 0.21, 0.16, pegang);
      return d;
    };
    const laci = (
      g: Object3D,
      mat: Material,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      dalam: number,
      pegang: Material | null = m.hitam,
    ) => {
      const d = bergerak(g, x, y, z, 0, dalam * 0.72);
      balok(d, mat, 0.002, 0.002, 0, w - 0.004, h - 0.004, 0.02);
      balok(d, m.putih, 0.03, 0.02, -dalam + 0.03, w - 0.06, 0.01, dalam - 0.04, false);
      balok(d, m.putih, 0.03, 0.02, -dalam + 0.03, 0.012, h * 0.62, dalam - 0.04, false);
      balok(d, m.putih, w - 0.042, 0.02, -dalam + 0.03, 0.012, h * 0.62, dalam - 0.04, false);
      balok(d, m.putih, 0.03, 0.02, -dalam + 0.03, w - 0.06, h * 0.62, 0.012, false);
      if (pegang) balok(d, pegang, w / 2 - 0.08, h - 0.045, 0.02, 0.16, 0.014, 0.022);
      return d;
    };
    const garisLampu = (
      g: Object3D,
      x: number,
      y: number,
      z: number,
      w: number,
      jatuh: number,
      belakang = 0.012,
    ) => {
      balok(g, m.garisLampu, x, y - 0.012, z, w, 0.01, 0.014, false);
      const s = new Mesh(new PlaneGeometry(w, jatuh), m.sinar);
      s.position.set(x + w / 2, y - jatuh / 2, belakang);
      g.add(s);
    };
    const tanaman = (g: Object3D, x: number, y: number, z: number, s = 1) => {
      tabung(g, m.tanah, x, y, z, 0.045 * s, 0.08 * s, 0.06 * s);
      const r = acakan(Math.round(x * 100 + y * 1000) + 3);
      for (let i = 0; i < 9; i++) {
        const geo = new SphereGeometry(0.05 * s, 8, 6);
        geo.scale(0.55, 1.5, 0.35);
        geo.rotateZ((r() - 0.5) * 1.7);
        geo.rotateY(r() * 6.28);
        pasang(
          g,
          geo,
          m.daun,
          [x + (r() - 0.5) * 0.12 * s, y + (0.13 + r() * 0.07) * s, z + (r() - 0.5) * 0.1 * s],
          false,
        );
      }
    };
    const teks = (isi: string, x: number, y: number, z: number) => {
      const [c, k] = kanvas(320, 96);
      k.font = `600 54px ${getComputedStyle(document.body).fontFamily}`;
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      k.fillStyle = '#ecc993';
      k.fillText(isi, 160, 50);
      const t = jadikan(c);
      const s = new Sprite(
        new SpriteMaterial({ map: t, toneMapped: false, depthTest: false, transparent: true }),
      );
      s.position.set(x, y, z);
      s.scale.set(0.5, 0.15, 1);
      s.layers.set(GAMBAR);
      ukuran.add(s);
    };
    /** Garis ukuran dari a ke b dengan tanda di kedua ujung */
    const ukur = (a: Vector3, b: Vector3, tanda: Vector3, geser: Vector3) => {
      const list = ((ukuran.userData.garis as number[] | undefined) ??
        (ukuran.userData.garis = [])) as number[];
      list.push(...a.toArray(), ...b.toArray());
      for (const p of [a, b])
        list.push(
          ...p.clone().addScaledVector(tanda, 0.05).toArray(),
          ...p.clone().addScaledVector(tanda, -0.05).toArray(),
        );
      const t = a.clone().add(b).multiplyScalar(0.5).add(geser);
      teks(`${Math.round(a.distanceTo(b) * 100)} cm`, t.x, t.y, t.z);
    };
    const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
    const sisi = (x: number, z: number, kanan: boolean) => {
      const g = new Group();
      g.position.set(x, 0, z);
      g.rotation.y = kanan ? -Math.PI / 2 : Math.PI / 2;
      akar.add(g);
      return g;
    };
    /** Ruang kosong: lantai, dinding belakang, dan dinding samping */
    const kotakRuang = (kiri: number, kanan: number, alas: Material, sampingKiri = false) => {
      const g = new Group();
      akar.add(g);
      const TG = 3;
      balok(g, alas, kiri, -0.05, 0, kanan - kiri, 0.05, 9, false);
      balok(g, m.dinding, kiri, 0, -0.1, kanan - kiri + 0.1, TG + 3, 0.1, false);
      balok(g, m.dinding, kanan, 0, 0, 0.1, TG + 3, 9, false);
      if (sampingKiri) balok(g, m.dinding, kiri - 0.1, 0, 0, 0.1, TG + 3, 9, false);
      g.children.forEach((c) => (c.castShadow = false));
      const ki = sampingKiri ? kiri : -0.35;
      g.userData.garis = [
        ki,
        0,
        0,
        kanan,
        0,
        0,
        kanan,
        0,
        0,
        kanan,
        TG,
        0,
        kanan,
        0,
        0,
        kanan,
        0,
        3,
      ];
      if (sampingKiri) g.userData.garis.push(kiri, 0, 0, kiri, TG, 0, kiri, 0, 0, kiri, 0, 3);
      return g;
    };

    let isi: Omit<Isi, 'akar' | 'modul' | 'gerak' | 'ukuran'>;

    if (id === 'dapur') {
      const X = 2.8;
      kotakRuang(-9, X, m.lantai);
      const B = new Group();
      akar.add(B);
      const K = sisi(X, 0, true);
      // Menara kulkas
      let g = mod(B, [-0.55, 0, 0.25]);
      balok(g, slot.dua, 0, 0, 0, 0.03, 1.9, 0.64);
      balok(g, slot.dua, 0.71, 0, 0, 0.03, 1.9, 0.64);
      balok(g, slot.dua, 0, 1.9, 0, 0.74, 0.03, 0.64);
      balok(g, m.kulkas, 0.05, 0.04, 0.02, 0.64, 1.78, 0.56);
      for (const [y, h] of [
        [0.05, 1.16],
        [1.22, 0.58],
      ] as const) {
        const d = bergerak(g, 0.69, y, 0.585, 1.6, 0);
        balok(d, m.kulkas, -0.64, 0, 0, 0.64, h, 0.05);
        balok(d, m.hitam, -0.615, h > 1 ? h - 0.45 : 0.05, 0.05, 0.02, 0.38, 0.03);
      }
      g = mod(B, [-0.55, 0.35, 0.3]);
      badan(g, 0, 1.94, 0, 0.74, 0.78, 0.6, slot.satu);
      pintu(g, slot.satu, 0, 1.94, 0.6, 0.37, 0.78, 'kiri', null);
      pintu(g, slot.satu, 0.37, 1.94, 0.6, 0.37, 0.78, 'kanan', null);
      // Kabinet bawah sisi belakang
      g = mod(B, [-0.1, -0.05, 0.75]);
      balok(g, m.hitam, 0.76, 0, 0, 2.0, 0.09, 0.54);
      badan(g, 0.76, 0.09, 0, 0.84, 0.76, 0.58, slot.dua, 0);
      pintu(g, slot.dua, 0.76, 0.09, 0.58, 0.42, 0.76, 'kiri', null);
      pintu(g, slot.dua, 1.18, 0.09, 0.58, 0.42, 0.76, 'kanan', null);
      badan(g, 1.6, 0.09, 0, 0.58, 0.76, 0.58, slot.dua, 1);
      pintu(g, slot.dua, 1.6, 0.09, 0.58, 0.58, 0.76, 'kiri', null);
      // Meja batu + wastafel
      g = mod(B, [0, 0.32, 0.5]);
      balok(g, m.batu, 0.74, 0.85, 0, X - 0.74, 0.045, 0.62);
      balok(g, m.hitam, 1.0, 0.893, 0.12, 0.56, 0.006, 0.38);
      balok(g, m.layar, 1.04, 0.897, 0.155, 0.48, 0.004, 0.31, false);
      tabung(g, m.hitam, 1.28, 0.895, 0.075, 0.014, 0.33, 0.014, 12);
      balok(g, m.hitam, 1.266, 1.215, 0.065, 0.028, 0.022, 0.2);
      tabung(g, m.hitam, 1.28, 1.15, 0.255, 0.012, 0.07, 0.012, 12);
      // Rak bumbu
      balok(g, slot.dua, 1.86, 0.895, 0.05, 0.26, 0.012, 0.12);
      balok(g, slot.dua, 1.86, 1.06, 0.05, 0.26, 0.012, 0.12);
      balok(g, slot.dua, 1.86, 0.895, 0.05, 0.012, 0.32, 0.12);
      balok(g, slot.dua, 2.108, 0.895, 0.05, 0.012, 0.32, 0.12);
      for (let i = 0; i < 4; i++) {
        tabung(g, i % 2 ? m.krem : m.tanah, 1.905 + i * 0.055, 0.908, 0.11, 0.021, 0.09, 0.021, 12);
        tabung(g, i % 2 ? m.daun : m.krem, 1.905 + i * 0.055, 1.073, 0.11, 0.021, 0.09, 0.021, 12);
      }
      // Keramik dinding
      g = mod(B, [0, 0.05, 0.12]);
      balok(g, m.keramik, 0.74, 0.895, 0, X - 0.74, 0.66, 0.01);
      const gk = mod(K, [0, 0.05, 0.12]);
      balok(gk, m.keramik, 0.01, 0.895, 0, 2.29, 0.66, 0.01);
      // Kabinet atas belakang + rak piring kaca
      g = mod(B, [-0.12, 0.42, 0.55]);
      badan(g, 0.76, 1.98, 0, 0.86, 0.74, 0.36, slot.satu);
      pintu(g, slot.satu, 0.76, 1.98, 0.36, 0.43, 0.74, 'kiri', null);
      pintu(g, slot.satu, 1.19, 1.98, 0.36, 0.43, 0.74, 'kanan', null);
      badan(g, 0.76, 1.54, 0, 0.86, 0.42, 0.36, m.hitam, 0);
      for (let i = 0; i < 9; i++) {
        const geo = new CylinderGeometry(0.085, 0.085, 0.008, 24);
        geo.rotateZ(Math.PI / 2);
        pasang(g, geo, m.putih, [0.86 + i * 0.045, 1.65, 0.18]);
      }
      for (let i = 0; i < 4; i++)
        tabung(g, m.krem, 1.34 + i * 0.065, 1.56, 0.2, 0.024, 0.11, 0.028, 16);
      const dk = new Group();
      dk.position.set(0.76, 1.96, 0.36);
      g.add(dk);
      balok(dk, m.hitam, 0, -0.42, 0, 0.86, 0.03, 0.02);
      balok(dk, m.hitam, 0, -0.03, 0, 0.86, 0.03, 0.02);
      balok(dk, m.hitam, 0, -0.42, 0, 0.03, 0.42, 0.02);
      balok(dk, m.hitam, 0.83, -0.42, 0, 0.03, 0.42, 0.02);
      balok(dk, m.kaca, 0.03, -0.39, 0.006, 0.8, 0.36, 0.006, false);
      garisLampu(g, 0.79, 1.94, 0.06, 0.8, 0.36, 0.022);
      garisLampu(g, 0.78, 1.54, 0.05, 0.82, 0.6);
      // Rak sudut terbuka
      g = mod(B, [0.22, 0.5, 0.35]);
      balok(g, slot.dua, 1.62, 1.54, 0, X - 1.62, 1.18, 0.012);
      for (const y of [1.54, 1.93, 2.32, 2.7])
        balok(g, slot.dua, 1.62, y, 0.012, X - 1.62, 0.022, 0.34, true, true);
      garisLampu(g, 1.66, 1.54, 0.05, X - 1.72, 0.6);
      garisLampu(g, 1.66, 1.93, 0.05, 0.76, 0.3, 0.016);
      garisLampu(g, 1.66, 2.32, 0.05, 0.76, 0.3, 0.016);
      tanaman(g, 1.82, 1.952, 0.19, 1.15);
      tabung(g, m.krem, 2.12, 1.952, 0.19, 0.05, 0.13, 0.035);
      tabung(g, m.putih, 1.85, 1.562, 0.19, 0.07, 0.06, 0.09);
      tabung(g, m.tanah, 2.14, 1.562, 0.19, 0.045, 0.17, 0.03);
      const piring = new CylinderGeometry(0.12, 0.12, 0.012, 32);
      piring.rotateX(1.4);
      pasang(g, piring, m.krem, [1.98, 2.46, 0.07]);
      // Sisi kanan: kabinet bawah + laci
      g = mod(K, [0.55, -0.05, 0.62]);
      balok(g, m.hitam, 0.62, 0, 0, 1.68, 0.09, 0.54);
      badan(g, 0.62, 0.09, 0, 0.6, 0.76, 0.58, slot.dua, 0);
      [0.09, 0.4, 0.63].forEach((y, i) =>
        laci(g, slot.dua, 0.62, y, 0.58, 0.6, [0.31, 0.23, 0.22][i]!, 0.5, null),
      );
      badan(g, 1.22, 0.09, 0, 1.08, 0.76, 0.58, slot.dua, 0);
      pintu(g, slot.dua, 1.22, 0.09, 0.58, 0.54, 0.76, 'kiri', null);
      pintu(g, slot.dua, 1.76, 0.09, 0.58, 0.54, 0.76, 'kanan', null);
      g = mod(K, [0.5, 0.3, 0.4]);
      balok(g, m.batu, 0.62, 0.85, 0, 1.7, 0.045, 0.62);
      balok(g, m.layar, 1.36, 0.895, 0.09, 0.74, 0.012, 0.43);
      for (const x of [1.54, 1.92]) {
        tabung(g, m.kulkas, x, 0.905, 0.32, 0.085, 0.015, 0.06);
        tabung(g, m.hitam, x, 0.918, 0.32, 0.11, 0.012, 0.11);
      }
      // Kabinet atas kanan + penghisap asap
      g = mod(K, [0.42, 0.42, 0.45]);
      badan(g, 0.36, 1.54, 0, 0.84, 1.18, 0.36, slot.satu);
      pintu(g, slot.satu, 0.36, 1.54, 0.36, 0.42, 1.18, 'kiri', null);
      pintu(g, slot.satu, 0.78, 1.54, 0.36, 0.42, 1.18, 'kanan', null);
      badan(g, 1.2, 1.9, 0, 1.1, 0.82, 0.36, slot.satu);
      pintu(g, slot.satu, 1.2, 1.9, 0.36, 0.55, 0.82, 'kiri', null);
      pintu(g, slot.satu, 1.75, 1.9, 0.36, 0.55, 0.82, 'kanan', null);
      garisLampu(g, 0.4, 1.54, 0.05, 0.78, 0.6);
      g = mod(K, [0.7, 0.12, 0.6]);
      balok(g, m.hitam, 1.24, 1.74, 0, 1.0, 0.15, 0.34);
      balok(g, m.hitam, 1.24, 1.66, 0, 1.0, 0.08, 0.5);
      garisLampu(g, 1.36, 1.66, 0.1, 0.76, 0.7);
      titik.push(
        { di: v(1.2, 1.42, 0.3), terang: 0.9 },
        { di: v(2.2, 1.42, 0.3), terang: 0.8 },
        { di: v(2.45, 1.5, 1.6), terang: 0.9 },
        { di: v(1.95, 2.1, 0.45), terang: 0.35 },
        { di: v(1.2, 1.75, 0.5), terang: 0.35 },
      );
      ukur(v(0, 2.92, 0.1), v(X, 2.92, 0.1), v(0, 1, 0), v(0, 0.12, 0));
      ukur(v(-0.16, 0, 0.6), v(-0.16, 2.72, 0.6), v(1, 0, 0), v(-0.22, 0, 0));
      ukur(v(0.76, 0.02, 0.85), v(2.18, 0.02, 0.85), v(0, 0, 1), v(0, 0, 0.2));
      isi = {
        pusat: v(1.42, 1.36, 0.7),
        luas: { w: 3.5, h: 3.05, d: 1.6 },
        yaw: -0.34,
        batas: 0.42,
      };
    } else if (id === 'tv') {
      const X = 3.5;
      kotakRuang(-9, X, m.parket);
      const B = new Group();
      akar.add(B);
      const K = sisi(X, 0, true);
      let g = mod(B, [-0.6, 0, 0.35]);
      balok(g, m.putih, 0, 0, 0, 0.56, 2.7, 0.02);
      for (let i = 0; i < 9; i++) balok(g, m.putih, 0.015 + i * 0.061, 0, 0.02, 0.034, 2.7, 0.03);
      // Kolom ambalan
      g = mod(B, [-0.3, 0.1, 0.75]);
      balok(g, slot.dua, 0.56, 0, 0, 0.4, 2.7, 0.03);
      for (let i = 0; i < 5; i++) {
        const y = 1.02 + i * 0.32;
        balok(g, slot.dua, 0.56, y, 0.03, 0.4, 0.028, 0.23, true, true);
        garisLampu(g, 0.575, y, 0.05, 0.37, 0.28, 0.036);
      }
      tanaman(g, 0.76, 1.048, 0.15, 0.95);
      tabung(g, m.krem, 0.7, 1.368, 0.14, 0.04, 0.14, 0.028);
      for (let i = 0; i < 5; i++)
        balok(
          g,
          [m.kain1, m.krem, m.kain3, m.putih, m.tanah][i]!,
          0.64 + i * 0.034,
          1.688,
          0.06,
          0.03,
          0.19 - (i % 2) * 0.03,
          0.14,
        );
      tabung(g, m.tanah, 0.82, 2.008, 0.14, 0.055, 0.09, 0.04);
      // Panel dinding
      for (let i = 0; i < 3; i++) {
        g = mod(B, [0.12 * (i - 0.4), 0.1 * i, 0.14 + i * 0.1]);
        const w = (X - 0.96) / 3;
        balok(g, slot.satu, 0.96 + i * w + 0.004, 0, 0, w - 0.008, 2.7, 0.03);
      }
      // TV
      g = mod(B, [0.05, 0.2, 1.15]);
      balok(g, m.hitam, 1.72, 1.36, 0.03, 0.4, 0.3, 0.03);
      balok(g, m.hitam, 1.28, 1.12, 0.06, 1.32, 0.76, 0.03);
      balok(g, m.layar, 1.29, 1.13, 0.09, 1.3, 0.74, 0.004, false);
      // Meja menerus
      g = mod(B, [0, -0.12, 0.75]);
      balok(g, slot.dua, 0.56, 0.74, 0.03, X - 0.56, 0.035, 0.45, true, true);
      balok(g, slot.dua, 0.56, 0.5, 0.03, X - 0.56, 0.025, 0.43, true, true);
      for (const x of [0.56, 1.29, 2.02, 2.75, X - 0.02])
        balok(g, slot.dua, x, 0.525, 0.03, 0.02, 0.215, 0.43);
      laci(g, m.putih, 0.58, 0.525, 0.455, 0.71, 0.215, 0.38);
      laci(g, m.putih, 1.31, 0.525, 0.455, 0.71, 0.215, 0.38);
      balok(g, m.hitam, 2.12, 0.527, 0.1, 0.42, 0.06, 0.26);
      garisLampu(g, 0.6, 0.5, 0.05, X - 0.7, 0.48, 0.034);
      // Meja sudut di sisi kanan
      g = mod(K, [0.55, 0.1, 0.3]);
      balok(g, slot.satu, 0.03, 0, 0, 0.85, 2.7, 0.03);
      balok(g, m.cermin, 0.89, 0.785, 0.004, 0.62, 1.7, 0.02);
      balok(g, slot.satu, 1.52, 0, 0, 0.6, 2.7, 0.03);
      g = mod(K, [0.6, -0.1, 0.6]);
      balok(g, slot.dua, 0.48, 0.74, 0.03, 1.64, 0.035, 0.5, true, true);
      balok(g, slot.dua, 0.48, 0.52, 0.03, 1.64, 0.02, 0.46, true, true);
      laci(g, m.putih, 0.66, 0.54, 0.49, 0.72, 0.2, 0.42);
      laci(g, m.putih, 1.39, 0.54, 0.49, 0.72, 0.2, 0.42);
      balok(g, slot.dua, 2.1, 0.52, 0.03, 0.02, 0.22, 0.46);
      tabung(g, m.krem, 1.85, 0.775, 0.2, 0.05, 0.17, 0.032);
      // Bangku dan karpet
      g = mod(akar, [0, 0, 0.2]);
      balok(g, m.karpet, 0.9, 0, 0.95, 1.7, 0.012, 1.25);
      tabung(g, m.krem, 2.35, 0, 1.35, 0.21, 0.43, 0.21, 36);
      titik.push(
        { di: v(0.78, 2.2, 0.45), terang: 0.55 },
        { di: v(0.78, 1.55, 0.45), terang: 0.55 },
        { di: v(0.78, 0.95, 0.45), terang: 0.45 },
        { di: v(1.5, 0.36, 0.35), terang: 0.6 },
        { di: v(2.8, 0.36, 0.35), terang: 0.6 },
      );
      ukur(v(0, 2.92, 0.05), v(X, 2.92, 0.05), v(0, 1, 0), v(0, 0.12, 0));
      ukur(v(-0.16, 0, 0.1), v(-0.16, 2.7, 0.1), v(1, 0, 0), v(-0.24, 0, 0));
      ukur(v(1.28, 1.98, 0.12), v(2.6, 1.98, 0.12), v(0, 1, 0), v(0, 0.11, 0));
      isi = {
        pusat: v(1.72, 1.36, 0.7),
        luas: { w: 4.1, h: 3.05, d: 1.5 },
        yaw: -0.3,
        batas: 0.42,
      };
    } else {
      const X = 3.7;
      const P = 1.72;
      kotakRuang(0, X, m.parket, true);
      const B = new Group();
      akar.add(B);
      const L = sisi(0, P, false);
      const K = sisi(X, 0, true);
      /** Pintu berbingkai dengan lis emas, seperti di foto L-House */
      const berbingkai = (
        g: Object3D,
        x: number,
        y: number,
        w: number,
        h: number,
        kiri: boolean,
        tinggi: boolean,
      ) => {
        const d = bergerak(g, kiri ? x : x + w, y, 0.58, kiri ? -1.5 : 1.5, 0);
        const o = kiri ? 0 : -w;
        const r = 0.055;
        balok(d, slot.dua, o + 0.002, 0.002, 0, w - 0.004, h - 0.004, 0.018);
        balok(d, m.emas, o + r, r, 0.018, w - 2 * r, h - 2 * r, 0.006);
        balok(
          d,
          slot.satu,
          o + r + 0.01,
          r + 0.01,
          0.02,
          w - 2 * r - 0.02,
          h - 2 * r - 0.02,
          0.008,
        );
        const hg = tinggi ? 0.5 : 0.14;
        balok(
          d,
          m.emas,
          kiri ? w - 0.042 : -w + 0.026,
          tinggi ? h / 2 - 0.3 : 0.06,
          0.028,
          0.016,
          hg,
          0.026,
        );
      };
      const lajur = (
        induk: Object3D,
        dari: number,
        n: number,
        w: number,
        arah: (i: number) => [number, number, number],
      ) => {
        for (let i = 0; i < n; i += 2) {
          const k = Math.min(2, n - i);
          const x = dari + i * w;
          let g = mod(induk, arah(i));
          balok(g, slot.dua, x, 0, 0, k * w, 0.08, 0.55);
          badan(g, x, 0.08, 0, k * w, 2.1, 0.58, slot.dua, 0);
          balok(g, m.dalam, x + T, 1.86, 0, k * w - 2 * T, T, 0.52, false);
          balok(g, m.emas, x + T, 1.72, 0.28, k * w - 2 * T, 0.02, 0.02, false);
          const r = acakan(17 + i + Math.round(dari * 10));
          for (let c = 0; c < k * 6; c++)
            balok(
              g,
              [m.kain1, m.kain2, m.kain3, m.krem][Math.floor(r() * 4)]!,
              x + 0.05 + (c * (k * w - 0.1)) / (k * 6),
              0.72 + r() * 0.25,
              0.08,
              0.035,
              0.98 - r() * 0.2,
              0.4,
              false,
            );
          laci(g, slot.dua, x + T, 0.1, 0.52, k * w - 2 * T, 0.24, 0.48, m.emas);
          for (let j = 0; j < k; j++) berbingkai(g, x + j * w, 0.08, w, 2.1, j === 0, true);
          const a = arah(i);
          g = mod(induk, [a[0], a[1] + 0.35, a[2]]);
          badan(g, x, 2.19, 0, k * w, 0.52, 0.58, slot.dua, 0);
          for (let j = 0; j < k; j++) berbingkai(g, x + j * w, 2.19, w, 0.52, j === 0, false);
        }
      };
      lajur(B, 0.6, 4, (X - 1.2) / 4, () => [0, 0, 0.35]);
      lajur(L, 0, 2, (P - 0.6) / 2, () => [-0.25, 0, -0.35]);
      lajur(K, 0.6, 2, (P - 0.6) / 2, () => [0.25, 0, -0.35]);
      for (const [y, h] of [
        [0.08, 2.1],
        [2.19, 0.52],
      ] as const)
        for (const x of [0, X - 0.58]) {
          const u = mod(akar, [x ? 0.25 : -0.25, y > 1 ? 0.35 : 0, -0.35]);
          balok(u, m.emas, x + 0.06, y + 0.06, P, 0.46, h - 0.12, 0.004);
          balok(u, slot.satu, x + 0.07, y + 0.07, P, 0.44, h - 0.14, 0.006);
        }
      const g = mod(akar, [0, 0, 0.5]);
      tabung(g, m.krem, 1.25, 0.02, 1.1, 0.2, 0.42, 0.2, 40);
      tabung(g, m.emas, 1.25, 0, 1.1, 0.205, 0.025, 0.205, 40);
      const c = new Group();
      c.position.set(2.55, 0, 0.95);
      c.rotation.set(-0.12, -0.35, 0);
      g.add(c);
      balok(c, m.putih, -0.21, 0, 0, 0.42, 1.55, 0.035);
      balok(c, m.cermin, -0.17, 0.04, 0.035, 0.34, 1.47, 0.004);
      balok(c, m.garisLampu, -0.185, 0.03, 0.034, 0.012, 1.49, 0.006, false);
      balok(c, m.garisLampu, 0.173, 0.03, 0.034, 0.012, 1.49, 0.006, false);
      titik.push(
        { di: v(1.85, 2.5, 1.5), terang: 1.3 },
        { di: v(1.85, 2.5, 2.6), terang: 0.9 },
        { di: v(2.4, 1.0, 1.3), terang: 0.5 },
        { di: v(0.8, 2.55, 0.9), terang: 0.4 },
        { di: v(2.9, 2.55, 0.9), terang: 0.4 },
      );
      ukur(v(0, 2.88, P), v(X, 2.88, P), v(0, 1, 0), v(0, 0.12, 0));
      ukur(v(-0.1, 0, P), v(-0.1, 2.71, P), v(1, 0, 0), v(-0.27, 0, 0));
      ukur(v(0.62, 0.02, 0.75), v(0.62, 0.02, P), v(1, 0, 0), v(0.28, 0, 0));
      isi = {
        pusat: v(1.85, 1.38, 1.6),
        luas: { w: 4.35, h: 3.0, d: 0.5 },
        yaw: 0,
        batas: 0.3,
      };
    }

    // Garis tepi tiap kelompok digabung jadi satu gambar
    const semua: Object3D[] = [];
    akar.traverse((o) => o.userData.garis && semua.push(o));
    for (const o of semua) {
      const geo = new LineSegmentsGeometry().setPositions(o.userData.garis as number[]);
      const l = new LineSegments2(geo, o === ukuran ? penaTipis : pena);
      l.layers.set(GAMBAR);
      l.raycast = () => {};
      o.add(l);
      delete o.userData.garis;
    }
    return { akar, modul, gerak, ukuran, ...isi, lampu: titik };
  };

  /* ---------- Keadaan ---------- */
  type Ruangan = ReturnType<typeof buatIsi>;
  const jadi = new Map<RuangId, Ruangan>();
  let kini: Ruangan | null = null;
  let idKini: RuangId | null = null;
  let setel: Setelan | null = null;
  const nilai = { lampu: 0, bongkar: 1, yaw: 0, pitch: 0, garis: 1 };
  const tuju = { lampu: 1, bongkar: 0, yaw: 0, pitch: 0, garis: 0.5 };
  let W = 1;
  let H = 1;
  let tata: Tata = { x: 0, y: 0, w: 1, h: 1 };
  let tampak = true;
  let bayangan = true;
  let raf = 0;
  let lalu = 0;
  let buang = false;
  const pelan = window.matchMedia('(prefers-reduced-motion: reduce)');

  const warnai = () => {
    if (!setel) return;
    for (const s of ['satu', 'dua'] as const) {
      const h = cariHpl(setel.warna[s]);
      const b = slot[s];
      let t: CanvasTexture | null = null;
      if (h.serat) {
        t = serat.get(h.id) ?? teksturSerat(h.warna, h.serat);
        serat.set(h.id, t);
      }
      if (!!b.map !== !!t) b.needsUpdate = true;
      b.map = t;
      b.color.set(t ? '#ffffff' : h.warna);
      b.roughness = h.kode?.endsWith('GL') ? 0.22 : 0.55;
    }
  };

  const sudut = new Vector3();
  const kamera = () => {
    if (!kini) return;
    const { pusat, luas, yaw } = kini;
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    // Mundur sampai lebar dan tinggi ruangan muat di kotak yang tersedia
    const besar = 1 + nilai.bongkar * 0.3;
    const jw = (luas.w * besar) / (2 * tan * (tata.w / H));
    const jh = (luas.h * besar) / (2 * tan * (tata.h / H));
    const jauh = Math.max(jw, jh) + luas.d / 2;
    const y = yaw + nilai.yaw;
    const p = 0.09 + nilai.pitch + nilai.bongkar * 0.12;
    cam.aspect = W / H;
    cam.position
      .set(Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p))
      .multiplyScalar(jauh)
      .add(pusat);
    cam.lookAt(pusat);
    const gx = tata.x + tata.w / 2 - W / 2;
    const gy = tata.y + tata.h / 2 - H / 2;
    cam.setViewOffset(W, H, -gx, -gy, W, H);
    cam.updateMatrixWorld();
  };

  const terapkan = () => {
    if (!kini) return;
    const b = nilai.bongkar;
    for (const k of kini.modul) {
      const s = Math.min(1, Math.max(0, b * 1.5 - (k.urut / kini.modul.length) * 0.5));
      k.g.position.copy(k.asal).addScaledVector(k.arah, s * s * (3 - 2 * s) * 0.85);
    }
    kini.ukuran.visible = b < 0.04;
    for (const k of kini.gerak) {
      k.g.rotation.y = k.putar * k.buka;
      k.g.position.z = k.asal.z + k.maju * k.buka;
    }
    const n = nilai.lampu;
    langit.intensity = 0.8 - n * 0.15;
    matahari.intensity = 1.75 - n * 0.4;
    scene.environmentIntensity = 0.55 - n * 0.1;
    m.garisLampu.emissiveIntensity = n * 1.6;
    m.sinar.opacity = n * 0.5 * (1 - Math.min(1, b * 1.4));
    lampu.forEach((l, i) => {
      l.p.intensity = (kini!.lampu[i]?.terang ?? 0) * n * 1.1;
    });
  };

  const gambar = () => {
    const x = Math.round(nilai.garis * W);
    gl.setScissor(0, 0, W, H);
    gl.setClearColor(0, 0);
    gl.clear();
    if (x > 0) {
      gl.setScissor(0, 0, x, H);
      cam.layers.set(GAMBAR);
      gl.render(scene, cam);
    }
    if (x < W) {
      gl.setScissor(x, 0, W - x, H);
      gl.setClearColor('#cdbfa9', 1);
      gl.clear();
      cam.layers.set(HASIL);
      gl.shadowMap.needsUpdate = bayangan;
      bayangan = false;
      gl.render(scene, cam);
    }
  };

  const putar = (t: number) => {
    raf = 0;
    if (buang || !kini) return;
    const dt = Math.min(0.05, lalu ? (t - lalu) / 1000 : 0.016);
    lalu = t;
    let aktif = false;
    const dekati = (a: number, b: number, laju: number) => {
      if (Math.abs(b - a) < 0.0006) return b;
      aktif = true;
      return pelan.matches ? b : a + (b - a) * (1 - Math.exp(-dt * laju));
    };
    const b0 = nilai.bongkar;
    nilai.lampu = dekati(nilai.lampu, tuju.lampu, 4);
    nilai.bongkar = dekati(nilai.bongkar, tuju.bongkar, 2.6);
    nilai.yaw = dekati(nilai.yaw, tuju.yaw, 9);
    nilai.pitch = dekati(nilai.pitch, tuju.pitch, 9);
    nilai.garis = dekati(nilai.garis, tuju.garis, lajuGaris);
    if (nilai.bongkar !== b0) bayangan = true;
    for (const k of kini.gerak) {
      if (k.buka === k.tuju) continue;
      k.buka = dekati(k.buka, k.tuju, 6);
      bayangan = true;
    }
    terapkan();
    kamera();
    gambar();
    laporGaris(nilai.garis);
    if (aktif && tampak) raf = requestAnimationFrame(putar);
    else lalu = 0;
  };
  let lajuGaris = 2;
  let laporGaris: (g: number) => void = () => {};
  const minta = () => {
    if (!raf && tampak && !buang) raf = requestAnimationFrame(putar);
  };

  /* ---------- Sentuhan ---------- */
  const sinar = new Raycaster();
  const cariGerak = (cx: number, cy: number): Gerak | null => {
    if (!kini) return null;
    const r = el.getBoundingClientRect();
    sinar.setFromCamera(
      new Vector2(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2),
      cam,
    );
    sinar.layers.set(HASIL);
    for (const h of sinar.intersectObject(kini.akar, true)) {
      if ((h.object as Mesh).material === m.sinar || (h.object as Mesh).material === m.kaca)
        continue;
      for (let o: Object3D | null = h.object; o; o = o.parent)
        if (o.userData.gerak) return o.userData.gerak as Gerak;
      return null;
    }
    return null;
  };
  let tarik: { id: number; x: number; y: number; yaw: number; pitch: number; jauh: number } | null =
    null;
  const turun = (e: PointerEvent) => {
    if (e.button) return;
    tarik = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      yaw: tuju.yaw,
      pitch: tuju.pitch,
      jauh: 0,
    };
  };
  const geser = (e: PointerEvent) => {
    if (!tarik) {
      if (e.pointerType === 'mouse') aksi.arahkan(!!cariGerak(e.clientX, e.clientY));
      return;
    }
    if (e.pointerId !== tarik.id || !kini) return;
    const dx = e.clientX - tarik.x;
    const dy = e.clientY - tarik.y;
    tarik.jauh = Math.max(tarik.jauh, Math.hypot(dx, dy));
    if (tarik.jauh < 6) return;
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    const b = kini.batas;
    tuju.yaw = Math.min(b, Math.max(-b, tarik.yaw - (dx / Math.max(320, tata.w)) * 1.1));
    // Dengan jari, gerak tegak dipakai untuk menggulir halaman
    if (e.pointerType === 'mouse')
      tuju.pitch = Math.min(0.32, Math.max(-0.05, tarik.pitch + (dy / H) * 0.7));
    minta();
  };
  const lepas = (e: PointerEvent) => {
    if (!tarik || e.pointerId !== tarik.id) return;
    const k = tarik.jauh < 6 && e.type === 'pointerup' ? cariGerak(e.clientX, e.clientY) : null;
    tarik = null;
    if (!k) return;
    k.tuju = k.tuju ? 0 : 1;
    minta();
  };
  el.addEventListener('pointerdown', turun);
  el.addEventListener('pointermove', geser);
  el.addEventListener('pointerup', lepas);
  el.addEventListener('pointercancel', lepas);
  const pantau = new IntersectionObserver(([e]) => {
    tampak = !!e?.isIntersecting;
    minta();
  });
  pantau.observe(el);

  const pilihRuang = (id: RuangId) => {
    if (kini) scene.remove(kini.akar);
    kini = jadi.get(id) ?? buatIsi(id);
    jadi.set(id, kini);
    idKini = id;
    scene.add(kini.akar);
    kini.lampu.forEach((l, i) => lampu[i]!.p.position.copy(l.di));
    const p = kini.pusat;
    matahari.target.position.copy(p);
    matahari.position.copy(p).add(sudut.set(id === 'wardrobe' ? -0.9 : -3.2, 4, 5.2));
    for (const k of kini.gerak) k.buka = k.tuju = 0;
    nilai.bongkar = pelan.matches ? 0 : 1;
    nilai.yaw = nilai.pitch = tuju.yaw = tuju.pitch = 0;
    bayangan = true;
  };

  let pertama = true;
  return {
    atur(s: Setelan) {
      setel = s;
      warnai();
      if (s.ruang !== idKini) pilihRuang(s.ruang);
      tuju.lampu = s.lampu ? 1 : 0;
      tuju.bongkar = s.bongkar ? 1 : 0;
      minta();
      if (pertama) {
        pertama = false;
        // Satu gambar dulu supaya bahan siap sebelum animasi pembuka
        terapkan();
        kamera();
        gambar();
        aksi.siap();
      }
    },
    ukuran(w: number, h: number, t: Tata) {
      W = Math.max(1, w);
      H = Math.max(1, h);
      tata = t;
      // Paling banyak sekitar 3,4 juta piksel supaya tetap ringan di layar besar
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (W * H)));
      gl.setPixelRatio(dpr);
      gl.setSize(W, H, false);
      pena.linewidth = Math.max(1.3, Math.min(W, H) / 620);
      penaTipis.linewidth = pena.linewidth * 0.85;
      if (kini) {
        terapkan();
        kamera();
        gambar();
      }
    },
    /** Letak garis pembatas, 0..1 dari lebar kanvas */
    garis(g: number, halus: boolean) {
      tuju.garis = g;
      lajuGaris = halus ? 2.2 : 40;
      if (!halus) nilai.garis = g;
      minta();
    },
    saatGaris(f: (g: number) => void) {
      laporGaris = f;
    },
    bukaSemua(buka: boolean) {
      kini?.gerak.forEach((k) => (k.tuju = buka ? 1 : 0));
      minta();
    },
    hapus() {
      buang = true;
      cancelAnimationFrame(raf);
      pantau.disconnect();
      el.removeEventListener('pointerdown', turun);
      el.removeEventListener('pointermove', geser);
      el.removeEventListener('pointerup', lepas);
      el.removeEventListener('pointercancel', lepas);
      for (const r of jadi.values())
        r.akar.traverse((o) => {
          if (o instanceof Mesh) (o.geometry as BufferGeometry).dispose();
          if (o instanceof Sprite) {
            o.material.map?.dispose();
            o.material.dispose();
          }
        });
      [...Object.values(m), ...Object.values(slot), bidang, pena, penaTipis].forEach((x) =>
        x.dispose(),
      );
      [keramik, lantai, parket, batu, cahaya, ...serat.values()].forEach((x) => x.dispose());
      env.dispose();
      gl.dispose();
    },
  };
}
export type Panggung = ReturnType<typeof buatPanggung>;
