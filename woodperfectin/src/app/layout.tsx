import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { SiteHeader } from '@/components/SiteHeader';
import { siteConfig } from '@/lib/config';
import './globals.css';

// Font di-host sendiri saat build (tidak memanggil Google saat runtime)
const heading = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
});
const body = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

const title = 'Woodperfectin | Build Interior & Furniture Custom Surabaya, Madura, Jakarta';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.description,
  keywords: ['woodperfectin', 'interior surabaya', 'interior madura', 'kitchen set surabaya', 'wardrobe custom', 'interior kamar tidur', 'kamar anak', 'interior kafe', 'furniture custom', 'interior jakarta'],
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
  twitter: { card: 'summary_large_image', title, description: siteConfig.description, images: ['/og.jpg'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1510' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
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
