import { JsonLd } from '@/components/JsonLd';
import { AlurSection, FaqSection, KontakSection } from '@/components/PesanSections';
import { WorkshopSection } from '@/components/WorkshopSection';
import { faqs } from '@/data/katalog';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Cara Kerja & Kontak Kontraktor Tuban | Sigma Living',
  `Cara kerja Sigma Living: cerita kebutuhan, survei gratis, desain, dikerjakan, sampai jadi. WhatsApp ${siteConfig.waDisplay}.`,
  '/cara-kerja/',
);

export default function CaraKerja() {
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
