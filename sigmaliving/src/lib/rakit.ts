// Isi pilihan ruang 3D di Beranda (tanpa three.js). Tiap ruang meniru satu proyek Sigma Living yang sudah jadi.
export type JenisRuang = 'tv' | 'kamar' | 'dapur';
export type Pilihan = { panel: number; plafon: number; lampu: number };

export const ruangRakit: Record<JenisRuang, { label: string; slug: string; awal: Pilihan }> = {
  tv: { label: 'Ruang TV', slug: 'backdrop-tv-led', awal: { panel: 0, plafon: 1, lampu: 0 } },
  kamar: { label: 'Kamar', slug: 'kamar-japandi', awal: { panel: 1, plafon: 1, lampu: 0 } },
  dapur: { label: 'Dapur', slug: 'dapur-l-abu', awal: { panel: 1, plafon: 0, lampu: 0 } },
};

export const tahapRakit = [
  { nama: 'Bata', teks: 'Dinding masih bata, lantai masih semen.' },
  { nama: 'Plester', teks: 'Dinding dihaluskan dan lantai dipasang.' },
  { nama: 'Plafon', teks: 'Rangka hollow besi ditutup plafon, lampu tanam dipasang.' },
  { nama: 'Panel', teks: 'Panel dinding, kisi, dan garis lampu menyala.' },
  { nama: 'Furnitur', teks: 'Furnitur custom masuk. Ruang siap dipakai.' },
] as const;

/** Warna diambil dari foto proyek: backdrop TV, kamar japandi, Puskesmas Jenu, powder room */
export const panelRakit = [
  { nama: 'Kayu gelap', hex: '#5b4134' },
  { nama: 'Kayu terang', hex: '#cfa574' },
  { nama: 'Cokelat merah', hex: '#74301f' },
  { nama: 'Abu krem', hex: '#c3bab0' },
] as const;
export const plafonRakit = ['PVC motif kayu', 'Putih bertingkat'] as const;
export const lampuRakit = ['Hangat', 'Putih'] as const;

/** Pilihan pengunjung <-> alamat: /#rakit=tv.0.1.0, supaya pemilik membuka ruang yang sama dari pesan WhatsApp */
export const keKode = (j: JenisRuang, p: Pilihan) => [j, p.panel, p.plafon, p.lampu].join('.');
export function dariKode(kode: string): { jenis: JenisRuang; pilihan: Pilihan } | null {
  const m = kode.match(/^([a-z]+)\.(\d)\.(\d)\.(\d)$/);
  if (!m || !Object.hasOwn(ruangRakit, m[1]!)) return null;
  const [panel, plafon, lampu] = [Number(m[2]), Number(m[3]), Number(m[4])];
  if (!panelRakit[panel] || !plafonRakit[plafon] || !lampuRakit[lampu]) return null;
  return { jenis: m[1] as JenisRuang, pilihan: { panel, plafon, lampu } };
}
