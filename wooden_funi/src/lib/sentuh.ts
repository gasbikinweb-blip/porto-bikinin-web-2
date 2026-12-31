/**
 * Ref untuk bagian gambar SVG yang bisa ditarik: halaman tidak ikut tergulir saat jari menarik.
 * `touch-action: none` saja belum cukup, karena browser mengabaikannya pada isi <svg>.
 */
export function tahanGulir(el: SVGElement | null) {
  if (!el) return;
  const tahan = (e: TouchEvent) => e.preventDefault();
  el.addEventListener('touchstart', tahan, { passive: false });
  return () => el.removeEventListener('touchstart', tahan);
}
