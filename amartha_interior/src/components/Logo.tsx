// Logo Amartha Interior: monogram ditelusuri sebagai vektor dari file asli pemilik (scripts/amartha-assets/logo-asli.jpg),
// warnanya mengikuti teks (currentColor). light = selalu terang, full = versi besar untuk footer.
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
      className={`inline-flex ${full ? 'flex-col items-start gap-4' : 'items-center gap-3'} ${light ? 'text-[#eef1ec]' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1674 670"
        aria-hidden="true"
        className={`w-auto shrink-0 ${full ? 'h-12' : 'h-6 sm:h-7'}`}
        fill="currentColor"
      >
        <path d="M0 0h83v670H0zM107 0h91l202 192v88zM471 262l428 408h-93L471 350zM472 0h90l431 431L1428 0h110v670h-82V57L991 520zM1598 596h76v74h-76z" />
      </svg>
      <span
        className={`font-medium whitespace-nowrap ${full ? 'text-xl' : 'hidden text-[1.02rem] min-[380px]:block'}`}
      >
        Amartha Interior
      </span>
    </span>
  );
}
