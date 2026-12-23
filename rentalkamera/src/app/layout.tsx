import type { Metadata, Viewport } from 'next';
import { Barlow, Saira } from 'next/font/google';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { SiteHeader } from '@/components/SiteHeader';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';
import './globals.css';

// Judul: Saira (bentuknya seperti tulisan di badan lensa). Teks: Barlow, senada dengan daftar harga Re Rent.
const judul = Saira({ subsets: ['latin'], axes: ['wdth'], variable: '--font-judul' });
const teks = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-teks' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...metaHalaman({ title: 'Rental Kamera Kulon Progo mulai Rp35.000 | Re Rent', description: siteConfig.description, path: '/' }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f6f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1b24' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${judul.variable} ${teks.variable}`} suppressHydrationWarning>
      <head>
        {/* Sengaja sinkron agar tema terpasang sebelum halaman digambar; file kecil & lokal */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans antialiased">
        <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Lewati ke konten utama
        </a>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="konten" className="flex-1">{children}</main>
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
