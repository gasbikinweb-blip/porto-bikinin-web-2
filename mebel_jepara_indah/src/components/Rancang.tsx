'use client';

// Rancangan meja yang sedang dibuat pengunjung, dipakai bersama oleh studio 3D dan denah ruangan.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { awal, dariKode, type Rancangan } from '@/lib/papan';

type Isi = { r: Rancangan; setR: (f: (r: Rancangan) => Rancangan) => void };
const Konteks = createContext<Isi | null>(null);

export function Rancang({ children }: { children: ReactNode }) {
  const [r, setR] = useState(awal);
  // Link rancangan yang dibagikan: /#meja=...
  useEffect(() => {
    const baca = () => {
      const k = location.hash.match(/^#meja=([\w-]+)$/)?.[1];
      const isi = k ? dariKode(k) : null;
      if (isi) setR(isi);
    };
    baca();
    window.addEventListener('hashchange', baca);
    return () => window.removeEventListener('hashchange', baca);
  }, []);
  return <Konteks value={{ r, setR }}>{children}</Konteks>;
}

export function useRancangan() {
  const k = useContext(Konteks);
  if (!k) throw new Error('useRancangan harus di dalam <Rancang>');
  return k;
}
