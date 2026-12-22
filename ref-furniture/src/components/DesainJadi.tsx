'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Foto } from '@/data/proyek';

export type Pasangan = { slug: string; nama: string; desain: Foto; jadi: Foto };

export function DesainJadi({ daftar }: { daftar: Pasangan[] }) {
  const [pilih, setPilih] = useState(0);
  const p = daftar[pilih]!;
  return (
    <div className="rangka border-[3px] border-nat">
      <div className="flex flex-wrap" role="group" aria-label="Pilih proyek">
        {daftar.map((d, i) => (
          <button key={d.slug} type="button" className="saring" aria-pressed={i === pilih} onClick={() => setPilih(i)}>
            {d.nama}
          </button>
        ))}
      </div>
      <div className="rangka sm:grid-cols-2">
        {([['Gambar desain', p.desain], ['Hasil jadi', p.jadi]] as const).map(([label, f]) => (
          <figure key={label}>
            <div className="foto aspect-[4/3] lg:aspect-[5/4]">
              <Image key={f.src} src={f.src} alt={f.alt} fill sizes="(min-width: 40rem) 50vw, 100vw" />
            </div>
            <figcaption className="px-4 py-3 font-medium">{label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
