import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { Remah } from '@/components/Remah';
import { SorotanSection } from '@/components/SorotanSection';
import { products } from '@/data/ref';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman({
  title: 'Proyek Kitchen Set, Lemari, Pintu & Interior | REF Furniture',
  description: `Lihat ${products.length} proyek REF Furniture: kitchen set, lemari, kamar tidur, backdrop TV, pintu HPL, dan interior tempat usaha di Jogja, Purworejo, dan sekitarnya.`,
  path: '/proyek',
});

export default function Proyek() {
  return (
    <>
      <Remah jejak={[{ nama: 'Proyek', href: '/proyek' }]} />
      <ProdukSection />
      <SorotanSection />
      <Ajakan />
    </>
  );
}
