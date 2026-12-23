// Logo MJI (public/logo.svg, dibuat scripts/aset/logo.py) di atas lingkaran putih supaya terbaca di latar apa pun.
export function Logo({ full = false }: { full?: boolean }) {
  return (
    <span
      className={`flex items-center ${full ? 'gap-4 max-[319px]:flex-col max-[319px]:items-start' : 'gap-2.5'}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG kecil, tidak perlu dioptimalkan */}
      <img
        src="/logo.svg"
        alt=""
        width={1350}
        height={1350}
        className={`shrink-0 rounded-full bg-white ${full ? 'size-20 p-1.5 lg:max-xl:size-14' : 'size-11 p-0.5'}`}
      />
      <span
        className={`font-display leading-[1.05] ${full ? 'text-[clamp(1.15rem,9vw,1.7rem)] lg:text-[1.1rem] xl:text-[1.25rem] min-[1400px]:text-[1.6rem]' : 'text-[1.12rem] max-[299px]:sr-only'}`}
      >
        <span className="block whitespace-nowrap">Mebel Jepara</span>
        <span className="block">Indah</span>
      </span>
    </span>
  );
}
