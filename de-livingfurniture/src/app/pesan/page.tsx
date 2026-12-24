import { JsonLd } from '@/components/JsonLd';
import { AlurSection, FaqSection, KontakSection } from '@/components/PesanSections';
import { WorkshopSection } from '@/components/WorkshopSection';
import { faqs } from '@/data/delf';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Cara Pesan & Kontak | De Living Furniture',
  `Cara pesan furniture custom di De Living Furniture: pilih atau susun model, konsultasi gratis, dikerjakan di Jepara, dibungkus, lalu dikirim. WhatsApp ${siteConfig.waDisplay}.`,
  '/pesan/',
);

export default function Pesan() {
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
