import Image from 'next/image';

// Logo asli De Living Furniture (dari Logo.jpg pemilik, latar dihapus): monogram DLF + titik emas.
// Versi hitam untuk tema terang, versi krem untuk tema gelap / latar gelap (light = selalu krem).
export function Logo({ className = 'h-11', light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  const dark = full ? '/brand/logo-dark.png' : '/brand/mark-dark.png';
  const cream = full ? '/brand/logo-light.png' : '/brand/mark-light.png';
  const [w, h] = full ? [549, 247] : [661, 173];
  const alt = full ? 'De Living Furniture, ready for your project' : '';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`relative block shrink-0 ${full ? 'w-full' : 'h-full'}`} style={{ aspectRatio: `${w}/${h}` }}>
        {!light && <Image src={dark} alt={alt} width={w} height={h} className={`${full ? 'h-auto w-full' : 'h-full w-auto'} dark:hidden`} priority={!full} />}
        <Image src={cream} alt={light ? alt : ''} width={w} height={h} className={`${full ? 'h-auto w-full' : 'h-full w-auto'} ${light ? '' : 'hidden dark:block'}`} priority={!full} />
      </span>
      {!full && (
        <span className="border-l border-current/20 pl-3 leading-none">
          <span className="block text-[0.78rem] font-bold tracking-[0.18em] whitespace-nowrap uppercase">De.Living Furniture</span>
          <span className={`mt-1.5 block text-[0.58rem] tracking-[0.26em] whitespace-nowrap uppercase ${light ? 'text-[#f3ebe0]/60' : 'text-muted'}`}>Ready for your project</span>
        </span>
      )}
    </span>
  );
}
