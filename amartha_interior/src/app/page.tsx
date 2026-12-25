import { BandingSection } from '@/components/BandingSection';
import { HeroRuang } from '@/components/HeroRuang';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection, LayananSection } from '@/components/KerjaSections';
import { PilihanSection } from '@/components/PilihanSection';
import { ProyekModal } from '@/components/ProdukSection';
import { TentangSection } from '@/components/TentangSection';
import { site } from '@/data/amartha';
import { siteConfig } from '@/lib/config';

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HomeAndConstructionBusiness',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          ...(siteConfig.waNumber ? { telephone: `+${siteConfig.waNumber}` } : {}),
          email: siteConfig.email,
          image: new URL('/og.jpg', siteConfig.url).href,
          areaServed: ['Surabaya', 'Malang', 'Jombang', 'Kediri', 'Nganjuk', 'Pamekasan'],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. Raya Gudo No. 1',
            addressLocality: 'Jombang',
            addressRegion: 'Jawa Timur',
            addressCountry: 'ID',
          },
          openingHours: 'Mo-Sa 08:00-16:00',
          sameAs: [site.instagram],
        }}
      />
      <HeroRuang />
      <PilihanSection />
      <BandingSection />
      <TentangSection />
      <LayananSection />
      <KontakSection peta={false} />
      <ProyekModal />
    </>
  );
}
