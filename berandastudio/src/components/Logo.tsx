import Image from 'next/image';

// Logo resmi Beranda Studio: tanda "B" (dari pemilik, latar dihapus) + tulisan "Beranda", seperti di profil WhatsApp Business-nya.
// Versi hitam untuk tema terang, versi krem untuk tema gelap / latar gelap (light = selalu krem). full = versi besar untuk footer.
export function Logo({
  className = 'h-11',
  light = false,
  full = false,
}: {
  className?: string;
  light?: boolean;
  full?: boolean;
}) {
  const [w, h] = [228, 400];
  return (
    <span
      className={`inline-flex items-center ${full ? 'gap-3 min-[360px]:gap-4' : 'gap-2.5'} ${className}`}
    >
      <span className="relative block h-full shrink-0" style={{ aspectRatio: `${w}/${h}` }}>
        {!light && (
          <Image
            src="/brand/mark-dark.png"
            alt=""
            width={w}
            height={h}
            className="h-full w-auto dark:hidden"
            priority
          />
        )}
        <Image
          src="/brand/mark-light.png"
          alt=""
          width={w}
          height={h}
          className={`h-full w-auto ${light ? '' : 'hidden dark:block'}`}
          priority
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-light tracking-[-0.01em] whitespace-nowrap ${full ? 'text-[1.9rem] min-[360px]:text-[2.6rem]' : 'text-[1.55rem]'}`}
        >
          Beranda
        </span>
        <span
          className={`mt-1 block font-semibold tracking-[0.2em] whitespace-nowrap uppercase ${full ? 'text-[0.5rem] min-[360px]:text-[0.62rem]' : 'text-[0.5rem]'} ${light ? 'text-[#f1ede6]/65' : 'text-muted'}`}
        >
          Arsitek · Interior · Build
        </span>
      </span>
    </span>
  );
}
