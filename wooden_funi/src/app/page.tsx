import { ContohSection } from '@/components/ContohSection';
import { DindingSection } from '@/components/DindingSection';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection } from '@/components/PesanSections';
import { KoleksiModal } from '@/components/ProdukSection';
import { Rancang } from '@/components/Rancang';
import { StudioKabinet } from '@/components/StudioKabinet';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { foto, site } from '@/data/katalog';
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
          telephone: `+${siteConfig.waNumber}`,
          logo: new URL('/brand/logo-dark.png', siteConfig.url).href,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jepara',
            addressRegion: 'Jawa Tengah',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram, site.threads],
        }}
      />
      <Rancang>
        <StudioKabinet cadangan={foto('laci-rotan-marmer').src} />
        <DindingSection />
      </Rancang>
      <ContohSection />
      <TentangSection />
      <WorkshopSection />
      <div className="h-20 sm:h-28" />
      <KontakSection peta={false} />
      <KoleksiModal />
    </>
  );
}
