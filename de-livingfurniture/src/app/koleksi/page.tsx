import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { products } from '@/data/delf';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Koleksi Set Meja Makan, Kursi, Bufet & Dipan | De Living Furniture',
  `Lihat ${products.length} model De Living Furniture: set meja makan, kursi kafe, bufet, meja TV, lemari, dipan, dan sofa. Desain, ukuran, dan warna bisa disesuaikan.`,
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
