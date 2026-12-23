import { Ajakan } from '@/components/Ajakan';
import { ProdukSection } from '@/components/ProdukSection';
import { products } from '@/data/mebel';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Koleksi Meja Suar, Set Meja Makan & Kursi | Mebel Jepara Indah',
  `Lihat ${products.length} model furniture Mebel Jepara Indah: meja kayu suar, set meja makan jati, kursi kafe, kursi bar, sofa, dan dipan. Ukuran, bahan, dan warna bisa disesuaikan.`,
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
