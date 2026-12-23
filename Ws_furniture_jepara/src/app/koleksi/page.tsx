import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { products } from '@/data/ws';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Koleksi Meja, Kursi, Dipan & Lemari Jati | WS Furniture Jepara',
  `Lihat ${products.length} model furniture WS Furniture Jepara: meja makan, kursi, dipan, lemari, bufet, meja TV, dan kursi lounger. Ukuran, bahan, dan warna bisa custom.`,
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
