'use client';

// Header satu halaman: transparan di atas banner, berlatar setelah di-scroll; menu HP berupa panel.
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { navLinks } from '@/data/beranda';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Transparan di atas banner, muncul latar setelah di-scroll
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const solid = scrolled || open;

  // Navbar aktif: section yang sedang berada di tengah layar
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    // Di atas section pertama (hero) tidak ada yang aktif
    const onScroll = () => {
      const first = els[0];
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5) setActive('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      data-clear={solid ? undefined : ''}
      className={`fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${solid ? 'border-line bg-background/85 shadow-sm shadow-black/5 backdrop-blur-md' : 'border-transparent bg-transparent'}`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-2 sm:gap-4">
        <a
          href="#beranda"
          className="flex min-h-11 items-center"
          aria-label="Beranda Studio, ke atas"
        >
          <Logo
            light={!solid}
            className="h-7 sm:h-8 [&_.leading-none]:hidden min-[330px]:[&_.leading-none]:block"
          />
        </a>
        <nav aria-label="Menu utama" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? 'location' : undefined}
                  className="relative flex min-h-11 items-center px-3 text-[0.95rem] font-medium text-muted transition-colors after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 aria-[current=location]:font-semibold aria-[current=location]:text-foreground aria-[current=location]:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition hover:brightness-105 sm:inline-flex"
          >
            Konsultasi
            <span className="sr-only"> lewat {kontak.name} (tab baru)</span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-hp"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line xl:hidden"
          >
            <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="menu-hp"
        aria-label="Menu HP"
        hidden={!open}
        className="border-t border-line xl:hidden"
      >
        <ul className="wrap py-2">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.href ? 'location' : undefined}
                className="flex min-h-13 items-center gap-4 border-b border-line font-display text-lg font-semibold aria-[current=location]:text-accent-text"
              >
                <span className="w-6 text-xs font-medium text-muted">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center rounded-full bg-accent font-semibold text-accent-ink"
            >
              Hubungi kami via {kontak.name}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
