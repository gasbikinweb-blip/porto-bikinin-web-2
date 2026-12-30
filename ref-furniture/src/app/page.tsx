import { Ajakan } from '@/components/Ajakan';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { Kutipan } from '@/components/Kutipan';
import { LayananSection } from '@/components/LayananSection';
import { LinkLama } from '@/components/LinkLama';
import { ProyekPilihan } from '@/components/ProyekPilihan';
import { TentangSection } from '@/components/TentangSection';
import { UsahaSection } from '@/components/UsahaSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { areas } from '@/data/area';
import { site } from '@/data/ref';
import { siteConfig } from '@/lib/config';

export default function Home() {
  return (
    <>
      <LinkLama />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FurnitureStore',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: { '@type': 'PostalAddress', streetAddress: 'Jl. Pletuk, Dusun I, Dadirejo, Kec. Bagelen', addressLocality: 'Kabupaten Purworejo', addressRegion: 'Jawa Tengah', postalCode: '54174', addressCountry: 'ID' },
          areaServed: areas.map((a) => a.nama),
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Hero />
      <TentangSection />
      <LayananSection />
      <ProyekPilihan />
      <UsahaSection />
      <WorkshopSection />
      <Kutipan />
      <Ajakan />
    </>
  );
}
