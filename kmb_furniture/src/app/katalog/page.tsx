import { ProductCatalog } from '@/components/ProductCatalog';
import { ProjectStories } from '@/components/ProjectStories';
import { SectionHeading } from '@/components/SectionHeading';
import { products } from '@/data/products';
import { stories } from '@/data/stories';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Katalog Sofa & Furniture',
  `${products.length} produk KMB Furniture Banyuwangi: sofa sudut dan selonjor, kursi teras, meja, bufet, lemari, dipan, cermin, dan interior.`,
  '/katalog/',
);

export default function KatalogPage() {
  return (
    <>
      <section
        aria-labelledby="judul-katalog"
        className="wrap pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3.5rem,8vw,7rem)]"
      >
        <SectionHeading
          as="h1"
          id="judul-katalog"
          title={`${products.length} furniture, bisa diubah`}
          description="Foto asli dari toko dan rumah pembeli. Ukuran, kain, dan warnanya bisa disesuaikan."
        />
        <div className="mt-8">
          <ProductCatalog />
        </div>
      </section>
      <section
        id="video"
        aria-labelledby="judul-video"
        className="scroll-mt-20 bg-surface py-[clamp(3.5rem,8vw,7rem)]"
      >
        <div className="wrap">
          <SectionHeading
            id="judul-video"
            title={`${stories.length} video dari toko dan workshop`}
            description="Tekan video untuk layar penuh, atau tombol suara untuk mendengarnya."
          />
          <div className="mt-7">
            <ProjectStories />
          </div>
        </div>
      </section>
    </>
  );
}
