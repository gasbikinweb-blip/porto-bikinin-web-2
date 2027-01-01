import { Ajakan } from '@/components/Ajakan';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { Kutipan } from '@/components/Kutipan';
import { LayananSection } from '@/components/LayananSection';
import { LinkLama } from '@/components/LinkLama';
import { ProyekPilihan } from '@/components/ProyekPilihan';
import { TentangSection } from '@/components/TentangSection';
import { UsahaSection } from '@/components/UsahaSection';
import { WorkshopSection } from '@/components/WorkshopSection';
import { berandaLd } from '@/lib/skema';

export default function Home() {
  return (
    <>
      <LinkLama />
      <JsonLd data={berandaLd()} />
      <Hero />
      <TentangSection />
      <LayananSection />
      <ProyekPilihan />
      <UsahaSection />
      <WorkshopSection />
      <Kutipan />
      <Ajakan />
    </>
  );
}
