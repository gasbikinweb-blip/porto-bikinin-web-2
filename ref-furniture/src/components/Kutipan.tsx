import { LazyVideo } from './LazyVideo';

// Kutipan dari caption Instagram @ref.interiorjogja sendiri (bukan testimoni karangan), di atas video workshop
export function Kutipan() {
  return (
    <section aria-label="Kutipan" className="miring relative isolate z-10 overflow-hidden bg-[#2a1d14] text-[#f3ebe0]">
      <LazyVideo src="/workshop/kutipan.mp4" poster="/workshop/kutipan.webp" className="absolute inset-0 -z-10 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#1a120c]/70" />
      <figure className="wrap reveal py-28 sm:py-40 2xl:py-48">
        <blockquote className="max-w-[20ch] font-display text-[clamp(1.9rem,1rem+4.2vw,5.2rem)] leading-[1.02] text-balance">
          “Jangan hanya good material, tapi juga harus good finishing, karena itu yang kita lihat setiap hari.”
        </blockquote>
        <figcaption className="mt-7 text-lg font-bold text-gold">REF Furniture, Purworejo</figcaption>
      </figure>
    </section>
  );
}
