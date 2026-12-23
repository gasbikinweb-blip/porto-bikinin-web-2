import { AturUkuran } from '@/components/AturUkuran';
import { BandingSection } from '@/components/BandingSection';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection } from '@/components/PesanSections';
import { PenggarisSection } from '@/components/PenggarisSection';
import { KoleksiModal } from '@/components/ProdukSection';
import { TentangSection } from '@/components/TentangSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { foto, products, site } from '@/data/ws';
import { siteConfig } from '@/lib/config';

// Model asli yang menjadi ukuran awal di gambar kerja
const contoh = Object.fromEntries(
  ['meja-makan-220-tebal', 'bufet-150', 'dipan-180', 'lemari-sepatu'].map((slug) => [
    slug,
    { nama: products.find((p) => p.slug === slug)!.name, foto: foto(slug).thumb },
  ]),
);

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
            addressLocality: 'Jepara',
            addressRegion: 'Jawa Tengah',
            addressCountry: 'ID',
          },
          sameAs: [site.instagram, site.facebook, site.threads, site.shopee],
        }}
      />
      <AturUkuran contoh={contoh} />
      <PenggarisSection />
      <TentangSection />
      <WorkshopSection />
      <BandingSection />
      <div className="h-20 sm:h-28" />
      <KontakSection peta={false} />
      <KoleksiModal />
    </>
  );
}
