'use client';

import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark } from '@fortawesome/free-solid-svg-icons';
import { faBookmark as faBookmarkKosong } from '@fortawesome/free-regular-svg-icons';
import { fotoProduk, getCategory, type Product } from '@/data/products';
import { ubahSimpanan, useSimpanan } from '@/lib/simpan';

export function ProductCard({ product: p }: { product: Product }) {
  const simpan = useSimpanan().includes(p.slug);
  return (
    <article className="group relative">
      <div className="bantal relative aspect-[4/5] bg-surface-2 overflow-hidden">
        <Image
          src={fotoProduk(p.slug, 0, true)}
          alt={`${p.name}, KMB Furniture`}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 420px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 pr-11 text-[1.08rem] leading-snug font-semibold text-balance">
        {/* Link menutupi seluruh kartu; membuka pop-up detail */}
        <a href={`#produk-${p.slug}`} className="after:absolute after:inset-0">
          {p.name}
        </a>
      </h3>
      <p className="mt-0.5 pr-11 text-[0.95rem] text-muted">{getCategory(p.category).name}</p>
      <button
        type="button"
        aria-pressed={simpan}
        aria-label={`${simpan ? 'Hapus dari' : 'Tambah ke'} simpanan: ${p.name}`}
        onClick={() => ubahSimpanan(p.slug)}
        className="absolute right-0 bottom-0 z-10 grid size-11 place-items-center rounded-xl text-foreground/60 transition hover:text-foreground aria-pressed:text-accent"
      >
        <FontAwesomeIcon icon={simpan ? faBookmark : faBookmarkKosong} className="size-4.5" />
      </button>
    </article>
  );
}
