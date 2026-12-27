import Image from 'next/image';
import { fotoProduk, getCategory, type Product } from '@/data/products';
import { buildWhatsAppLink, productMessage } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="group relative">
      <div className="bantal relative aspect-[4/5] overflow-hidden bg-surface-2">
        <Image
          src={fotoProduk(p.slug, 0, true)}
          alt={`${p.name}, KMB Furniture`}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 420px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 pr-12 text-[1.08rem] leading-snug font-semibold text-balance">
        {/* Link menutupi seluruh kartu; membuka pop-up detail */}
        <a href={`#produk-${p.slug}`} className="after:absolute after:inset-0">
          {p.name}
        </a>
      </h3>
      <p className="mt-0.5 pr-12 text-[0.95rem] text-muted">{getCategory(p.category).name}</p>
      <a
        href={buildWhatsAppLink(productMessage(p))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Tanya harga ${p.name} lewat WhatsApp (tab baru)`}
        className="absolute right-0 bottom-0 z-10 grid size-11 place-items-center rounded-xl border border-line text-accent-strong transition hover:border-accent hover:bg-accent hover:text-background"
      >
        <WhatsAppIcon className="size-5" />
      </a>
    </article>
  );
}
