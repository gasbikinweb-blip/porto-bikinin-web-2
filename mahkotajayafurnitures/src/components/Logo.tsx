import Image from 'next/image';

// Logo asli Mahkota Jaya Furniture (dari "Logo Mahkota Furniture.jpg" pemilik, latar krem dihapus): mahkota + monogram MJ.
// Versi gelap untuk tema terang, versi gading untuk tema gelap / latar gelap (light = selalu gading).
export function Logo({ className = 'h-11', light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  const dark = full ? '/brand/logo-dark.png' : '/brand/mark-dark.png';
  const ivory = full ? '/brand/logo-light.png' : '/brand/mark-light.png';
  const [w, h] = full ? [541, 406] : [249, 285];
  const alt = full ? 'Mahkota Jaya Furniture' : '';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`relative block shrink-0 ${full ? 'w-full' : 'h-full'}`} style={{ aspectRatio: `${w}/${h}` }}>
        {!light && <Image src={dark} alt={alt} width={w} height={h} className={`${full ? 'h-auto w-full' : 'h-full w-auto'} dark:hidden`} priority={!full} />}
        <Image src={ivory} alt={light ? alt : ''} width={w} height={h} className={`${full ? 'h-auto w-full' : 'h-full w-auto'} ${light ? '' : 'hidden dark:block'}`} priority={!full} />
      </span>
      {!full && (
        <span className="border-l border-current/20 pl-3 leading-none">
          <span className="block font-display text-[1.05rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase">Mahkota Jaya</span>
          <span className={`mt-1.5 block text-[0.56rem] font-semibold tracking-[0.34em] whitespace-nowrap uppercase ${light ? 'text-[#d4a95c]' : 'text-accent-text'}`}>
            Furniture · Jepara
          </span>
        </span>
      )}
    </span>
  );
}
