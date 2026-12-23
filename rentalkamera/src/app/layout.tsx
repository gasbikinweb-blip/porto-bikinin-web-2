import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { TeksturSpidol } from '@/components/Coretan';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { SiteHeader } from '@/components/SiteHeader';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';
import './globals.css';

// Judul: Dela Gothic One, gaya poster kamera Jepang (Canon & Fujifilm). Teks: Zen Kaku Gothic New.
// Covered By Your Grace hanya untuk coretan spidol di atas foto.
// Filenya disimpan sendiri, huruf latin saja: lewat next/font/google, ratusan potongan huruf Jepang ikut di-preload.
const judul = localFont({ src: '../fonts/dela-gothic-one.woff2', weight: '400', variable: '--font-judul' });
const teks = localFont({
  src: [
    { path: '../fonts/zen-kaku-400.woff2', weight: '400' },
    { path: '../fonts/zen-kaku-500.woff2', weight: '500' },
    { path: '../fonts/zen-kaku-700.woff2', weight: '700' },
    { path: '../fonts/zen-kaku-900.woff2', weight: '900' },
  ],
  variable: '--font-teks',
});
const tangan = localFont({ src: '../fonts/covered-by-your-grace.woff2', weight: '400', variable: '--font-tangan', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...metaHalaman({ title: 'Rental Kamera Kulon Progo mulai Rp35.000 | Re Rent', description: siteConfig.description, path: '/' }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#edf4f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1b24' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${judul.variable} ${teks.variable} ${tangan.variable}`} suppressHydrationWarning>
      <head>
        {/* Sengaja sinkron agar tema terpasang sebelum halaman digambar; file kecil & lokal */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans antialiased">
        <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Lewati ke konten utama
        </a>
        <TeksturSpidol />
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="konten" className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
        </div>
        <RevealObserver />
        {siteConfig.cfAnalyticsToken && (
          <script type="module" defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: siteConfig.cfAnalyticsToken })} />
        )}
      </body>
    </html>
  );
}
