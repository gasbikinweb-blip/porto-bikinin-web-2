// Logo Amartha Interior: monogram digambar ulang sebagai vektor dari watermark di foto Instagram pemilik,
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
        viewBox="0 0 1256 528"
        aria-hidden="true"
        className={`w-auto shrink-0 ${full ? 'h-12' : 'h-6 sm:h-7'}`}
        fill="currentColor"
      >
        <path d="M0 0h48v528H0zM72 0h66l148 150v62zM336 210l328 318h-86L344 290zM346 0h68l318 336L1060 0h88v528h-64V46L732 408zM1194 472h60v56h-60z" />
      </svg>
      <span
        className={`font-medium whitespace-nowrap ${full ? 'text-xl' : 'hidden text-[1.02rem] min-[380px]:block'}`}
      >
        Amartha Interior
      </span>
    </span>
  );
}
