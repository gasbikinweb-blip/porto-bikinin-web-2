import type { Metadata } from 'next';
import { Galeri } from '@/components/Galeri';
import { jumlahFoto, proyek } from '@/data/proyek';

export const metadata: Metadata = {
  title: 'Proyek',
  description: `${proyek.length} proyek REF Furniture: dapur, lemari, kamar tidur, backdrop TV, dan tempat usaha di Jogja, Purworejo, dan Magelang.`,
  alternates: { canonical: '/proyek' },
};

export default function HalamanProyek() {
  return (
    <div className="wadah py-12 lg:py-16">
      <h1>Proyek kami</h1>
      <p className="mt-4 mb-8 max-w-[56ch] text-lg text-redup">
        {jumlahFoto} foto dari {proyek.length} proyek. Pilih satu untuk melihat semua fotonya, lalu tanyakan lewat WhatsApp kalau mau yang serupa.
      </p>
      <Galeri />
    </div>
  );
}
