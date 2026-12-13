// Logo Doanis Meubel: tanda rumah berpintu lengkung (meniru watermark di foto Instagram-nya) + nama.
// Belum ada file logo resmi dari pemilik. TODO: ganti dengan logo asli bila sudah ada.
function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M5 22 24 6l19 16" />
      <path d="M10 18v24h28V18" />
      <path d="M18 42V30a6 6 0 0 1 12 0v12" className="text-gold" stroke="var(--gold)" />
    </svg>
  );
}

export function Logo({ className = 'h-11', light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  if (full) {
    return (
      <span className={`flex min-w-0 items-center gap-3 ${light ? 'text-[#f2efe9]' : ''} ${className}`} aria-label="Doanis Meubel, interior & custom furniture" role="img">
        <Mark className="h-11 w-11 shrink-0 sm:h-14 sm:w-14" />
        <span className="min-w-0 leading-none">
          <span className="block font-display text-[clamp(1.25rem,1rem+1.6vw,1.65rem)] tracking-[0.04em]">Doanis Meubel</span>
          <span className="mt-2 block text-[0.62rem] leading-snug tracking-[0.2em] uppercase opacity-70 sm:tracking-[0.28em]">Interior & custom furniture</span>
        </span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? 'text-[#f2efe9]' : ''} ${className}`}>
      <Mark className="h-full w-auto shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[1.15rem] tracking-[0.03em] whitespace-nowrap">Doanis Meubel</span>
        <span className={`mt-1 block text-[0.56rem] tracking-[0.24em] whitespace-nowrap uppercase ${light ? 'text-[#f2efe9]/65' : 'text-muted'}`}>Interior & custom furniture</span>
      </span>
    </span>
  );
}
