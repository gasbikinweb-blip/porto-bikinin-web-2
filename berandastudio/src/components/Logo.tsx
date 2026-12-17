import Image from 'next/image';

// Logo asli Beranda Studio (wordmark tulisan tangan dari post Instagram, latar dihapus).
// Versi hitam untuk tema terang, versi krem untuk tema gelap / latar gelap (light = selalu krem).
export function Logo({ className = 'h-11', light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  const [w, h] = [621, 478];
  const alt = full ? 'Beranda Studio' : '';
  const cls = full ? 'h-auto w-full' : 'h-full w-auto';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`relative block shrink-0 ${full ? 'w-full' : 'h-full'}`} style={{ aspectRatio: `${w}/${h}` }}>
        {!light && <Image src="/brand/logo-dark.png" alt={alt} width={w} height={h} className={`${cls} dark:hidden`} priority={!full} />}
        <Image src="/brand/logo-light.png" alt={light ? alt : ''} width={w} height={h} className={`${cls} ${light ? '' : 'hidden dark:block'}`} priority={!full} />
      </span>
      {!full && (
        <span className="border-l border-current/20 pl-3 leading-none">
          <span className="block text-[0.72rem] font-bold tracking-[0.2em] whitespace-nowrap uppercase">Arsitek · Interior</span>
          <span className={`mt-1.5 block text-[0.58rem] tracking-[0.24em] whitespace-nowrap uppercase ${light ? 'text-[#f1ede6]/60' : 'text-muted'}`}>Design follows your character</span>
        </span>
      )}
    </span>
  );
}
