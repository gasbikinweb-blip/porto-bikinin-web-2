// Coretan spidol di atas foto, seperti fotografer menandai lembar contact sheet. Semua dekoratif.
type P = { className?: string };
const dasar = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, preserveAspectRatio: 'none' };

/** Lingkaran tangan; ukuran dan posisi lewat className */
export const Lingkar = ({ className = '' }: P) => (
  <svg {...dasar} viewBox="0 0 100 100" className={`coretan pointer-events-none absolute ${className}`}>
    <path pathLength="1" strokeWidth="4" d="M62 7C35 0 7 16 5 48c-2 30 20 46 47 46 28 0 44-20 43-46C94 20 72 3 40 9 28 12 19 18 14 27" />
  </svg>
);
export const Panah = ({ className = '' }: P) => (
  <svg {...dasar} viewBox="0 0 60 50" className={`coretan pointer-events-none ${className}`}>
    <path pathLength="1" strokeWidth="3.4" d="M56 5C36 3 15 14 9 42M2 30l7 13 12-9" />
  </svg>
);
/** Filter tekstur kapur, dipasang sekali di layout */
export const TeksturSpidol = () => (
  <svg aria-hidden="true" width="0" height="0" className="absolute">
    <filter id="spidol" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="3.2" />
    </filter>
  </svg>
);
