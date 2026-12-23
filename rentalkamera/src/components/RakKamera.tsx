'use client';

// Enam kamera berdiri di satu rak. Harga mengikuti durasi yang dipilih.
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { durasiJam, items, namaKamera, rupiah, type Kamera } from '@/data/rental';

const urutan: Kamera[] = ['xa10', '550d', '600d', '650d', '700d', '60d'];

export function RakKamera() {
  const [d, setD] = useState(0);
  return (
    <>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Durasi sewa</legend>
        {durasiJam.map((jam, n) => (
          <label key={jam} className="pilihan min-h-12 items-center px-5 font-semibold">
            <input type="radio" name="durasi-rak" className="sr-only" checked={d === n} onChange={() => setD(n)} />
            {jam} jam
          </label>
        ))}
      </fieldset>
      <ul className="mt-8 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {urutan.map((k) => {
          const unit = items.filter((x) => x.kamera === k);
          const murah = unit.find((x) => x.grup === 'murah')!;
          const bokeh = unit.find((x) => x.grup === 'bokeh');
          return (
            <li key={k}>
              <Link href={`/booking?unit=${murah.id}&durasi=${durasiJam[d]}`} className="group block">
                <span className="flex h-36 items-end justify-center border-b-[6px] border-badan px-3 sm:h-44">
                  <Image src={`/unit/${k}.webp`} alt="" width={320} height={280} className="max-h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_2px_10px_rgb(255_255_255/0.12)] transition-transform duration-300 group-hover:-translate-y-2" />
                </span>
                <span className="block px-2 pt-4 text-center leading-snug">
                  <span className="font-display block text-[1.05rem] font-bold">{namaKamera[k]}</span>
                  <span className="mt-1 block text-muted">Kit <strong className="text-foreground tabular-nums">{rupiah(murah.harga[d] ?? 0)}</strong></span>
                  <span className="block text-muted">{bokeh ? <>Fix <strong className="text-foreground tabular-nums">{rupiah(bokeh.harga[d] ?? 0)}</strong></> : 'Lensa kit saja'}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
