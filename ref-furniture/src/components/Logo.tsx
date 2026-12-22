/** Digambar ulang dari logo asli REF Furniture. Huruf R dan F mengikuti warna teks, lemari dan lampu tetap emas. */
export function Lemari() {
  return (
    <g fill="var(--emas)">
      <path d="M399 376h254v15H414v77h114v14H414v58h239v15H399Z" />
      <path d="M483 359h93v18h-93zM483 420h93v10h-93zM523 306h14v54h-14zM428 554h25l-29 57h-15zM607 554h25l18 57h-14z" />
      <path fillRule="evenodd" d="M502 229h55l29 80H473Zm11 14-20 52h73l-20-52Z" />
    </g>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="122 227 774 386" className={className} role="img" aria-label="REF Furniture">
      <g fill="currentColor">
        <path d="M124 369h186q28 6 29 38v72q-3 42-50 44l72 83h-75l-73-83h-35v83h-54V468h155l6-6v-32l-6-6H124Z" />
        <path d="M697 369h197v55H751v44h75v55h-75v83h-54Z" />
      </g>
      <Lemari />
    </svg>
  );
}
