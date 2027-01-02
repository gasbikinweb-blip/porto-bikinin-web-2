import { Ajakan } from '@/components/Ajakan';
import { ProyekSection } from '@/components/ProyekSection';
import { proyek } from '@/data/katalog';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Proyek Bangunan & Interior di Tuban | Sigma Living',
  `${proyek.length} proyek Sigma Living: panel dinding, kitchen set, kamar, tempat usaha, rumah, kanopi, atap kaca, dan taman. Hasil jadi dan gambar desain ditandai terpisah.`,
  '/proyek/',
);

export default function Proyek() {
  return (
    <>
      <ProyekSection />
      <Ajakan />
    </>
  );
}
