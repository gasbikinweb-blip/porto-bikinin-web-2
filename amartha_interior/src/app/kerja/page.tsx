import { JsonLd } from '@/components/JsonLd';
import { AlurSection, FaqSection, KontakSection } from '@/components/KerjaSections';
import { WorkshopSection } from '@/components/WorkshopSection';
import { faqs } from '@/data/amartha';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Cara Kerja & Kontak | Amartha Interior',
  `Dari konsultasi gratis, survey, gambar 3D, produksi di workshop Jombang, sampai dipasang di lokasi. WhatsApp ${siteConfig.waDisplay}.`,
  '/kerja/',
);

export default function Kerja() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <AlurSection />
      <WorkshopSection />
      <div className="h-20 sm:h-28" />
      <FaqSection />
      <KontakSection />
    </>
  );
}
