'use client';

// Ikon mengikuti data-theme lewat varian `dark:` sehingga tidak butuh state
export function ThemeToggle() {
  const ganti = () => {
    const root = document.documentElement;
    const tema = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = tema;
    try {
      localStorage.setItem('ref-theme', tema);
    } catch {
      // penyimpanan diblokir: tema tetap berganti untuk sesi ini
    }
  };
  return (
    <button type="button" onClick={ganti} aria-label="Ganti mode gelap atau terang" className="grid size-11 shrink-0 place-items-center hover:text-emas-teks">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden className="size-5">
        <path className="dark:hidden" d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500Z" />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
        </g>
      </svg>
    </button>
  );
}
