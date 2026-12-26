// Halaman share per produk: /p/<slug>/. Isinya meta Open Graph supaya link di WhatsApp tampil sebagai kartu bergambar,
// lalu pengunjung langsung diarahkan ke pop-up produknya di Katalog.
import type { Metadata } from 'next';
import { getCategory, products } from '@/data/products';
import { siteConfig } from '@/lib/config';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

const cari = async ({ params }: Props) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await cari(props);
  const title = `${p.name} | ${siteConfig.name}`;
  const description = `${p.text} ${getCategory(p.category).name} dari KMB Furniture Banyuwangi.`;
  const url = `/p/${p.slug}/`;
  const image = `/og/${p.slug}.jpg`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'id_ID',
      images: [{ url: image, width: 1200, height: 630, type: 'image/jpeg', alt: p.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function ProdukShare(props: Props) {
  const p = await cari(props);
  const tujuan = `/katalog/#produk-${p.slug}`;
  return (
    <div className="wrap grid flex-1 place-content-center py-24 text-center">
      <meta httpEquiv="refresh" content={`0;url=${tujuan}`} />
      <h1 className="font-serif text-3xl font-semibold">{p.name}</h1>
      <a
        href={tujuan}
        className="mt-4 inline-flex min-h-11 items-center justify-center font-semibold text-accent-strong underline"
      >
        Lihat produk
      </a>
    </div>
  );
}
