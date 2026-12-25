import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { products } from '@/data/amartha';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Proyek Kitchen Set, Wardrobe & Interior Cafe | Amartha Interior',
  `${products.length} pekerjaan Amartha Interior di Jombang, Surabaya, Malang, Kediri, Nganjuk, dan Madura: kitchen set, wardrobe, backdrop TV, kantor, dan cafe.`,
  '/proyek/',
);

export default function Proyek() {
  return (
    <>
      <ProdukSection />
      <Ajakan />
    </>
  );
}
