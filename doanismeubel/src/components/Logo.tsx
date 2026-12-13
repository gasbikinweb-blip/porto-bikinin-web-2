// Logo asli Doanis Meubel (dari file pemilik, latar hitam dihapus jadi transparan: public/brand/).
// Dipakai sebagai mask supaya warnanya mengikuti teks (gelap di tema terang, terang di tema gelap / di atas foto).
const mask = (src: string) => ({ WebkitMask: `url(${src}) center / contain no-repeat`, mask: `url(${src}) center / contain no-repeat` });

export function Logo({ className, light = false, full = false }: { className?: string; light?: boolean; full?: boolean }) {
  const tone = light ? 'text-[#f2efe9]' : '';
  if (full) {
    return (
      <span role="img" aria-label="Doanis Meubel, interior & custom furniture" className={`block aspect-[900/559] w-full max-w-60 bg-current ${tone} ${className ?? ''}`} style={mask('/brand/logo-stack.png')} />
    );
  }
  return (
    <span role="img" aria-label="Doanis Meubel" className={`inline-flex items-center gap-2.5 ${tone} ${className ?? 'h-11'}`}>
      <span aria-hidden="true" className="block aspect-[400/396] h-full shrink-0 bg-current" style={mask('/brand/mark.png')} />
      <span aria-hidden="true" className="leading-none block aspect-[1000/188] h-[72%] shrink-0 bg-current" style={mask('/brand/wordmark.png')} />
    </span>
  );
}
