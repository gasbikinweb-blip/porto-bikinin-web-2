import { AsliSection } from '@/components/AsliSection';
import { BandingSection } from '@/components/BandingSection';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection } from '@/components/PesanSections';
import { KoleksiModal } from '@/components/ProdukSection';
import { Rancang } from '@/components/Rancang';
import { RuangSection } from '@/components/RuangSection';
import { StudioMeja } from '@/components/StudioMeja';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { foto, site } from '@/data/mebel';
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
          logo: new URL('/logo.png', siteConfig.url).href,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'RW IV, Wonorejo',
            addressLocality: 'Kec. Jepara, Kabupaten Jepara',
            postalCode: '59452',
            addressRegion: 'Jawa Tengah',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram, site.facebook, site.threads],
        }}
      />
      <Rancang>
        <StudioMeja cadangan={foto('meja-suar-8-heroshima').src} />
        <RuangSection />
      </Rancang>
      <AsliSection />
      <TentangSection />
      <BandingSection />
      <WorkshopSection />
      <div className="h-20 sm:h-28" />
      <KontakSection peta={false} />
      <KoleksiModal />
    </>
  );
}
