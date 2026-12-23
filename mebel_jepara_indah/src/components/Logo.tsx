// Logo dari pemilik, dipotong scripts/aset/logo.py. Kotaknya sewarna dengan latar logo supaya emasnya terbaca di latar apa pun.
export function Logo({ full = false }: { full?: boolean }) {
  if (full)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- sudah WebP kecil
      <img
        src="/logo.webp"
        alt="Logo Mebel Jepara Indah Furniture"
        width={968}
        height={768}
        loading="lazy"
        className="h-auto w-full max-w-60 rounded-xl bg-[#f8eee1]"
      />
    );
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element -- sudah WebP kecil */}
      <img
        src="/logo-mji.webp"
        alt=""
        width={292}
        height={200}
        className="h-11 w-auto shrink-0 rounded-md bg-[#f8eee1]"
      />
      <span className="font-display text-[1.12rem] leading-[1.05] max-[329px]:sr-only">
        <span className="block whitespace-nowrap">Mebel Jepara</span>
        <span className="block">Indah</span>
      </span>
    </span>
  );
}
