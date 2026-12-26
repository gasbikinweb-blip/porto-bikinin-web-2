// Panggung 3D Beranda: sofa (rangka, busa, kain) atau bufet (badan, pintu, finishing), lalu barangnya masuk ke
// ruang tamu selebar dinding pengunjung. Satuan meter, punggung barang di z = 0 dan menghadap +z.
// Digambar hanya saat ada gerakan atau perubahan.
import {
  Box3,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  type Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Path,
  PMREMGenerator,
  Raycaster,
  RepeatWrapping,
  Scene,
  Shape,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { cariKayu, type Bufet } from './bufet';
import { cariKain, type Sofa } from './sofa';

/** Yang sedang dirancang. Lebar dinding dan sofa pendamping selalu dari `sofa`. */
export type Rancangan = { jenis: 'sofa' | 'bufet'; sofa: Sofa; bufet: Bufet };

/** Kotak kosong di kanvas untuk benda, dalam piksel CSS */
export type Tata = { x: number; y: number; w: number; h: number };
type Aksi = {
  siap: () => void;
  tahap: (t: number) => void;
  arahkan: (bisa: boolean) => void;
  empuk: () => void;
};

const jepit = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const halus = (a: number, b: number, n: number) => {
  const t = jepit((n - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const campur = (a: number, b: number, t: number) => a + (b - a) * t;
/** Jatuh lalu memantul sedikit */
const pantul = (t: number) => {
  if (t >= 1) return 1;
  if (t < 0.7) return (t / 0.7) ** 2;
  const u = (t - 0.7) / 0.3;
  return 1 - 0.1 * 4 * u * (1 - u);
};

/* ---------- Tekstur ---------- */
const kanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
};
const acakan = (n: number) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const jadikan = (c: HTMLCanvasElement, warna = true) => {
  const t = new CanvasTexture(c);
  if (warna) t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
/** Serat kayu memanjang di sumbu u; terang supaya warnanya diatur dari bahan */
function teksturSerat() {
  const [c, x] = kanvas(512, 256);
  x.fillStyle = '#f3ece2';
  x.fillRect(0, 0, 512, 256);
  const r = acakan(11);
  for (let i = 0; i < 150; i++) {
    const y = r() * 256;
    const a = 3 + r() * 9;
    const f = r() * 6;
    x.strokeStyle = `rgb(96 52 20 / ${0.05 + r() * 0.2})`;
    x.lineWidth = 0.6 + r() * 2.6;
    for (const o of [-256, 0, 256]) {
      x.beginPath();
      for (let k = 0; k <= 32; k++)
        x.lineTo(k * 16, y + o + Math.sin((k / 32) * 6.283 + f) * a * 0.6);
      x.stroke();
    }
  }
  return jadikan(c);
}
/** Anyaman kain: benang lungsin dan pakan */
function teksturTenun() {
  const N = 256;
  const [c, x] = kanvas(N, N);
  const g = x.createImageData(N, N);
  const r = acakan(5);
  const n = 32;
  const beda = Array.from({ length: n * 2 }, () => 0.75 + r() * 0.25);
  for (let j = 0, i = 0; j < N; j++)
    for (let k = 0; k < N; k++, i += 4) {
      const a = (k / N) * n;
      const b = (j / N) * n;
      const atas = (Math.floor(a) + Math.floor(b)) % 2 === 0;
      const p = atas ? a % 1 : b % 1;
      const q = atas ? b % 1 : a % 1;
      const l =
        Math.sin(p * Math.PI) ** 0.6 *
        (0.6 + 0.4 * Math.sin(q * Math.PI)) *
        beda[atas ? Math.floor(a) : n + Math.floor(b)]!;
      g.data[i] = g.data[i + 1] = g.data[i + 2] = 255 * jepit(0.2 + 0.75 * l + (r() - 0.5) * 0.1);
      g.data[i + 3] = 255;
    }
  x.putImageData(g, 0, 0);
  return jadikan(c, false);
}
/** Benang terang dan gelap yang bercampur, supaya kain tidak tampak seperti plastik */
function teksturBenang() {
  const N = 512;
  const [c, x] = kanvas(N, N);
  x.fillStyle = '#e6e6e6';
  x.fillRect(0, 0, N, N);
  const r = acakan(31);
  for (let i = 0; i < 26000; i++) {
    const p = 5 + r() * 16;
    const tegak = r() < 0.5;
    x.fillStyle = r() < 0.5 ? `rgb(255 255 255 / ${r() * 0.5})` : `rgb(0 0 0 / ${r() * 0.26})`;
    x.fillRect(r() * N, r() * N, tegak ? 1.6 : p, tegak ? p : 1.6);
  }
  return jadikan(c);
}
/** Anyaman rotan segi delapan */
function teksturRotan() {
  const [c, x] = kanvas(128, 128);
  x.fillStyle = '#7a5227';
  x.fillRect(0, 0, 128, 128);
  x.lineWidth = 7;
  for (const [w, d] of [
    ['#c99b57', 0],
    ['#e6c384', 1],
  ] as const) {
    x.strokeStyle = w;
    for (let i = -1; i < 5; i++) {
      x.beginPath();
      if (d) {
        x.moveTo(i * 32 + 11, 0);
        x.lineTo(i * 32 + 11, 128);
        x.moveTo(0, i * 32 + 11);
        x.lineTo(128, i * 32 + 11);
      } else {
        x.moveTo(i * 32 - 5, 0);
        x.lineTo(i * 32 + 123, 128);
        x.moveTo(i * 32 + 123, 0);
        x.lineTo(i * 32 - 5, 128);
      }
      x.stroke();
    }
  }
  return jadikan(c);
}
/** Keramik motif marmer seperti lantai toko; 1 tekstur = 2 x 2 keping, 1,2 meter */
function teksturLantai() {
  const N = 1024;
  const [c, x] = kanvas(N, N);
  const r = acakan(77);
  for (let a = 0; a < 2; a++)
    for (let b = 0; b < 2; b++) {
      x.save();
      x.beginPath();
      x.rect(a * 512, b * 512, 512, 512);
      x.clip();
      x.fillStyle = `hsl(40 14% ${80 + r() * 3}%)`;
      x.fillRect(a * 512, b * 512, 512, 512);
      for (let i = 0; i < 9; i++) {
        let px = a * 512 + r() * 512;
        let py = b * 512 + r() * 512;
        const h = r() * 6.283;
        x.strokeStyle = `rgb(120 112 104 / ${0.12 + r() * 0.3})`;
        x.lineWidth = 1 + r() * 4;
        x.beginPath();
        x.moveTo(px, py);
        for (let k = 0; k < 9; k++) {
          px += Math.cos(h + (r() - 0.5) * 2) * 60;
          py += Math.sin(h + (r() - 0.5) * 2) * 60;
          x.lineTo(px, py);
        }
        x.stroke();
      }
      x.restore();
    }
  x.fillStyle = '#a8a196';
  for (const p of [0, 510]) {
    x.fillRect(p, 0, 4, N);
    x.fillRect(0, p, N, 4);
  }
  return jadikan(c);
}
/** Kain bantal bergaris, seperti bantal di foto sofa hijau */
function teksturGaris() {
  const [c, x] = kanvas(256, 256);
  x.fillStyle = '#efe6d0';
  x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#3c4a3f';
  for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 8, 0, 20, 256);
  return jadikan(c);
}
function teksturKarpet() {
  const [c, x] = kanvas(512, 340);
  x.fillStyle = '#d9c9a8';
  x.fillRect(0, 0, 512, 340);
  const r = acakan(9);
  x.strokeStyle = '#8a6a43';
  x.lineWidth = 5;
  x.strokeRect(22, 22, 468, 296);
  x.lineWidth = 2;
  x.strokeRect(33, 33, 446, 274);
  for (let i = 0; i < 9000; i++) {
    x.fillStyle = r() < 0.5 ? 'rgb(90 66 38 / .13)' : 'rgb(255 248 230 / .16)';
    x.fillRect(r() * 512, r() * 340, 2, 5);
  }
  return jadikan(c);
}

/* ---------- Bentuk ---------- */
/** Balok yang ujungnya membulat dan mukanya menggembung seperti bantal. uv dalam meter. */
function empukan(w: number, h: number, d: number, r: number, gembung = 0, ruas = 12) {
  const g = new BoxGeometry(w, h, d, ruas, Math.max(5, Math.round(ruas * 0.6)), ruas);
  const p = g.attributes.position!;
  const uv = g.attributes.uv!;
  const n0 = g.attributes.normal!;
  const kunci = (i: number) =>
    `${Math.round(p.getX(i) * 5e3)},${Math.round(p.getY(i) * 5e3)},${Math.round(p.getZ(i) * 5e3)}`;
  const v = new Vector3();
  const inti = new Vector3();
  r = Math.min(r, w / 2, h / 2, d / 2) * 0.999;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const [a, b, c] = [v.x, v.y, v.z];
    const [na, nb] = [Math.abs(n0.getX(i)), Math.abs(n0.getY(i))];
    uv.setXY(i, na > 0.5 ? c : a, nb > 0.5 ? c : b);
    inti.set(
      jepit(a, -w / 2 + r, w / 2 - r),
      jepit(b, -h / 2 + r, h / 2 - r),
      jepit(c, -d / 2 + r, d / 2 - r),
    );
    v.sub(inti);
    if (v.lengthSq() > 0) v.normalize().multiplyScalar(r);
    v.add(inti);
    const [e, f, k] = [(2 * a) / w, (2 * b) / h, (2 * c) / d];
    v.y += Math.sign(b) * f * f * gembung * (1 - e ** 4) * (1 - k ** 4);
    v.z += Math.sign(c) * k * k * gembung * 0.6 * (1 - e ** 4) * (1 - f ** 4);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  // Normal disatukan antarsisi supaya sambungannya mulus
  g.computeVertexNormals();
  const n = g.attributes.normal!;
  const jumlah = new Map<string, Vector3>();
  for (let i = 0; i < p.count; i++) {
    const k = kunci(i);
    const s = jumlah.get(k);
    v.fromBufferAttribute(n, i);
    if (s) s.add(v);
    else jumlah.set(k, v.clone());
  }
  jumlah.forEach((s) => s.normalize());
  for (let i = 0; i < p.count; i++) {
    const s = jumlah.get(kunci(i))!;
    n.setXYZ(i, s.x, s.y, s.z);
  }
  return g;
}
/** Bilah kayu: serat mengikuti sisi terpanjang */
function bilah(w: number, h: number, d: number, benih = 0) {
  const g = new BoxGeometry(w, h, d);
  const p = g.attributes.position!;
  const n = g.attributes.normal!;
  const uv = g.attributes.uv!;
  const m = Math.max(w, h, d);
  for (let i = 0; i < p.count; i++) {
    const s = [p.getX(i), p.getY(i), p.getZ(i)] as const;
    const u = m === w ? 0 : m === h ? 1 : 2;
    const [a, b] = [0, 1, 2].filter((k) => k !== u) as [0 | 1 | 2, 0 | 1 | 2];
    const muka = Math.abs([n.getX(i), n.getY(i), n.getZ(i)][a]!) > 0.5 ? b : a;
    uv.setXY(i, s[u] * 0.8 + benih * 0.37, s[muka] * 1.6 + benih * 0.23);
  }
  return g;
}

/** Lis jahitan mengikuti tepi bantal: `depan` = di muka sandaran, selain itu di atas dudukan */
function lis(w: number, h: number, d: number, r: number, depan = false) {
  const t = r * Math.SQRT1_2;
  const [a, b, muka] = depan ? [w, h, d] : [w, d, h];
  const [x, y] = [a / 2 - r, b / 2 - r];
  const jalur: Vector3[] = [];
  for (const [i, [sx, sy]] of (
    [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ] as const
  ).entries())
    for (let k = 0; k <= 4; k++) {
      const q = ((i + k / 4) * Math.PI) / 2;
      const [u, v] = [sx * x + Math.cos(q) * t, sy * y + Math.sin(q) * t];
      const n = muka / 2 - r + t;
      jalur.push(depan ? new Vector3(u, v, n) : new Vector3(u, n, v));
    }
  return new TubeGeometry(new CatmullRomCurve3(jalur, true, 'centripetal'), 90, 0.0065, 6, true);
}

/** Satu bagian yang masuk pada rentang tahap tertentu */
type Bagian = {
  o: Object3D;
  di: Vector3;
  dari: Vector3;
  a: number;
  b: number;
  jatuh?: boolean;
  putar?: number;
  dudukan?: boolean;
  /** Pintu (+1 / -1 = arah engsel) atau laci (0) yang bisa dibuka; `buka` 0..1 */
  engsel?: number;
  buka: number;
  mauBuka: number;
  tekan: number;
  laju: number;
  sampai: number;
};

type Ukuran = {
  W: number;
  L: number;
  D: number;
  H: number;
  /** Tinggi sisi depannya */
  depan: number;
  meja: { x: number; z: number };
};

/* ---------- Panggung ---------- */
export function buatPanggung(el: HTMLCanvasElement, aksi: Aksi) {
  const gl = new WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 0.98;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFShadowMap;
  gl.shadowMap.autoUpdate = false;
  const hp = Math.min(screen.width, screen.height) < 700;

  const scene = new Scene();
  const pm = new PMREMGenerator(gl);
  const ruang = new RoomEnvironment();
  const env = pm.fromScene(ruang, 0.04);
  ruang.dispose();
  pm.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.34;
  const cam = new PerspectiveCamera(26, 1, 0.1, 80);
  const matahari = new DirectionalLight('#fff0d6', 2.35);
  matahari.position.set(-3.2, 5.2, 4.6);
  matahari.target.position.set(0, 0.4, 0.8);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(hp ? 1024 : 2048, hp ? 1024 : 2048);
  Object.assign(matahari.shadow.camera, {
    left: -3.6,
    right: 3.6,
    top: 3.2,
    bottom: -3.2,
    near: 1,
    far: 14,
  });
  matahari.shadow.bias = -0.0004;
  matahari.shadow.normalBias = 0.02;
  matahari.shadow.radius = 4;
  scene.add(new HemisphereLight('#fff9ec', '#5d6b55', 0.5), matahari, matahari.target);

  const tex = {
    serat: teksturSerat(),
    tenun: teksturTenun(),
    benang: teksturBenang(),
    rotan: teksturRotan(),
    lantai: teksturLantai(),
    karpet: teksturKarpet(),
    garis: teksturGaris(),
  };
  tex.tenun.repeat.set(7, 7);
  tex.benang.repeat.set(2.6, 2.6);
  tex.rotan.repeat.set(9, 9);
  tex.garis.repeat.set(3.4, 3.4);

  const u = { uBatas: { value: -9 }, uBusa: { value: new Color('#dcb95c') } };
  const kainBahan = (warna = '#ffffff') => {
    const m = new MeshPhysicalMaterial({
      color: warna,
      roughness: 0.92,
      bumpMap: tex.tenun,
      bumpScale: 1.5,
      sheenRoughness: 0.45,
    });
    // Kain ditarik dari kiri ke kanan: di kanan batas masih terlihat busanya
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vDunia;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvDunia = (modelMatrix * vec4(transformed, 1.)).xyz;',
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nvarying vec3 vDunia; uniform float uBatas; uniform vec3 uBusa;',
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float gT = uBatas + .035 * sin(vDunia.y * 17. + vDunia.z * 6.) - vDunia.x;
          diffuseColor.rgb = mix(uBusa, diffuseColor.rgb * (1. - .45 * (1. - smoothstep(0., .035, gT))), step(0., gT));`,
        );
    };
    return m;
  };
  /** Kayu mentah yang berubah warna dari kiri ke kanan saat difinishing. uDuco = cat rapat tanpa serat. */
  const duco = { value: 0 };
  const kayuBahan = (cat: { value: number }) => {
    const b = new MeshStandardMaterial({ map: tex.serat, roughness: 0.48 });
    b.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uBatas: u.uBatas, uDuco: cat });
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vDunia;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvDunia = (modelMatrix * vec4(transformed, 1.)).xyz;',
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nvarying vec3 vDunia; uniform float uBatas; uniform float uDuco;',
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec3 serat = texture2D(map, vMapUv).rgb;
          float gT = uBatas + .05 * sin(vDunia.y * 9. + vDunia.z * 5.) - vDunia.x;
          diffuseColor.rgb = mix(serat * vec3(.72, .5, .29), mix(diffuseColor.rgb, diffuse, uDuco), smoothstep(-.06, .06, gT));`,
        );
    };
    return b;
  };
  const m = {
    badan: kayuBahan({ value: 0 }),
    muka: kayuBahan(duco),
    dalam: new MeshStandardMaterial({ map: tex.serat, color: '#7a4c2c', roughness: 0.8 }),
    layar: new MeshStandardMaterial({ color: '#0b0f11', roughness: 0.18, metalness: 0.2 }),
    daun: new MeshStandardMaterial({ color: '#4d7a3c', roughness: 0.7 }),
    kain: kainBahan(),
    bantal: kainBahan('#ffffff'),
    pinus: new MeshStandardMaterial({ map: tex.serat, color: '#dfbf8d', roughness: 0.8 }),
    jati: new MeshStandardMaterial({ map: tex.serat, color: '#93592f', roughness: 0.5 }),
    tua: new MeshStandardMaterial({ map: tex.serat, color: '#5b3420', roughness: 0.5 }),
    rotan: new MeshStandardMaterial({ map: tex.rotan, roughness: 0.75 }),
    karet: new MeshStandardMaterial({ color: '#1f2020', roughness: 0.7 }),
    lantai: new MeshStandardMaterial({ map: tex.lantai, roughness: 0.32 }),
    tembok: new MeshStandardMaterial({ color: '#8fa37b', roughness: 0.95 }),
    tepi: new MeshStandardMaterial({ color: '#e7dfcc', roughness: 0.8 }),
    karpet: new MeshStandardMaterial({ map: tex.karpet, roughness: 1 }),
    marmer: new MeshStandardMaterial({ color: '#e9e5dc', roughness: 0.25 }),
    kuningan: new MeshStandardMaterial({ color: '#b98f45', roughness: 0.32, metalness: 0.8 }),
    kaca: new MeshStandardMaterial({
      color: '#dcebe6',
      emissive: '#8fb0a6',
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.7,
    }),
    kap: new MeshStandardMaterial({
      color: '#f3e3bd',
      emissive: '#ffd894',
      emissiveIntensity: 0.55,
      roughness: 0.9,
    }),
    garis: new MeshBasicMaterial({ color: '#fffbe9' }),
    lebih: new MeshBasicMaterial({ color: '#e0492b' }),
  } satisfies Record<string, Material>;

  m.kain.map = tex.benang;
  m.bantal.map = tex.garis;

  /* ---------- Rakitan ---------- */
  let r0: Rancangan | null = null;
  const rakit = new Group();
  const kamar = new Group();
  // Sofa pendamping saat yang dirancang bufet
  const tamu = new Group();
  tamu.rotation.y = -Math.PI / 2;
  scene.add(rakit, kamar, tamu);
  let bagian: Bagian[] = [];
  let label: CanvasTexture[] = [];
  let tembok: Mesh | null = null;
  let lantai: Mesh | null = null;
  const kotakSofa = new Box3();
  const kotakKamar = new Box3();

  let adaTamu = false;

  const kosongkan = (g: Group) => {
    g.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      (o.geometry as BufferGeometry).dispose();
      if (o.userData.label) (o.material as Material).dispose();
    });
    g.clear();
  };
  const pasang = (
    ke: Group,
    o: Object3D,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    dari: [number, number, number],
    lain: Partial<Bagian> = {},
  ) => {
    o.traverse((k) => {
      k.castShadow = k.receiveShadow = true;
    });
    ke.add(o);
    const q: Bagian = {
      o,
      di: new Vector3(x, y, z),
      dari: new Vector3(x + dari[0], y + dari[1], z + dari[2]),
      a,
      b,
      tekan: 0,
      laju: 0,
      sampai: -1,
      buka: 0,
      mauBuka: 0,
      ...lain,
    };
    bagian.push(q);
    return q;
  };

  const bangunSofa = (s: Sofa, ke = rakit) => {
    const W = s.lebar / 100;
    const kayu = s.lengan === 'kayu';
    const la = kayu ? 0.075 : s.lengan === 'bulat' ? 0.21 : 0.15;
    const D = 0.92; // dalam sofa
    const ds = 0.24; // tebal sandaran
    const alas = 0.15; // tinggi kaki
    const hb = 0.17; // tinggi badan bawah
    const hd = 0.16; // tebal dudukan
    const ys = alas + hb; // muka badan bawah
    const tinggi = 0.84;
    const arah = s.sisi === 'kanan' ? 1 : -1;
    const isi = W - 2 * la; // lebar dudukan di antara lengan
    const L = s.model === 'selonjor' ? 1.62 : s.model === 'sudut' ? Math.max(1.75, W * 0.74) : D;
    const lw = s.model === 'selonjor' ? Math.min(0.92, isi * 0.4) : D - la;
    const bersayap = L > D;
    let urut = 0;
    const jeda = () => (urut++ % 9) * 0.035;

    /* Rangka: bilah pinus dan karet penyangga, seperti di bengkel */
    const pinus = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const k = jeda();
      pasang(
        ke,
        new Mesh(bilah(w, h, d, urut), m.pinus),
        x,
        y,
        z,
        -0.9 + k,
        -0.35 + k,
        [(urut % 3) * 0.3 - 0.3, 0.35 + (urut % 4) * 0.12, 0.3],
        { putar: (urut % 2 ? 1 : -1) * 0.7 },
      );
    };
    const karet = (w: number, d: number, x: number, y: number, z: number, tegak = false) =>
      pasang(
        ke,
        new Mesh(new BoxGeometry(w, tegak ? d : 0.005, tegak ? 0.005 : d), m.karet),
        x,
        y,
        z,
        -0.4,
        -0.05,
        [0, 0.25, 0],
      );
    const papan = 0.05;
    const kerangka = (x0: number, x1: number, z0: number, z1: number) => {
      const w = x1 - x0;
      const d = z1 - z0;
      const [cx, cz] = [(x0 + x1) / 2, (z0 + z1) / 2];
      for (const y of [alas + 0.05, ys - 0.045]) {
        pinus(w, 0.06, 0.03, cx, y, z1 - 0.02);
        pinus(w, 0.06, 0.03, cx, y, z0 + 0.02);
      }
      for (const x of [x0 + 0.02, x1 - 0.02])
        for (const z of [z0 + 0.06, z1 - 0.06]) pinus(papan, hb - 0.03, papan, x, alas + hb / 2, z);
      const n = Math.max(2, Math.round(w / 0.2));
      for (let i = 0; i <= n; i++)
        pinus(0.045, 0.03, d - 0.06, x0 + 0.03 + ((w - 0.06) * i) / n, ys - 0.03, cz);
      const k = Math.max(3, Math.round(d / 0.16));
      for (let i = 0; i < k; i++) karet(w - 0.03, 0.05, cx, ys - 0.01, z0 + ((i + 0.5) * d) / k);
    };
    const punggung = (x0: number, x1: number) => {
      const w = x1 - x0;
      const cx = (x0 + x1) / 2;
      pinus(w, 0.06, 0.035, cx, tinggi - 0.08, 0.1);
      pinus(w, 0.05, 0.03, cx, ys + 0.16, 0.1);
      const n = Math.max(1, Math.round(w / 0.55));
      for (let i = 0; i <= n; i++)
        pinus(
          0.05,
          tinggi - ys - 0.04,
          0.035,
          x0 + 0.03 + ((w - 0.06) * i) / n,
          (tinggi + ys) / 2 - 0.05,
          0.1,
        );
      const k = Math.max(2, Math.round(w / 0.16));
      for (let i = 0; i < k; i++)
        karet(
          0.045,
          tinggi - ys - 0.2,
          x0 + ((i + 0.5) * w) / k,
          (tinggi + ys) / 2 + 0.01,
          0.125,
          true,
        );
    };
    const xSayap0 = arah > 0 ? W / 2 - la - lw : -W / 2 + (s.model === 'sudut' ? 0 : la);
    const xSayap1 = arah > 0 ? W / 2 - (s.model === 'sudut' ? 0 : la) : -W / 2 + la + lw;
    kerangka(-W / 2 + la, W / 2 - la, 0.05, D - 0.04);
    if (bersayap) kerangka(xSayap0 + 0.03, xSayap1 - 0.03, D - 0.02, L - 0.04);
    punggung(-W / 2 + la, W / 2 - la);

    /* Busa sekaligus kain: warnanya berganti saat kain ditarik */
    const lunak = (
      w: number,
      h: number,
      d: number,
      r: number,
      x: number,
      y: number,
      z: number,
      gembung = 0.012,
      lain: Partial<Bagian> = {},
      kakiGeser = 0,
    ) => {
      const a = 0.04 + (urut++ % 12) * 0.055;
      const isi = new Mesh(empukan(w, h, d, r, gembung, hp ? 10 : 14), m.kain);
      if (lain.dudukan) isi.add(new Mesh(lis(w, h, d, r), m.kain));
      else if (gembung === 0.03 && d === 0.19) isi.add(new Mesh(lis(w, h, d, r, true), m.kain));
      return pasang(ke, isi, x, y, z, a, a + 0.34, [kakiGeser, 1.15, 0], {
        jatuh: true,
        ...lain,
      });
    };
    // Badan bawah
    lunak(W - 2 * la + 0.02, hb, D - 0.03, 0.03, 0, alas + hb / 2, D / 2, 0);
    if (bersayap)
      lunak(
        xSayap1 - xSayap0,
        hb,
        L - D + 0.06,
        0.03,
        (xSayap0 + xSayap1) / 2,
        alas + hb / 2,
        (L + D) / 2 - 0.03,
        0,
      );
    // Sandaran belakang
    lunak(isi + 0.02, tinggi - ys, 0.16, 0.06, 0, (tinggi + ys) / 2, 0.09, 0.004);

    // Dudukan
    const zd0 = ds - 0.02;
    const xd0 = bersayap && arah < 0 ? xSayap1 : -W / 2 + la;
    const xd1 = bersayap && arah > 0 ? xSayap0 : W / 2 - la;
    const banyak = Math.max(1, Math.round((xd1 - xd0) / 0.68));
    const lb = (xd1 - xd0) / banyak;
    const yd = ys + hd / 2 - 0.01;
    for (let i = 0; i < banyak; i++) {
      const x = xd0 + (i + 0.5) * lb;
      lunak(lb - 0.006, hd, D - zd0 + 0.02, 0.05, x, yd, (D + zd0) / 2 + 0.01, 0.022, {
        dudukan: true,
      });
      const b = lunak(lb - 0.012, 0.44, 0.19, 0.08, x, ys + hd + 0.2, ds + 0.05, 0.03);
      b.o.rotation.x = -0.17;
    }
    if (bersayap) {
      const cx = (xSayap0 + xSayap1) / 2;
      const wl = xSayap1 - xSayap0;
      if (s.model === 'selonjor') {
        lunak(wl - 0.006, hd, L - zd0 + 0.02, 0.05, cx, yd, (L + zd0) / 2 + 0.01, 0.024, {
          dudukan: true,
        });
        const b = lunak(wl - 0.012, 0.44, 0.19, 0.08, cx, ys + hd + 0.2, ds + 0.05, 0.03);
        b.o.rotation.x = -0.17;
      } else {
        // Sofa sudut: sandaran berbelok mengikuti sayap
        const tx = arah > 0 ? W / 2 : -W / 2;
        const dalam = tx - arah * ds;
        lunak(0.16, tinggi - ys, L - 0.02, 0.06, tx - arah * 0.09, (tinggi + ys) / 2, L / 2, 0.004);
        const x0 = xSayap0 + (arah > 0 ? 0 : ds - 0.02);
        const x1 = xSayap1 - (arah > 0 ? ds - 0.02 : 0);
        const n = Math.max(1, Math.round((L - la - D) / 0.68));
        const pz = (L - la - D) / n;
        lunak(x1 - x0, hd, D - zd0, 0.05, (x0 + x1) / 2, yd, (D + zd0) / 2, 0.022, {
          dudukan: true,
        });
        const ujung = lunak(
          x1 - x0 - 0.02,
          0.44,
          0.19,
          0.08,
          (x0 + x1) / 2,
          ys + hd + 0.2,
          ds + 0.05,
          0.03,
        );
        ujung.o.rotation.x = -0.17;
        for (let i = 0; i < n; i++) {
          const z = D + (i + 0.5) * pz;
          lunak(x1 - x0, hd, pz - 0.006, 0.05, (x0 + x1) / 2, yd, z, 0.022, { dudukan: true });
          const b = lunak(
            0.19,
            0.44,
            pz - 0.012,
            0.08,
            dalam - arah * 0.05,
            ys + hd + 0.2,
            z,
            0.03,
          );
          b.o.rotation.z = -arah * -0.17;
        }
      }
    }

    /* Lengan */
    const pasangLengan = (x: number, z0: number, z1: number, mendatar = false) => {
      const d = z1 - z0;
      const cz = (z0 + z1) / 2;
      const p = mendatar ? D : 0;
      if (!kayu) {
        const h = s.lengan === 'bulat' ? 0.64 : 0.62;
        const w = la + 0.01;
        const g = mendatar
          ? empukan(p, h - alas, w, s.lengan === 'bulat' ? 0.1 : 0.035, 0.008)
          : empukan(w, h - alas, d, s.lengan === 'bulat' ? 0.1 : 0.035, 0.008);
        const a = 0.42 + (urut++ % 3) * 0.06;
        pasang(ke, new Mesh(g, m.kain), x, alas + (h - alas) / 2, cz, a, a + 0.34, [
          Math.sign(x) * 0.9,
          0.1,
          0,
        ]);
        // Rangka di dalam lengan
        if (!mendatar)
          for (const z of [z0 + 0.08, z1 - 0.08]) {
            pinus(0.05, h - alas - 0.06, 0.05, x, (h + alas) / 2 - 0.02, z);
          }
        if (!mendatar) pinus(0.05, 0.05, d - 0.1, x, h - 0.09, cz);
        return;
      }
      // Lengan jati berisi panel rotan
      const g = new Group();
      const [pj, tb] = mendatar ? [p, la] : [d, la];
      const tgi = 0.64;
      const atas = new Mesh(bilah(pj, 0.045, tb + 0.05, 3), m.jati);
      atas.position.y = tgi - 0.022;
      const bawah = new Mesh(bilah(pj - 0.02, 0.05, tb - 0.02, 5), m.jati);
      bawah.position.y = 0.17;
      g.add(atas, bawah);
      for (const k of [-1, 1]) {
        const t = new Mesh(bilah(0.06, tgi - 0.04, tb - 0.01, 7 + k), m.jati);
        t.position.set(k * (pj / 2 - 0.035), (tgi - 0.04) / 2, 0);
        g.add(t);
      }
      const isian = new BoxGeometry(pj - 0.11, tgi - 0.22, 0.016);
      const uv = isian.attributes.uv!;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(i, uv.getX(i) * (pj - 0.11), uv.getY(i) * (tgi - 0.22));
      const panel = new Mesh(isian, m.rotan);
      panel.position.y = 0.4;
      g.add(panel);
      const luar = new Group();
      if (!mendatar) g.rotation.y = Math.PI / 2;
      luar.add(g);
      pasang(ke, luar, x, 0, cz, -0.55, -0.05, [Math.sign(x) * 0.8, 0.2, 0]);
    };
    const xl = W / 2 - la / 2;
    if (s.model === 'sudut') {
      pasangLengan(-arah * xl, 0.02, D);
      pasangLengan(arah * (W / 2 - D / 2), L - la, L, true);
    } else {
      pasangLengan(-xl, 0.02, D);
      pasangLengan(xl, 0.02, D);
    }

    /* Kaki */
    const kaki = (x: number, z: number) => {
      const g = new CylinderGeometry(0.026, 0.016, alas + 0.03, 14);
      pasang(ke, new Mesh(g, m.jati), x, (alas + 0.02) / 2, z, -0.7, -0.2, [0, -0.35, 0]);
    };
    const kx = W / 2 - 0.09;
    for (const x of [-kx, kx]) kaki(x, 0.1);
    if (!(bersayap && arah < 0)) kaki(-kx, D - 0.1);
    if (!(bersayap && arah > 0)) kaki(kx, D - 0.1);
    if (bersayap) {
      kaki(xSayap0 + 0.09, L - 0.1);
      kaki(xSayap1 - 0.09, L - 0.1);
    }

    /* Bantal hias */
    const bantal = (x: number, z: number, y = 0, putar = 0) => {
      const b = pasang(
        ke,
        new Mesh(empukan(0.42, 0.42, 0.13, 0.062, 0.028), y ? m.bantal : m.kain),
        x,
        ys + hd + 0.2,
        z,
        2.45 + Math.abs(x) * 0.08,
        2.8 + Math.abs(x) * 0.08,
        [0, 1.3, 0.2],
        { jatuh: true },
      );
      b.o.rotation.set(-0.3, putar, 0.06 * Math.sign(putar || 1));
    };
    const bz = ds + 0.2;
    if (s.model === 'tunggal') bantal(0, bz, 1, 0.1);
    else {
      bantal(-W / 2 + la + 0.24, bz, 1, 0.35);
      if (W > 1.7)
        bantal(W / 2 - la - (s.model === 'sudut' && arah > 0 ? 0.5 : 0.24), bz, 1, -0.35);
    }
    const meja = { x: bersayap ? -arah * Math.min(0.3, W * 0.12) : 0, z: D + 0.62 };
    return { W, L, D, H: tinggi + 0.05, depan: 0.66, meja };
  };

  /** Bufet: badan bersudut lengkung, sekat, laci di tengah, pintu di kiri dan kanan */
  const bangunBufet = (s: Bufet) => {
    const W = s.lebar / 100;
    const D = 0.48;
    const kaki = 0.17;
    const H = 0.8;
    const t = 0.032; // tebal papan
    const hb = H - kaki;
    const kotakBulat = (w: number, h: number, r: number, f: Shape | Path) => {
      const [x, y] = [w / 2, h / 2];
      f.moveTo(-x + r, -y);
      f.lineTo(x - r, -y);
      f.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
      f.lineTo(x, y - r);
      f.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
      f.lineTo(-x + r, y);
      f.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
      f.lineTo(-x, -y + r);
      f.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
      return f;
    };
    const tekan = (f: Shape, tebal: number, bevel = 0) => {
      const g = new ExtrudeGeometry(f, {
        depth: tebal - bevel * 2,
        bevelEnabled: bevel > 0,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelOffset: -bevel,
        bevelSegments: 2,
        curveSegments: 14,
      });
      const uv = g.attributes.uv!;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.8, uv.getY(i) * 1.6);
      return g.translate(0, 0, bevel);
    };
    const kerangka = kotakBulat(W, hb, 0.075, new Shape()) as Shape;
    kerangka.holes.push(kotakBulat(W - t * 2, hb - t * 2, 0.045, new Path()) as Path);
    pasang(
      rakit,
      new Mesh(tekan(kerangka, D, 0.004), m.badan),
      0,
      kaki + hb / 2,
      0,
      -0.9,
      -0.45,
      [0, 0.7, 0],
    );
    const punggung = tekan(kotakBulat(W - t, hb - t, 0.05, new Shape()) as Shape, 0.01);
    pasang(rakit, new Mesh(punggung, m.dalam), 0, kaki + hb / 2, 0.012, -0.7, -0.3, [0, 0, -0.6]);

    const kolomLaci = s.laci / 3;
    const kolom = s.pintu + kolomLaci;
    const dalamW = W - t * 2;
    const lk = dalamW / kolom;
    const tk = hb - t * 2;
    const yb = kaki + t; // muka papan bawah
    const xk = (i: number) => -dalamW / 2 + (i + 0.5) * lk;
    const separuh = s.pintu / 2;
    for (let i = 1; i < kolom; i++)
      if (!(separuh === 2 && (i === 1 || i === kolom - 1)))
        pasang(
          rakit,
          new Mesh(bilah(0.022, tk, D - 0.05, i), m.badan),
          -dalamW / 2 + i * lk,
          yb + tk / 2,
          D / 2 - 0.02,
          -0.45 + i * 0.03,
          -0.12 + i * 0.03,
          [0, 0.8, 0],
        );
    // Rak di belakang pintu
    for (const k of [-1, 1]) {
      const w = lk * separuh - 0.012;
      pasang(
        rakit,
        new Mesh(bilah(w, 0.018, D - 0.1, 4 + k), m.badan),
        k * (dalamW / 2 - (lk * separuh) / 2),
        yb + tk * 0.5,
        D / 2 - 0.02,
        -0.3,
        -0.04,
        [k * 0.8, 0, 0],
      );
    }
    // Kaki miring
    for (const x of [-1, 1])
      for (const z of [0.07, D - 0.07]) {
        const g = new Group();
        const c = new Mesh(new CylinderGeometry(0.025, 0.015, kaki + 0.01, 16), m.badan);
        c.rotation.z = x * 0.16;
        g.add(c);
        pasang(rakit, g, x * (W / 2 - 0.14), kaki / 2, z, -0.6, -0.15, [0, -0.35, 0]);
      }

    /* Pintu dan laci; muka diam sejajar bibir badan */
    const celah = 0.004;
    const tm = 0.02;
    const zm = D - tm - 0.004;
    const gagang = (h: number) => {
      const g = new Mesh(new BoxGeometry(0.012, h, 0.012), m.karet);
      g.position.z = tm + 0.014;
      return g;
    };
    let urut = 0;
    const waktu = () => {
      const a = 0.06 + urut++ * 0.075;
      return [a, a + 0.34] as const;
    };
    for (let i = 0; i < kolom; i++) {
      const pintu = i < separuh || i >= separuh + kolomLaci;
      if (!pintu) {
        const h = tk / 3;
        for (let j = 0; j < 3; j++) {
          const g = new Group();
          const [w, hl] = [lk - celah * 2, h - celah * 2];
          const depan = new Mesh(bilah(w, hl, tm, i * 3 + j), m.muka);
          depan.position.z = tm / 2;
          const knob = gagang(0.012);
          knob.scale.x = 8;
          g.add(depan, knob);
          const isi = D - 0.09;
          for (const k of [-1, 1]) {
            const sisi = new Mesh(bilah(0.012, hl * 0.72, isi, j), m.dalam);
            sisi.position.set(k * (w / 2 - 0.02), -hl * 0.08, -isi / 2);
            g.add(sisi);
          }
          const alas = new Mesh(bilah(w - 0.04, 0.008, isi, j), m.dalam);
          alas.position.set(0, -hl * 0.42, -isi / 2);
          const blk = new Mesh(bilah(w - 0.04, hl * 0.72, 0.012, j), m.dalam);
          blk.position.set(0, -hl * 0.08, -isi);
          g.add(alas, blk);
          pasang(rakit, g, xk(i), yb + (2.5 - j) * h, zm, ...waktu(), [0, 0, 0.9], { engsel: 0 });
        }
        continue;
      }
      // Engsel di sisi luar tiap pasang pintu
      const e = separuh === 1 ? (i === 0 ? -1 : 1) : i % 2 === (i < 2 ? 0 : kolom % 2) ? -1 : 1;
      const [w, h] = [lk - celah * 2, tk - celah * 2];
      const cx = (-e * w) / 2;
      const g = new Group();
      const taruh = (geo: BufferGeometry, bahan: Material, x: number, y: number, z: number) => {
        const q = new Mesh(geo, bahan);
        q.position.set(cx + x, y, z);
        g.add(q);
      };
      const rotan = (geo: BufferGeometry, pw: number, ph: number) => {
        const uv = geo.attributes.uv!;
        if (pw) for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * pw, uv.getY(k) * ph);
        return geo;
      };
      if (s.muka === 'kayu') taruh(bilah(w, h, tm, i + 2), m.muka, 0, 0, tm / 2);
      else if (s.muka === 'rotan') {
        const l = 0.045;
        for (const k of [-1, 1]) {
          taruh(bilah(l, h, tm, i + k + 3), m.muka, k * (w / 2 - l / 2), 0, tm / 2);
          taruh(bilah(w - l * 2, l, tm, i + k + 6), m.muka, 0, k * (h / 2 - l / 2), tm / 2);
        }
        const [pw, ph] = [w - l * 2, h - l * 2];
        taruh(rotan(new BoxGeometry(pw, ph, 0.008), pw, ph), m.rotan, 0, 0, tm / 2 - 0.002);
      } else {
        const r = Math.min(w, h) * 0.34;
        const f = new Shape();
        f.moveTo(-w / 2, -h / 2);
        f.lineTo(w / 2, -h / 2);
        f.lineTo(w / 2, h / 2);
        f.lineTo(-w / 2, h / 2);
        f.closePath();
        f.holes.push(new Path().absarc(0, 0, r, 0, Math.PI * 2, true) as Path);
        taruh(tekan(f, tm), m.muka, 0, 0, 0);
        const c = new CylinderGeometry(r + 0.004, r + 0.004, 0.008, 40).rotateX(Math.PI / 2);
        const [cp, cu] = [c.attributes.position!, c.attributes.uv!];
        for (let k = 0; k < cp.count; k++) cu.setXY(k, cp.getX(k), cp.getY(k));
        taruh(c, m.rotan, 0, 0, tm / 2 - 0.002);
      }
      const p = gagang(0.11);
      p.position.x = cx - e * (w / 2 - 0.022);
      g.add(p);
      pasang(rakit, g, xk(i) + (e * w) / 2, yb + tk / 2, zm, ...waktu(), [e * 0.3, 0, 1], {
        engsel: e,
      });
    }

    /* Televisi dan tanaman, muncul bersama ruangannya */
    const tv = new Group();
    const tw = Math.min(1.2, W * 0.62);
    const bodi = new Mesh(new BoxGeometry(tw, tw * 0.57, 0.035), m.karet);
    bodi.position.y = tw * 0.285 + 0.06;
    const kacaTv = new Mesh(new BoxGeometry(tw - 0.025, tw * 0.57 - 0.025, 0.002), m.layar);
    kacaTv.position.set(0, tw * 0.285 + 0.06, 0.0185);
    const dudukTv = new Mesh(new BoxGeometry(tw * 0.4, 0.012, 0.18), m.karet);
    dudukTv.position.y = 0.006;
    const leher = new Mesh(new BoxGeometry(0.08, 0.07, 0.03), m.karet);
    leher.position.y = 0.035;
    tv.add(bodi, kacaTv, dudukTv, leher);
    const xTv = W > 1.5 ? -W * 0.09 : 0;
    pasang(rakit, tv, xTv, H, D * 0.42, 2.5, 2.8, [0, 0.9, 0], { jatuh: true });
    if (W > 1.5) {
      const pot = new Group();
      const vas = new Mesh(new CylinderGeometry(0.06, 0.045, 0.12, 24), m.marmer);
      vas.position.y = 0.06;
      pot.add(vas);
      const helai = new PlaneGeometry(0.05, 0.3, 1, 5);
      const hp0 = helai.attributes.position!;
      for (let k = 0; k < hp0.count; k++) {
        const y = hp0.getY(k) + 0.15;
        const lebar = Math.sin(Math.min(1, y / 0.3 + 0.12) * Math.PI) * 1.1;
        hp0.setXYZ(k, hp0.getX(k) * Math.max(0.05, lebar), y, y * y * 1.5);
      }
      helai.computeVertexNormals();
      for (let k = 0; k < 11; k++) {
        const d = new Mesh(helai, m.daun);
        d.position.y = 0.1;
        d.rotation.set(0.1 + (k % 3) * 0.2, k * 2.4, 0, 'YXZ');
        d.scale.setScalar(0.75 + (k % 4) * 0.12);
        pot.add(d);
      }
      pasang(rakit, pot, W / 2 - 0.17, H, D * 0.45, 2.6, 2.9, [0, 0.9, 0], { jatuh: true });
    }
    return { W, L: D, D, H, depan: H, meja: { x: 0, z: D + 1 } };
  };

  const tulis = (teks: string, warna = '#fffbe9') => {
    const [c, x] = kanvas(512, 128);
    x.font = `700 78px ${getComputedStyle(document.body).fontFamily}`;
    x.fillStyle = warna;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(teks, 256, 66, 500);
    const t = jadikan(c);
    label.push(t);
    const o = new Mesh(
      new PlaneGeometry(1.2, 0.3),
      new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
    );
    o.userData.label = true;
    return o;
  };

  const bangunKamar = (
    s: { lebar: number; dinding: number; sisi: Sofa['sisi']; bufet: boolean; mungil: boolean },
    u2: Ukuran,
    minZ: number,
  ) => {
    const R = s.dinding / 100;
    const T = 2.2;
    const Z = Math.max(2.75, u2.L + 0.95, minZ);
    const lebih = u2.W > R + 0.001;
    const g = new BoxGeometry(R, 0.09, Z);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) g.attributes.uv!.setXY(i, p.getX(i) / 1.2, p.getZ(i) / 1.2);
    lantai = new Mesh(g, m.lantai);
    lantai.position.set(0, -0.045, Z / 2 - 0.02);
    lantai.receiveShadow = true;
    tembok = new Mesh(new BoxGeometry(R, T, 0.09).translate(0, T / 2, 0), m.tembok);
    tembok.position.set(0, -0.09, -0.066);
    tembok.receiveShadow = true;
    kamar.add(lantai, tembok);
    const lis = new Mesh(new BoxGeometry(R, 0.09, 0.015), m.tepi);
    pasang(kamar, lis, 0, 0.045, -0.013, 2.3, 2.6, [0, -0.2, 0]);

    /* Garis ukuran di dinding */
    const y = s.bufet ? 1.7 : 1.08;
    const kiri = -Math.min(u2.W, R) / 2;
    const ukur = (x0: number, x1: number, teks: string, bahan: Material, yy: number) => {
      const q = new Group();
      const w = x1 - x0;
      const batang = new Mesh(new BoxGeometry(w, 0.022, 0.004), bahan);
      q.add(batang);
      for (const k of [-1, 1]) {
        const t = new Mesh(new BoxGeometry(0.022, 0.13, 0.004), bahan);
        t.position.x = (k * w) / 2;
        q.add(t);
      }
      const t = tulis(teks);
      t.position.set(0, 0.17, 0.004);
      q.add(t);
      const b = pasang(kamar, q, (x0 + x1) / 2, yy, -0.012, 2.62, 2.95, [0, 0.35, 0]);
      q.traverse((o) => (o.castShadow = false));
      return b;
    };
    ukur(-u2.W / 2, u2.W / 2, `${s.lebar} cm`, lebih ? m.lebih : m.garis, y);
    const sisa = (R - u2.W) / 2;
    if (sisa > 0.24) {
      for (const k of [-1, 1]) {
        // Sisi yang ada lampunya tidak diberi angka supaya tidak tertutup
        if (sisa > 0.34 && k === (s.sisi === 'kanan' ? -1 : 1)) continue;
        const c = k * (u2.W / 2 + sisa / 2);
        ukur(c - sisa / 2 + 0.02, c + sisa / 2 - 0.02, `${Math.round(sisa * 100)}`, m.garis, y);
      }
    }

    /* Cermin abstrak, salah satu produk KMB */
    if (R > 1.9 && !s.bufet) {
      const bentuk = (k: number) => {
        const f = new Shape();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const r = k * (0.3 + 0.035 * Math.sin(3 * a + 0.6) + 0.02 * Math.cos(2 * a));
          const [px, py] = [Math.cos(a) * r * 0.82, Math.sin(a) * r * 1.1];
          if (i) f.lineTo(px, py);
          else f.moveTo(px, py);
        }
        return f;
      };
      const c = new Group();
      c.add(
        new Mesh(new ExtrudeGeometry(bentuk(1), { depth: 0.025, bevelEnabled: false }), m.jati),
        new Mesh(new ExtrudeGeometry(bentuk(0.91), { depth: 0.03, bevelEnabled: false }), m.kaca),
      );
      pasang(kamar, c, kiri * 0.45, 1.78, -0.015, 2.5, 2.85, [0, 0.5, 0.4]);
    }

    /* Karpet dan meja bulat bersalur */
    const kecil = s.mungil ? 0.72 : 1;
    const karpet = new Mesh(
      new BoxGeometry(Math.min(R - 0.1, 1.95 * kecil), 0.012, 1.25 * kecil),
      m.karpet,
    );
    pasang(kamar, karpet, u2.meja.x, 0.008, Math.min(u2.meja.z, Z - 0.7), 2.3, 2.6, [0, 0.4, 0.5]);
    const meja = new Group();
    const jr = 0.27 * (s.mungil ? 0.8 : 1);
    const badan = new Mesh(new CylinderGeometry(jr - 0.02, jr - 0.02, 0.33, 40), m.tua);
    badan.position.y = 0.18;
    const atas = new Mesh(new CylinderGeometry(jr + 0.02, jr + 0.02, 0.028, 48), m.jati);
    atas.position.y = 0.36;
    const batu = new Mesh(new CylinderGeometry(jr - 0.01, jr - 0.01, 0.006, 48), m.marmer);
    batu.position.y = 0.376;
    meja.add(badan, atas, batu);
    const salur = new CylinderGeometry(0.013, 0.013, 0.33, 8);
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const t = new Mesh(salur, m.jati);
      t.position.set(Math.cos(a) * (jr - 0.02), 0.18, Math.sin(a) * (jr - 0.02));
      meja.add(t);
    }
    pasang(kamar, meja, u2.meja.x, 0.012, Math.min(u2.meja.z, Z - 0.6), 2.4, 2.78, [0, 1.5, 0], {
      jatuh: true,
    });

    /* Lampu berdiri hanya kalau dindingnya masih lega */
    if (sisa > 0.34) {
      const l = new Group();
      const k = new Mesh(new CylinderGeometry(0.13, 0.13, 0.02, 32), m.kuningan);
      k.position.y = 0.01;
      const t = new Mesh(new CylinderGeometry(0.01, 0.01, 1.4, 12), m.kuningan);
      t.position.y = 0.7;
      const kap = new Mesh(new CylinderGeometry(0.11, 0.17, 0.24, 36, 1, true), m.kap);
      kap.position.y = 1.44;
      l.add(k, t, kap);
      const sx = s.sisi === 'kanan' ? -1 : 1;
      pasang(kamar, l, sx * (u2.W / 2 + Math.min(sisa / 2, 0.3)), 0, 0.3, 2.5, 2.85, [0, 1.6, 0], {
        jatuh: true,
      });
    }
    const lb = Math.max(R, u2.W) / 2;
    kotakKamar.set(new Vector3(-lb, -0.09, -0.11), new Vector3(lb, T - 0.09, Z - 0.02));
  };

  let ukuranSofa: Ukuran | null = null;
  const bangun = () => {
    if (!r0) return;
    for (const g of [rakit, kamar, tamu]) kosongkan(g);
    label.forEach((t) => t.dispose());
    label = [];
    const buka = r0.jenis === 'bufet' ? bagian.filter((b) => b.engsel !== undefined) : [];
    bagian = [];
    const { sofa, bufet } = r0;
    const dinding = sofa.dinding;
    adaTamu = false;
    let minZ = 0;
    if (r0.jenis === 'sofa') ukuranSofa = bangunSofa(sofa);
    else {
      ukuranSofa = bangunBufet(bufet);
      // Pintu yang tadi terbuka tetap terbuka saat ukurannya digeser
      const baru = bagian.filter((b) => b.engsel !== undefined);
      if (baru.length === buka.length)
        baru.forEach((b, i) => {
          b.buka = buka[i]!.buka;
          b.mauBuka = buka[i]!.mauBuka;
        });
      if (bufet.bareng) {
        const n = bagian.length;
        const q = bangunSofa(sofa, tamu);
        if (q.L + 0.1 <= dinding / 100) {
          adaTamu = true;
          // Sofa pendamping sudah jadi; tidak ikut dirakit
          for (const b of bagian.slice(n)) {
            b.dari.copy(b.di);
            b.a = -9;
            b.b = -8;
          }
          const z0 = bufet.laci || bufet.pintu ? 0.98 : 0.8;
          tamu.position.set(dinding / 200 - 0.04, 0, z0 + q.W / 2);
          minZ = z0 + q.W + 0.08;
          ukuranSofa.meja = {
            x: Math.max(-dinding / 200 + 0.36, dinding / 200 - q.D - 0.62),
            z: z0 + q.W / 2,
          };
        } else {
          kosongkan(tamu);
          bagian.length = n;
        }
      }
    }
    const { W, L, H } = ukuranSofa;
    kotakSofa.set(new Vector3(-W / 2, 0, 0), new Vector3(W / 2, H, L));
    bangunKamar(
      {
        lebar: r0.jenis === 'sofa' ? sofa.lebar : bufet.lebar,
        dinding,
        sisi: r0.jenis === 'sofa' ? sofa.sisi : 'kanan',
        bufet: r0.jenis === 'bufet',
        mungil: r0.jenis === 'sofa' && sofa.model === 'tunggal',
      },
      ukuranSofa,
      minZ,
    );
  };
  const kiriSudut = () => r0?.jenis === 'sofa' && r0.sofa.sisi === 'kiri';

  /* ---------- Keadaan ---------- */
  const pelan = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nilai = { t: -0.95, yaw: 0, pitch: 0 };
  const tuju = { t: -0.95, yaw: 0, pitch: 0 };
  const warnaTuju = new Color();
  let kilapTuju = 0.3;
  const badanTuju = new Color();
  const mukaTuju = new Color();
  let ducoTuju = 0;
  let laju = 1;
  let Lw = 1;
  let Lh = 1;
  let tata: Tata = { x: 0, y: 0, w: 1, h: 1 };
  let tampak = true;
  let bayangan = true;
  let kotor = false;
  let raf = 0;
  let lalu = 0;
  let buang = false;

  const terapkan = () => {
    const t = nilai.t;
    if (!ukuranSofa) return;
    for (const b of bagian) {
      const s = jepit((t - b.a) / (b.b - b.a));
      b.o.visible = s > 0.001;
      if (!b.o.visible) continue;
      const k = b.jatuh ? pantul(s) : halus(0, 1, s);
      b.o.position.lerpVectors(b.dari, b.di, k);
      if (b.putar !== undefined) b.o.rotation.set(0, (1 - k) * b.putar, (1 - k) * b.putar * 0.6);
      if (b.tekan) {
        const q = b.tekan;
        b.o.scale.set(1 + q * 0.05, 1 - q * 0.42, 1 + q * 0.03);
        b.o.position.y -= q * 0.036;
      } else b.o.scale.setScalar(1);
      if (b.engsel === 0) b.o.position.z += b.buka * 0.3;
      else if (b.engsel) b.o.rotation.y = b.engsel * b.buka * 1.8;
    }
    const { W } = ukuranSofa;
    const sT = jepit((t - 2.45) / 0.4);
    tamu.visible = adaTamu && sT > 0.001;
    tamu.position.y = (1 - pantul(sT)) * 1.5;
    u.uBatas.value = campur(-W / 2 - 0.3, W / 2 + 0.3, halus(1.05, 1.95, t));
    if (t >= 2) u.uBatas.value = 9;
    const naik = halus(2.02, 2.5, t);
    if (tembok && lantai) {
      tembok.visible = lantai.visible = naik > 0.001;
      tembok.scale.y = Math.max(0.001, naik);
      lantai.scale.set(1, 1, Math.max(0.001, naik));
      lantai.position.z = ((kotakKamar.max.z + 0.02) / 2) * naik - 0.02;
    }
  };

  /* ---------- Kamera: jarak dihitung supaya kotak benda pas di ruang kosong ---------- */
  const kotak = new Box3();
  // Sudut depan lebih rendah daripada sudut belakang, jadi bendanya bisa tampil lebih besar
  const titik = Array.from({ length: 8 }, () => new Vector3());
  const pusat = new Vector3();
  const maju = new Vector3();
  const kanan = new Vector3();
  const atasan = new Vector3();
  const sdt = new Vector3();
  const kamera = () => {
    const f = halus(2, 2.7, nilai.t);
    kotak.min.lerpVectors(kotakSofa.min, kotakKamar.min, f);
    kotak.max.lerpVectors(kotakSofa.max, kotakKamar.max, f);
    kotak.getCenter(pusat);
    const s = kiriSudut() ? -1 : 1;
    const yaw = s * campur(-0.52, -0.36, f) + nilai.yaw;
    const pitch = Math.max(0.03, campur(0.32, 0.27, f) + nilai.pitch);
    maju.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    kanan.set(Math.cos(yaw), 0, -Math.sin(yaw));
    atasan.crossVectors(maju, kanan);
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    const tx = tan * (tata.w / Lh);
    const ty = tan * (tata.h / Lh);
    const depan = campur(ukuranSofa?.depan ?? 0.66, adaTamu ? 0.6 : 0.06, f);
    titik.forEach((p, i) =>
      p.set(
        i & 1 ? kotak.max.x : kotak.min.x,
        i & 2 ? (i & 4 ? depan : kotak.max.y) : kotak.min.y,
        i & 4 ? kotak.max.z : kotak.min.z,
      ),
    );
    // Dua putaran: cari jarak, lalu geser pusat supaya benda tepat di tengah ruang kosong
    let jauh = 5;
    for (let n = 0; n < 4; n++) {
      let [x0, x1, y0, y1] = [9, -9, 9, -9];
      for (const p of titik) {
        sdt.copy(p).sub(pusat);
        const z = jauh - sdt.dot(maju);
        const x = sdt.dot(kanan) / z;
        const y = sdt.dot(atasan) / z;
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
      const perlu = Math.max((x1 - x0) / 2 / tx, (y1 - y0) / 2 / ty);
      pusat
        .addScaledVector(kanan, ((x0 + x1) / 2) * jauh)
        .addScaledVector(atasan, ((y0 + y1) / 2) * jauh);
      jauh = Math.max(1.5, jauh * perlu);
    }
    jauh *= 1.02;
    cam.aspect = Lw / Lh;
    cam.position.copy(pusat).addScaledVector(maju, jauh);
    cam.lookAt(pusat);
    cam.setViewOffset(
      Lw,
      Lh,
      -(tata.x + tata.w / 2 - Lw / 2),
      -(tata.y + tata.h / 2 - Lh / 2),
      Lw,
      Lh,
    );
    cam.updateMatrixWorld();
  };
  const gambar = () => {
    gl.shadowMap.needsUpdate = bayangan;
    bayangan = false;
    gl.render(scene, cam);
  };

  let laporT = -9;
  const putar = (w: number) => {
    raf = 0;
    if (buang || !r0) return;
    if (kotor) {
      kotor = false;
      bangun();
      bayangan = true;
    }
    const dt = Math.min(0.04, lalu ? (w - lalu) / 1000 : 0.016);
    lalu = w;
    let aktif = false;
    const dekati = (a: number, b: number, l: number) => {
      if (Math.abs(b - a) < 0.0006) return b;
      aktif = true;
      return pelan.matches ? b : a + (b - a) * (1 - Math.exp(-dt * l));
    };
    if (nilai.t !== tuju.t) {
      const d = tuju.t - nilai.t;
      const n = laju * dt;
      nilai.t = pelan.matches || Math.abs(d) <= n ? tuju.t : nilai.t + Math.sign(d) * n;
      aktif = bayangan = true;
    }
    nilai.yaw = dekati(nilai.yaw, tuju.yaw, 9);
    nilai.pitch = dekati(nilai.pitch, tuju.pitch, 9);
    const c = m.kain.color;
    if (
      Math.abs(c.r - warnaTuju.r) + Math.abs(c.g - warnaTuju.g) + Math.abs(c.b - warnaTuju.b) >
      0.004
    ) {
      c.lerp(warnaTuju, pelan.matches ? 1 : 1 - Math.exp(-dt * 9));
      aktif = true;
    } else c.copy(warnaTuju);
    m.kain.sheen = dekati(m.kain.sheen, kilapTuju, 9);
    m.kain.sheenColor.copy(c).lerp(new Color('#ffffff'), 0.12);
    for (const [b, w0] of [
      [m.badan, badanTuju],
      [m.muka, mukaTuju],
    ] as const) {
      const c0 = b.color;
      if (Math.abs(c0.r - w0.r) + Math.abs(c0.g - w0.g) + Math.abs(c0.b - w0.b) > 0.004) {
        c0.lerp(w0, pelan.matches ? 1 : 1 - Math.exp(-dt * 9));
        aktif = true;
      } else c0.copy(w0);
    }
    duco.value = dekati(duco.value, ducoTuju, 9);
    // Pegas dudukan, pintu, dan laci
    for (const b of bagian) {
      if (b.engsel !== undefined && b.buka !== b.mauBuka) {
        b.buka = dekati(b.buka, b.mauBuka, 6);
        bayangan = true;
      }
      if (!b.tekan && !b.laju) continue;
      const tahan = b.sampai > w;
      b.laju += ((tahan ? 1 : 0) - b.tekan) * 190 * dt - b.laju * 11 * dt;
      b.tekan += b.laju * dt;
      if (!tahan && Math.abs(b.tekan) < 0.003 && Math.abs(b.laju) < 0.03) b.tekan = b.laju = 0;
      aktif = bayangan = true;
    }
    kamera();
    terapkan();
    gambar();
    if (nilai.t !== laporT) aksi.tahap((laporT = nilai.t));
    if (aktif && tampak) raf = requestAnimationFrame(putar);
    else lalu = 0;
  };
  const minta = () => {
    if (!raf && tampak && !buang) raf = requestAnimationFrame(putar);
  };

  /* ---------- Sentuhan ---------- */
  const penunjuk = new Raycaster();
  const kena = (cx: number, cy: number) => {
    if (nilai.t < 1.98) return null;
    const r = el.getBoundingClientRect();
    penunjuk.setFromCamera(
      new Vector2(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2),
      cam,
    );
    let h: Object3D | null =
      penunjuk.intersectObjects([rakit, kamar, tamu], true).find((x) => x.object.visible)?.object ??
      null;
    for (; h; h = h.parent) {
      const b = bagian.find((x) => (x.dudukan || x.engsel !== undefined) && x.o === h);
      if (b) return b;
    }
    return null;
  };
  const tekan = (b: Bagian) => {
    if (b.engsel !== undefined) b.mauBuka = b.mauBuka ? 0 : 1;
    else {
      b.sampai = performance.now() + 170;
      b.laju += 0.5;
    }
    aksi.empuk();
    minta();
  };
  let tarik: { id: number; x: number; y: number; yaw: number; pitch: number; jauh: number } | null =
    null;
  const turun = (e: PointerEvent) => {
    if (e.button || tarik) return;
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
      if (e.pointerType === 'mouse') aksi.arahkan(!!kena(e.clientX, e.clientY));
      return;
    }
    if (e.pointerId !== tarik.id) return;
    const dx = e.clientX - tarik.x;
    const dy = e.clientY - tarik.y;
    tarik.jauh = Math.max(tarik.jauh, Math.hypot(dx, dy));
    if (tarik.jauh < 6) return;
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    // Di ruang tamu kamera tidak boleh lewat ke belakang dinding
    const batas = nilai.t > 2 ? 1 : 1.5;
    const s = kiriSudut() ? -1 : 1;
    tuju.yaw = jepit(
      tarik.yaw - (dx / Math.max(320, tata.w)) * 2,
      -batas + s * 0.4,
      batas + s * 0.4,
    );
    // Dengan jari, gerak tegak dipakai untuk menggulir halaman
    if (e.pointerType === 'mouse') tuju.pitch = jepit(tarik.pitch + (dy / Lh) * 1.2, -0.25, 0.7);
    minta();
  };
  const lepas = (e: PointerEvent) => {
    if (!tarik || e.pointerId !== tarik.id) return;
    const ketuk = tarik.jauh < 6 && e.type === 'pointerup';
    tarik = null;
    const b = ketuk ? kena(e.clientX, e.clientY) : null;
    if (b) tekan(b);
  };
  el.addEventListener('pointerdown', turun);
  el.addEventListener('pointermove', geser);
  el.addEventListener('pointerup', lepas);
  el.addEventListener('pointercancel', lepas);
  const pantau = new IntersectionObserver((e) => {
    // Beberapa catatan bisa datang sekaligus; yang terakhir yang berlaku
    tampak = !!e.at(-1)?.isIntersecting;
    minta();
  });
  pantau.observe(el);

  let pertama = true;
  return {
    atur(r: Rancangan) {
      const lama = r0;
      r0 = r;
      const k = cariKain(r.sofa.kain)!;
      warnaTuju.set(k.hex);
      kilapTuju = k.kilap;
      const w = cariKayu(r.bufet.kayu)!;
      badanTuju.set(w.hex);
      mukaTuju.set(w.muka ?? w.hex);
      ducoTuju = w.muka ? 1 : 0;
      // Ganti warna tidak perlu membangun ulang bentuknya
      const kunci = ({ jenis, sofa: a, bufet: b }: Rancangan): string =>
        ([jenis, a.model, a.lengan, a.sisi, String(a.lebar), String(a.dinding)] as string[])
          .concat(
            jenis === 'bufet' ? [b.muka, ...[b.lebar, b.pintu, b.laci, b.bareng].map(String)] : [],
          )
          .join();
      if (!lama || kunci(lama) !== kunci(r)) kotor = true;
      if (pertama) {
        pertama = false;
        kotor = false;
        m.kain.color.copy(warnaTuju);
        m.kain.sheen = kilapTuju;
        m.bantal.sheen = 0.2;
        m.badan.color.copy(badanTuju);
        m.muka.color.copy(mukaTuju);
        duco.value = ducoTuju;
        bangun();
        kamera();
        terapkan();
        gambar();
        aksi.siap();
      }
      minta();
    },
    /** Rakit dari awal lagi, dipakai saat ganti barang */
    mulai(cepat: number) {
      nilai.t = pelan.matches ? 3 : -0.95;
      tuju.t = 3;
      laju = cepat;
      tuju.yaw = tuju.pitch = nilai.yaw = nilai.pitch = 0;
      minta();
    },
    tahap(t: number, cepat: number) {
      tuju.t = jepit(t, 0, 3);
      laju = cepat;
      tuju.yaw = tuju.pitch = 0;
      minta();
    },
    /** Tekan semua dudukan, atau buka-tutup semua pintu dan laci; dipakai tombol di kartu */
    coba() {
      const pintu = bagian.filter((b) => b.engsel !== undefined);
      const semua = pintu.length ? pintu : bagian.filter((b) => b.dudukan);
      const tutup = pintu.some((b) => b.mauBuka);
      semua
        .filter((b) => b.engsel === undefined || !!b.mauBuka === tutup)
        .forEach((b, i) => setTimeout(() => !buang && tekan(b), i * 130));
    },
    /** Gambar sofa untuk dikirim lewat WhatsApp */
    async foto(judul: string, ket: string) {
      const [w, h] = [1080, 1080];
      const simpan = { tata, Lw, Lh, ...nilai };
      const dpr = gl.getPixelRatio();
      Object.assign(nilai, { t: 3, yaw: 0, pitch: 0 });
      Lw = w;
      Lh = h;
      tata = { x: 50, y: 40, w: w - 100, h: h - 250 };
      gl.setPixelRatio(1);
      gl.setSize(w, h, false);
      bayangan = true;
      kamera();
      terapkan();
      gambar();
      const [c, x] = kanvas(w, h);
      x.fillStyle = '#12352a';
      x.fillRect(0, 0, w, h);
      x.drawImage(el, 0, 0);
      x.fillStyle = '#a9dc4b';
      x.fillRect(0, h - 170, w, 170);
      x.fillStyle = '#0e2a21';
      x.font = `700 46px ${getComputedStyle(document.querySelector('h1') ?? document.body).fontFamily}`;
      x.fillText(judul, 50, h - 96, w - 100);
      x.font = `500 29px ${getComputedStyle(document.body).fontFamily}`;
      x.fillText(ket, 50, h - 46, w - 100);
      ({ tata, Lw, Lh } = simpan);
      for (const k of ['t', 'yaw', 'pitch'] as const) nilai[k] = simpan[k];
      gl.setPixelRatio(dpr);
      gl.setSize(Lw, Lh, false);
      bayangan = true;
      kamera();
      terapkan();
      gambar();
      return new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.9));
    },
    ukuran(w: number, h: number, t: Tata) {
      Lw = Math.max(1, w);
      Lh = Math.max(1, h);
      tata = { ...t, w: Math.max(40, t.w), h: Math.max(40, t.h) };
      // Paling banyak sekitar 3,4 juta piksel supaya tetap ringan di layar besar
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (Lw * Lh))));
      gl.setSize(Lw, Lh, false);
      if (!r0 || pertama) return;
      kamera();
      terapkan();
      gambar();
    },
    hapus() {
      buang = true;
      cancelAnimationFrame(raf);
      pantau.disconnect();
      el.removeEventListener('pointerdown', turun);
      el.removeEventListener('pointermove', geser);
      el.removeEventListener('pointerup', lepas);
      el.removeEventListener('pointercancel', lepas);
      for (const g of [rakit, kamar, tamu]) kosongkan(g);
      label.forEach((x) => x.dispose());
      Object.values(m).forEach((x) => x.dispose());
      Object.values(tex).forEach((x) => x.dispose());
      env.dispose();
      gl.dispose();
    },
  };
}
export type Panggung = ReturnType<typeof buatPanggung>;
