import { Ajakan } from '@/components/Ajakan';
import { BandingSection } from '@/components/BandingSection';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { LayananSection } from '@/components/LayananSection';
import { ProdukSection } from '@/components/ProdukSection';
import { TentangSection } from '@/components/TentangSection';
import { site } from '@/data/ws';
import { siteConfig } from '@/lib/config';

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FurnitureStore',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          ...(siteConfig.waNumber ? { telephone: `+${siteConfig.waNumber}` } : {}),
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jepara',
            addressRegion: 'Jawa Tengah',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram, site.facebook, site.threads, site.shopee],
        }}
      />
      <Hero />
      <TentangSection />
      <ProdukSection ringkas />
      <LayananSection />
      <BandingSection />
      <Ajakan />
    </>
  );
}
