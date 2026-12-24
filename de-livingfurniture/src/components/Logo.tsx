import Image from 'next/image';

// Logo asli dari pemilik (latar dihapus): monogram DLF dengan titik emas. Hitam untuk tema terang, krem untuk gelap.
export function Logo({ full = false }: { full?: boolean }) {
  if (full)
    return (
      <Image
        src="/brand/logo-light.png"
        alt="De Living Furniture, ready for your project"
        width={549}
        height={247}
        className="h-auto w-full max-w-60"
      />
    );
  return (
    <span className="flex items-center gap-3">
      {(['dark', 'light'] as const).map((t) => (
        <Image
          key={t}
          src={`/brand/mark-${t}.png`}
          alt=""
          width={661}
          height={173}
          priority
          className={`h-7 w-auto max-[219px]:h-5 sm:h-8 ${t === 'dark' ? 'dark:hidden' : 'hidden dark:block'}`}
        />
      ))}
      <span className="border-l border-line pl-3 text-[0.92rem] leading-tight font-semibold max-[359px]:sr-only">
        <span className="block whitespace-nowrap">De Living</span>
        <span className="block">Furniture</span>
      </span>
    </span>
  );
}
