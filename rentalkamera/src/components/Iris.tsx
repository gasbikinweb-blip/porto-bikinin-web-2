// Enam bilah lensa berwarna dari logo Re Rent. `buka` 0 (tertutup) sampai 1 (terbuka lebar).
const warna = ['var(--biru)', 'var(--ungu)', 'var(--coral)', 'var(--kuning)', 'var(--teal)', 'var(--cyan)'];
const n2 = (x: number) => x.toFixed(2);

/** Isi SVG berpusat di 0,0 dengan jari-jari 50 */
export function Bilah({ buka, celah = 'var(--background)' }: { buka: number; celah?: string }) {
  const R = 50;
  const r = 4 + buka * 40;
  const putar = -0.35 + (1 - buka) * 1.1;
  const titik = warna.map((_, i) => {
    const a = putar + (i * Math.PI) / 3;
    const b = a - Math.PI / 3;
    const [x, y] = [r * Math.cos(a), r * Math.sin(a)];
    const [dx, dy] = [Math.cos(a) - Math.cos(b), Math.sin(a) - Math.sin(b)]; // panjangnya 1 untuk segi enam
    const p = x * dx + y * dy;
    const t = -p + Math.sqrt(p * p - r * r + R * R);
    return { x, y, px: x + t * dx, py: y + t * dy };
  });
  return (
    <g stroke={celah} strokeWidth="2" strokeLinejoin="round">
      {warna.map((w, i) => {
        const a = titik[i]!;
        const b = titik[(i + 1) % 6]!;
        return <path key={w} fill={w} d={`M${n2(a.x)} ${n2(a.y)}L${n2(a.px)} ${n2(a.py)}A${R} ${R} 0 0 1 ${n2(b.px)} ${n2(b.py)}L${n2(b.x)} ${n2(b.y)}Z`} />;
      })}
    </g>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 max-[279px]:gap-1.5 ${className}`}>
      <svg viewBox="0 0 132 116" className="h-11 w-auto shrink-0 max-[279px]:h-8" aria-hidden="true">
        <g fill="var(--badan)">
          <rect x="54" y="0" width="26" height="14" rx="4" />
          <rect x="12" y="12" width="14" height="10" rx="5" />
          <path d="M8 18h116a8 8 0 0 1 8 8v26H0V26a8 8 0 0 1 8-8Z" />
          <path d="M0 57h132v45a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" />
        </g>
        <circle cx="66" cy="62" r="52" fill="var(--lubang-logo, var(--background))" />
        <g transform="translate(66 62) scale(.92)">
          <Bilah buka={0.55} celah="var(--lubang-logo, var(--background))" />
        </g>
      </svg>
      <span className="leading-none">
        <span className="font-display block text-[1.15rem] max-[279px]:text-[0.8rem] whitespace-nowrap uppercase">Re Rent</span>
        <span className="mt-1 hidden text-[0.8rem] whitespace-nowrap min-[360px]:block">Rental kamera Kulon Progo</span>
      </span>
    </span>
  );
}
