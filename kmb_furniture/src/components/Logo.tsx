import Image from 'next/image';

/**
 * Logo asli KMB Furniture, dipotong ke objeknya oleh scripts/kmb-assets/logo.py.
 * `penuh` = logo utuh dengan FURNITURE dan since 2023. Di kepala halaman kedua tulisan itu ditulis ulang di samping
 * gambarnya, karena di ukuran sekecil itu tulisan di dalam gambar tidak terbaca.
 */
export function Logo({ penuh = false }: { penuh?: boolean }) {
  if (!penuh)
    return (
      <span className="flex items-center gap-2.5 sm:gap-3">
        <Image
          src="/logo-kursi.webp"
          alt="KMB"
          width={429}
          height={355}
          priority
          className="logo-kepala h-12 w-auto sm:h-16"
        />
        <span className="leading-none max-[299px]:hidden">
          <span className="block text-[0.78rem] font-semibold tracking-[0.22em] uppercase sm:text-[0.9rem]">
            Furniture
          </span>
          <span className="mt-1.5 block text-[0.78rem] text-muted sm:text-[0.88rem]">
            since 2023
          </span>
        </span>
      </span>
    );
  return (
    <>
      <Image
        src="/logo.webp"
        alt="KMB Furniture, since 2023"
        width={429}
        height={523}
        className="logo-tua h-44 w-auto"
      />
      <Image
        src="/logo-terang.webp"
        alt="KMB Furniture, since 2023"
        width={429}
        height={523}
        className="logo-muda h-44 w-auto"
      />
    </>
  );
}
