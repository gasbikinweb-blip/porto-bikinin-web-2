// Ikon SVG, semua dekoratif: teksnya ditulis oleh pemakai
type P = { className?: string };
const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);
export const InstagramIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const UnduhIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m-5-4.5 5 5 5-5M5 20h14" /></svg>
);
export const CheckIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/** Gambar samping lensa & tripod untuk barang yang belum punya foto satuan */
export function GambarAlat({ id, className }: P & { id: string }) {
  const ruas: Record<string, readonly [number, number, number][]> = {
    // [lebar ruas, setengah tinggi, 1 = bergerigi]
    'lensa-kit': [[8, 21, 0], [26, 27, 1], [14, 25, 0], [14, 30, 1], [6, 28, 0]],
    'lensa-tele': [[8, 21, 0], [18, 25, 0], [44, 28, 1], [18, 26, 0], [22, 29, 1], [6, 28, 0]],
    'lensa-fix': [[8, 21, 0], [14, 28, 0], [13, 29, 1], [5, 26, 0]],
  };
  if (id === 'tripod') {
    return (
      <svg viewBox="18 4 124 92" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M68 10h24M80 10v14" strokeWidth="6" />
        <path d="M84 22l26 8" strokeWidth="3" />
        <path d="M80 26v34" strokeWidth="5" />
        <path d="M76 30 56 62M84 30l20 32M80 60v8" strokeWidth="5" />
        <path d="M56 62 40 90M104 62l16 28M80 68v26" strokeWidth="3" />
      </svg>
    );
  }
  const bagian = ruas[id] ?? [];
  const posisi = bagian.map((_, i) => 80 - bagian.reduce((t, r) => t + r[0], 0) / 2 + bagian.slice(0, i).reduce((t, r) => t + r[0], 0));
  return (
    <svg viewBox="18 4 124 92" aria-hidden="true" className={className} fill="currentColor">
      {bagian.map(([l, t, gerigi], i) => {
        const x = posisi[i] ?? 0;
        return (
          <g key={i}>
            <rect x={x} y={50 - t} width={l - 1} height={t * 2} rx="2" />
            {gerigi === 1 &&
              Array.from({ length: Math.floor((t * 2 - 6) / 5) }, (_, n) => <rect key={n} x={x + 2} y={50 - t + 5 + n * 5} width={l - 5} height="2" className="fill-surface-2" />)}
          </g>
        );
      })}
    </svg>
  );
}
