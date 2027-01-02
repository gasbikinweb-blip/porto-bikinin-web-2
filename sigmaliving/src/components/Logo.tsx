import Image from 'next/image';

// Logo resmi dari video Instagram: lambang merah, tulisan hitam di tema terang dan emas di tema gelap.
export function Logo({ full = false }: { full?: boolean }) {
  if (full)
    return (
      <Image
        src="/brand/logo-light.png"
        alt="Sigma Living"
        width={1090}
        height={345}
        className="h-auto w-full max-w-52"
      />
    );
  return (['dark', 'light'] as const).map((t) => (
    <Image
      key={t}
      src={`/brand/logo-${t}.png`}
      alt=""
      width={1090}
      height={345}
      priority
      className={`h-auto w-[clamp(4.6rem,34vw,8.25rem)] ${t === 'dark' ? 'dark:hidden' : 'hidden dark:block'}`}
    />
  ));
}
