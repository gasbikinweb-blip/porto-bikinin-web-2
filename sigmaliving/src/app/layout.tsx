import type { Metadata, Viewport } from 'next';
import { Sofia_Sans, Sofia_Sans_Semi_Condensed } from 'next/font/google';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { SiteHeader } from '@/components/SiteHeader';
import { siteConfig } from '@/lib/config';
import './globals.css';

// Sofia Sans: hurufnya serumpun dengan tulisan di logo Sigma Living; di-host sendiri saat build (tidak memanggil Google saat runtime).
const judul = Sofia_Sans_Semi_Condensed({ subsets: ['latin'], variable: '--font-judul' });
const isi = Sofia_Sans({ subsets: ['latin'], variable: '--font-isi' });

const title = 'Sigma Living | Kontraktor & Interior di Tuban, Jawa Timur';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.description,
  keywords: [
    'kontraktor Tuban',
    'interior Tuban',
    'jasa bangun rumah Tuban',
    'kitchen set Tuban',
    'plafon PVC Tuban',
    'kanopi kaca tempered',
    'wall panel custom',
    'interior Bojonegoro',
    'interior Lamongan',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: siteConfig.description,
    images: ['/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f1ee' },
    { media: '(prefers-color-scheme: dark)', color: '#150c0e' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${judul.variable} ${isi.variable}`} suppressHydrationWarning>
      <head>
        {/* Sengaja sinkron agar tema terpasang sebelum halaman digambar; file kecil & lokal */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Lewati ke konten utama
        </a>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="konten" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
        </div>
        <FloatingWhatsApp />
        <RevealObserver />
      </body>
    </html>
  );
}
