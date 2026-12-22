// Tepi atas footer: lapisan gelombang seperti ukiran kayu, makin ke bawah makin tua. Tiap lapisan punya dua alur pahat.
const L = 1440;
const lapisan = [
  { y: 34, a: 20, geser: 0, isi: '#a9743d', alur: '#d3a066' },
  { y: 66, a: 22, geser: 0.9, isi: '#8a5a2b', alur: '#bb8447' },
  { y: 100, a: 20, geser: 1.9, isi: '#643f1f', alur: '#93622f' },
  { y: 134, a: 18, geser: 3.1, isi: 'var(--ink)', alur: '#5c3c20' },
];

/** Garis gelombang halus: titik-titik sinus disambung kurva kuadrat */
function gelombang(y: number, a: number, geser: number) {
  const t = Array.from({ length: 34 }, (_, i) => {
    const x = (i - 1) * (L / 31);
    const s = (x / L) * Math.PI * 2;
    return [x, y + a * Math.sin(s * 2 + geser) + a * 0.35 * Math.sin(s * 3 - geser)] as const;
  });
  const b = (n: number) => n.toFixed(1);
  let d = `M${b(t[0]![0])} ${b(t[0]![1])}`;
  for (let i = 1; i < t.length - 1; i++) {
    const [x, yy] = t[i]!;
    const [nx, ny] = t[i + 1]!;
    d += `Q${b(x)} ${b(yy)} ${b((x + nx) / 2)} ${b((yy + ny) / 2)}`;
  }
  return d;
}

export function TepiUkir() {
  return (
    <svg viewBox={`0 0 ${L} 170`} preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-[clamp(5rem,11vw,13rem)] w-full bg-surface">
      {lapisan.map((l) => (
        <g key={l.y}>
          <path d={`${gelombang(l.y, l.a, l.geser)}V171H-60Z`} fill={l.isi} />
          <g fill="none" stroke={l.alur}>
            <path d={gelombang(l.y + 1, l.a, l.geser)} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d={gelombang(l.y + 10, l.a * 0.94, l.geser)} strokeWidth="1.2" opacity="0.6" vectorEffect="non-scaling-stroke" />
            <path d={gelombang(l.y + 17, l.a * 0.88, l.geser)} strokeWidth="1" opacity="0.35" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      ))}
    </svg>
  );
}
