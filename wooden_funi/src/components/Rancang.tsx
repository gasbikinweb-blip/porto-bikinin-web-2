'use client';

// Rancangan kabinet yang sedang dibuat pengunjung, dipakai bersama oleh studio 3D dan gambar dinding.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { awal, dariKode, rapikan, type Rancangan } from '@/lib/kabinet';

type Isi = { r: Rancangan; ubah: (b: Partial<Rancangan>) => void };
const Konteks = createContext<Isi | null>(null);

export function Rancang({ children }: { children: ReactNode }) {
  const [r, setR] = useState(awal);
  // Link rancangan yang dibagikan: /#kabinet=...
  useEffect(() => {
    const baca = () => {
      const k = location.hash.match(/^#kabinet=([\w.-]+)$/)?.[1];
      const isi = k ? dariKode(k) : null;
      if (!isi) return;
      setR(isi);
      window.scrollTo({ top: 0 });
    };
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);
  const ubah = (b: Partial<Rancangan>) => setR((q) => rapikan({ ...q, ...b }));
  return <Konteks value={{ r, ubah }}>{children}</Konteks>;
}

export function useRancangan() {
  const k = useContext(Konteks);
  if (!k) throw new Error('useRancangan harus di dalam <Rancang>');
  return k;
}
