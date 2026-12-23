'use client';

// Enam kamera berdiri di satu rak. Harga mengikuti durasi yang dipilih.
import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { durasiJam, items, namaKamera, rupiah, type Kamera } from '@/data/rental';

const urutan: Kamera[] = ['xa10', '550d', '600d', '650d', '700d', '60d'];
const miring = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2', 'rotate-1'];

export function RakKamera() {
  const [d, setD] = useState(0);
  return (
    <>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Durasi sewa</legend>
        {durasiJam.map((jam, n) => (
          <label key={jam} className="pilihan min-h-12 items-center px-5 font-bold">
            <input type="radio" name="durasi-rak" className="sr-only" checked={d === n} onChange={() => setD(n)} />
            {jam} jam
          </label>
        ))}
      </fieldset>
      <ul className="adegan mt-8 grid gap-y-10 min-[300px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {urutan.map((k, n) => {
          const unit = items.filter((x) => x.kamera === k);
          const murah = unit.find((x) => x.grup === 'murah')!;
          const bokeh = unit.find((x) => x.grup === 'bokeh');
          return (
            <li key={k} style={{ '--i': n } as CSSProperties}>
              <Link href={`/booking?unit=${murah.id}&durasi=${durasiJam[d]}`} className="group block">
                <span className="flex h-36 items-end justify-center border-b-[8px] border-badan px-3 sm:h-48">
                  <Image src={`/unit/${k}.webp`} alt="" width={320} height={280} className="a-taruh max-h-full w-auto max-w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-2" />
                </span>
                <span aria-hidden="true" className="mx-auto block h-5 w-0.5 bg-badan" />
                <span key={d} className={`a-ayun label-harga mx-auto block w-[9.2rem] max-w-[94%] origin-top text-center leading-snug transition-transform duration-300 group-hover:rotate-0 ${miring[n]}`}>
                  <span className="block text-[1.05rem] leading-tight font-black">{namaKamera[k]}</span>
                  <span className="mt-1 block">Kit <strong className="tabular-nums">{rupiah(murah.harga[d] ?? 0)}</strong></span>
                  <span className="block">{bokeh ? <>Fix <strong className="tabular-nums">{rupiah(bokeh.harga[d] ?? 0)}</strong></> : 'Lensa kit saja'}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
