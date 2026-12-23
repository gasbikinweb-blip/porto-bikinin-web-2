import { JsonLd } from '@/components/JsonLd';
import { AlurSection, FaqSection, KontakSection } from '@/components/PesanSections';
import { WorkshopSection } from '@/components/WorkshopSection';
import { faqs } from '@/data/mebel';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Cara Pesan & Kontak | Mebel Jepara Indah',
  `Cara pesan meja kayu suar dan furniture jati di Mebel Jepara Indah: pilih, order, DP, proses, pelunasan, lalu kirim. WhatsApp ${siteConfig.waDisplay}.`,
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
