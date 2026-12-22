type P = { className?: string };
const garis = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, 'aria-hidden': true } as const;

export const IkonWa = ({ className = 'size-5' }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.25-.12-1.460-.72-1.690-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.970-.14.16-.29.18-.53.06a6.700 6.700 0 0 1-3.350-2.930c-.25-.43.25-.4.72-1.340.08-.16.04-.3-.02-.42l-.76-1.830c-.2-.48-.4-.42-.55-.42h-.47a.9.9 0 0 0-.65.3 2.750 2.750 0 0 0-.86 2.050c0 1.200.88 2.370 1 2.530.12.17 1.730 2.640 4.200 3.700 1.560.68 2.170.73 2.950.62.47-.07 1.460-.6 1.660-1.170.2-.58.2-1.070.15-1.170-.06-.1-.23-.17-.47-.29Z" />
  </svg>
);
export const IkonPanah = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
export const IkonKiri = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="m15 5-7 7 7 7" /></svg>;
export const IkonKanan = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="m9 5 7 7-7 7" /></svg>;
export const IkonTutup = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="m5 5 14 14M19 5 5 19" /></svg>;
export const IkonPeta = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></svg>;
export const IkonInstagram = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><rect x="3.500" y="3.500" width="17" height="17" rx="4.500" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" strokeWidth={2.600} strokeLinecap="round" /></svg>;
export const IkonThreads = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><path d="M18.500 8.200C17.700 5 15.400 3.300 12 3.300 7.400 3.300 5 6.500 5 12s2.400 8.700 7 8.700c3.700 0 6.300-2 6.300-4.800 0-3-2.600-4.400-6-4.400-2.300 0-3.800 1-3.800 2.600 0 1.500 1.300 2.400 3 2.400 2.400 0 3.700-1.600 3.700-4.600 0-2.700-1.200-4.100-3.300-4.100-1.300 0-2.300.5-2.900 1.500" /></svg>;
export const IkonFoto = ({ className = 'size-5' }: P) => <svg {...garis} className={className}><rect x="3" y="7" width="14" height="14" /><path d="M7 7V3h14v14h-4" /></svg>;
