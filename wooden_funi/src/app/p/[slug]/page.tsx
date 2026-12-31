// Halaman share per model: /p/<slug>/. Isinya meta Open Graph (judul, ringkasan, foto model) supaya link yang dikirim
// lewat WhatsApp tampil sebagai kartu bergambar. Pengunjung langsung diarahkan ke pop-up koleksi di halaman Koleksi.
import type { Metadata } from 'next';
import { products } from '@/data/katalog';
import { siteConfig } from '@/lib/config';

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug)!;
};
const summary = (text: string) =>
  text.length > 150 ? `${text.slice(0, 147).replace(/\s+\S*$/, '')}…` : text;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = await find(params);
  const title = `${p.name} | ${siteConfig.name}`;
  const description = summary(p.text);
  const image = {
    url: `/og/koleksi/${p.slug}.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: p.name,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/p/${p.slug}/` },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `/p/${p.slug}/`,
      siteName: siteConfig.name,
      locale: 'id_ID',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function KoleksiShare({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find(params);
  const target = `/koleksi/#koleksi-${p.slug}`;
  return (
    <main className="wrap grid min-h-dvh place-content-center py-20 text-center">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <p className="eyebrow">{siteConfig.name}</p>
      <h1 className="mt-3 font-display text-4xl">{p.name}</h1>
      <a
        href={target}
        className="mt-6 inline-flex min-h-11 items-center justify-center font-semibold text-accent-text underline"
      >
        Lihat koleksi
      </a>
    </main>
  );
}
