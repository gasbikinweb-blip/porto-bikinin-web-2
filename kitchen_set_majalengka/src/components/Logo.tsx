// Logo berupa tulisan saja karena pemilik belum punya logo. "Majalengka" diberi warna aksen.
// light = selalu terang, full = versi besar untuk footer.
export function Logo({
  className = '',
  light = false,
  full = false,
}: {
  className?: string;
  light?: boolean;
  full?: boolean;
}) {
  return (
    <span
      className={`font-display leading-[1.1] font-semibold tracking-[-0.02em] ${full ? 'text-2xl' : 'text-[0.98rem] min-[340px]:text-[1.08rem] sm:text-xl'} ${light ? 'text-[#f1f2f4]' : ''} ${className}`}
    >
      Kitchen Set{' '}
      <span className={`whitespace-nowrap ${light ? 'text-[#f5b041]' : 'text-accent-text'}`}>
        Majalengka
      </span>
    </span>
  );
}
