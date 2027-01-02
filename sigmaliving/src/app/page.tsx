import { BandingSection } from '@/components/BandingSection';
import { HasilSection } from '@/components/HasilSection';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection } from '@/components/PesanSections';
import { ProyekModalHash } from '@/components/ProyekSection';
import { RakitRuang } from '@/components/RakitRuang';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { cariProyek, site } from '@/data/katalog';
import { siteConfig } from '@/lib/config';
import { ruangRakit } from '@/lib/rakit';

const asli = (slug: string) => {
  const p = cariProyek(slug);
  return { nama: p.name, foto: p.media[0]!.src };
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'GeneralContractor',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          logo: new URL('/brand/logo-dark.png', siteConfig.url).href,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tuban',
            addressRegion: 'Jawa Timur',
            addressCountry: 'ID',
          },
          areaServed: 'Tuban, Jawa Timur',
          sameAs: [site.instagram, site.threads],
        }}
      />
      <RakitRuang
        asli={{
          tv: asli(ruangRakit.tv.slug),
          kamar: asli(ruangRakit.kamar.slug),
          dapur: asli(ruangRakit.dapur.slug),
        }}
      />
      <HasilSection />
      <BandingSection />
      <TentangSection />
      <WorkshopSection />
      <div className="h-20 sm:h-28" />
      <KontakSection peta={false} />
      <ProyekModalHash />
    </>
  );
}
