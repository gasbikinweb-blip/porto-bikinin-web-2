import Image from 'next/image';

// Logo asli dari foto pemilik (latar dihapus): tulisan WOODEN dengan tiga titik. Hitam untuk tema terang, krem untuk gelap.
export function Logo({ full = false }: { full?: boolean }) {
  if (full)
    return (
      <Image
        src="/brand/logo-light.png"
        alt="Wooden Furniture"
        width={656}
        height={142}
        className="h-auto w-full max-w-60"
      />
    );
  return (['dark', 'light'] as const).map((t) => (
    <Image
      key={t}
      src={`/brand/logo-${t}.png`}
      alt=""
      width={656}
      height={142}
      priority
      className={`h-auto w-[clamp(4.6rem,42vw,9.5rem)] ${t === 'dark' ? 'dark:hidden' : 'hidden dark:block'}`}
    />
  ));
}
