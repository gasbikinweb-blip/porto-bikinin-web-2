import Image from 'next/image';
import type { Proyek } from '@/data/proyek';
import { IkonFoto } from './icons';

export function KartuProyek({ p }: { p: Proyek }) {
  const sampul = p.foto[0]!;
  return (
    <>
      <span className="foto block aspect-[4/5]">
        <Image src={sampul.kecil} alt={sampul.alt} fill sizes="(min-width: 64rem) 25vw, 50vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </span>
      <span className="block p-3 sm:p-4">
        <span className="block font-judul text-[0.95rem] leading-tight font-semibold tracking-tight group-hover:text-emas-teks">{p.nama}</span>
        <span className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-sm text-redup">
          <span>{p.lokasi ?? p.ukuran ?? ''}</span>
          <span className="inline-flex items-center gap-1.5"><IkonFoto className="size-4" /> {p.foto.length} foto</span>
        </span>
      </span>
    </>
  );
}
