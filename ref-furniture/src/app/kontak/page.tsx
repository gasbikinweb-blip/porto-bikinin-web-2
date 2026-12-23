import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { KontakSection } from '@/components/KontakSection';
import { ProsesSection } from '@/components/ProsesSection';
import { Remah } from '@/components/Remah';
import { faqs } from '@/data/ref';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman({
  title: 'Cara Pesan, Kontak & Lokasi Workshop | REF Furniture',
  description: 'Hubungi REF Furniture lewat WhatsApp 0857-2881-6703 atau datang ke workshop di Dadirejo, Bagelen, Purworejo. Konsultasi, survei, dan desain 3D gratis.',
  path: '/kontak',
});

export default function Kontak() {
  return (
    <>
      <Remah jejak={[{ nama: 'Cara pesan & kontak', href: '/kontak' }]} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <KontakSection />
      <ProsesSection />
      <FaqSection />
    </>
  );
}
