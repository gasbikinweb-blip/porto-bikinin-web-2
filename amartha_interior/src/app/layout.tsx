import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk } from 'next/font/google';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { SiteHeader } from '@/components/SiteHeader';
import { Watermark } from '@/components/Watermark';
import { siteConfig } from '@/lib/config';
import './globals.css';

// Satu keluarga font: Hanken Grotesk (variable), di-host sendiri saat build (tidak memanggil Google saat runtime).
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });

const title = 'Amartha Interior | Kitchen Set & Interior Custom Jawa Timur';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.description,
  keywords: [
    'interior Jombang',
    'kitchen set Surabaya',
    'kitchen set Malang',
    'interior Kediri',
    'wardrobe custom',
    'backdrop TV',
    'interior cafe',
    'amartha interior',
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
    { media: '(prefers-color-scheme: light)', color: '#f4f6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#111512' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${hanken.variable}`} suppressHydrationWarning>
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
        <Watermark />
      </body>
    </html>
  );
}
