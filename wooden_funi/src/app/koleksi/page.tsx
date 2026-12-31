import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { products } from '@/data/katalog';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Koleksi Set Meja Makan, Kabinet, Dipan & Sofa | Wooden Furniture',
  `Lihat ${products.length} model Wooden Furniture: set meja makan, kursi, kabinet, meja TV, dipan, sofa, dan meja tamu. Desain, ukuran, dan warna bisa disesuaikan.`,
  '/koleksi/',
);

export default function Koleksi() {
  return (
    <>
      <ProdukSection />
      <Ajakan />
    </>
  );
}
