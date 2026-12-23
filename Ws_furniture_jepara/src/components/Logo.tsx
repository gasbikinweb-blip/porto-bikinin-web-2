// Logo asli dari pemilik. Header: tanda WS + nama; full (footer): logo lingkaran utuh.
// File dibuat dari "assets Ws_furniture_jepara/Logo WS.jpg" oleh scripts/ws-assets/logo.py.
import Image from 'next/image';

export function Logo({ full = false }: { full?: boolean }) {
  if (full)
    return (
      <Image
        src="/logo.webp"
        alt="Logo WS Furniture Jepara"
        width={480}
        height={480}
        className="size-32 sm:size-36"
      />
    );
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <Image
        src="/logo-ws.webp"
        alt=""
        width={144}
        height={144}
        priority
        className="size-10 shrink-0 sm:size-12"
      />
      <span className="font-display text-[0.95rem] leading-[1.12] sm:text-[1.08rem]">
        <span className="block whitespace-nowrap">WS Furniture</span>
        <span className="block text-accent-text">Jepara</span>
      </span>
    </span>
  );
}
