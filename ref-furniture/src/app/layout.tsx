import type { Metadata, Viewport } from 'next';
import { Zalando_Sans, Zalando_Sans_Expanded } from 'next/font/google';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { siteConfig } from '@/lib/config';
import './globals.css';

// Font ikut disimpan di website saat build, tidak memanggil Google saat dibuka
const lebar = Zalando_Sans_Expanded({ subsets: ['latin'], variable: '--font-lebar' });
const isi = Zalando_Sans({ subsets: ['latin'], variable: '--font-isi' });

const title = 'REF Furniture | Kitchen Set & Interior Custom Jogja, Purworejo';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: '%s | REF Furniture' },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1d1d1c' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${lebar.variable} ${isi.variable}`} suppressHydrationWarning>
      <head>
        {/* Sengaja sinkron agar tema terpasang sebelum halaman digambar */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="font-sans antialiased">
        <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-panel focus:p-3">
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="konten">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
