// Proyek yang disimpan pengunjung, hanya di browser mereka sendiri (localStorage).
import { useSyncExternalStore } from 'react';

const KUNCI = 'amartha-simpan';
const kosong: string[] = [];
const pendengar = new Set<() => void>();
let teks: string | null = null;
let isi = kosong;

const baca = () => {
  let t: string | null = null;
  try {
    t = localStorage.getItem(KUNCI);
  } catch {
    return isi; // penyimpanan diblokir: simpan di memori saja
  }
  if (t !== teks) {
    teks = t;
    try {
      const x: unknown = JSON.parse(t ?? '[]');
      isi = Array.isArray(x) ? x.filter((s) => typeof s === 'string') : kosong;
    } catch {
      isi = kosong;
    }
  }
  return isi;
};
const langganan = (f: () => void) => {
  pendengar.add(f);
  window.addEventListener('storage', f);
  return () => {
    pendengar.delete(f);
    window.removeEventListener('storage', f);
  };
};

export const useSimpanan = () => useSyncExternalStore(langganan, baca, () => kosong);

export function ubahSimpanan(slug: string) {
  const lama = baca();
  const baru = lama.includes(slug) ? lama.filter((s) => s !== slug) : [...lama, slug];
  try {
    localStorage.setItem(KUNCI, JSON.stringify(baru));
  } catch {
    isi = baru;
  }
  pendengar.forEach((f) => f());
}
