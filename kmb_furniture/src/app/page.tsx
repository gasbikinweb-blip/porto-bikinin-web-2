import {
  AjakanSection,
  BengkelSection,
  KirimSection,
  PilihanSection,
  ReparasiSection,
} from '@/components/BerandaSections';
import { HeroFoto } from '@/components/HeroFoto';
import { HeroRancang } from '@/components/HeroRancang';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/config';

export default function BerandaPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FurnitureStore',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          image: `${siteConfig.url}/og.jpg`,
          telephone: `+${siteConfig.waNumber}`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. Ikan Paus, Karangrejo RT 01/RW 03',
            addressLocality: 'Banyuwangi',
            addressRegion: 'Jawa Timur',
            addressCountry: 'ID',
          },
          sameAs: [siteConfig.instagram, siteConfig.threads],
        }}
      />
      <HeroFoto />
      <HeroRancang />
      <PilihanSection />
      <ReparasiSection />
      <BengkelSection />
      <KirimSection />
      <AjakanSection />
    </>
  );
}
