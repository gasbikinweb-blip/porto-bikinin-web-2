// Logo Woodperfectin. Belum ada file logo resmi dari pemilik (folder Logo/ berisi logo template lain),
// jadi dibuat wordmark sementara: monogram "W" dari garis emas + nama + "Interior & Furniture".
// TODO: ganti dengan logo asli bila pemilik mengirimkannya.
export function Mark({ className = 'size-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#2f4a3a" />
      <rect x="1" y="1" width="46" height="46" rx="12" fill="none" stroke="#c8a373" strokeOpacity=".4" />
      <path d="M11 14l6.2 21L24 18.5 30.8 35 37 14" fill="none" stroke="#c8a373" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 40.5h18" stroke="#f1efe8" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = 'h-11', light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  if (full) {
    return (
      <span className={`flex items-center gap-3.5 ${className}`} role="img" aria-label="Woodperfectin, Interior & Furniture">
        <Mark className="size-14 shrink-0" />
        <span className="min-w-0 leading-none">
          <span className="block font-display text-[1.7rem] font-medium tracking-[-0.01em] [overflow-wrap:anywhere]">Woodperfectin</span>
          <span className={`mt-1.5 block text-[0.62rem] font-semibold tracking-[0.3em] uppercase ${light ? 'text-[#c8a373]' : 'text-accent-text'}`}>
            Crafted with Perfection
          </span>
        </span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="h-full w-auto shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[1.28rem] font-medium tracking-[-0.01em] whitespace-nowrap">Woodperfectin</span>
        <span className={`mt-1 block text-[0.56rem] font-semibold tracking-[0.26em] whitespace-nowrap uppercase ${light ? 'text-[#f1efe8]/60' : 'text-muted'}`}>
          Interior & Furniture
        </span>
      </span>
    </span>
  );
}
