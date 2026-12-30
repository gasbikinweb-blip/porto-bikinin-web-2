import Link from 'next/link';
import { Ajakan } from '@/components/Ajakan';
import { CatatanSection, KepalaHalaman, PilihanSection, TautanLain } from '@/components/BagianHalaman';
import { FaqSection } from '@/components/FaqSection';
import { GridProyek } from '@/components/GridProyek';
import { JsonLd } from '@/components/JsonLd';
import { Remah } from '@/components/Remah';
import { hrefLayanan, layanan, proyekLayanan } from '@/data/layanan';
import { metaHalaman } from '@/lib/meta';
import { faqLd, layananLd } from '@/lib/skema';

export const dynamicParams = false;
export const generateStaticParams = () => layanan.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const cari = async ({ params }: Props) => {
  const { slug } = await params;
  return layanan.find((l) => l.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const { title, description, slug } = await cari(props);
  return metaHalaman({ title, description, path: hrefLayanan(slug) });
}

export default async function HalamanLayanan(props: Props) {
  const l = await cari(props);
  const proyek = proyekLayanan(l);
  const href = hrefLayanan(l.slug);
  return (
    <>
      <Remah jejak={[{ nama: l.nama, href }]} />
      <JsonLd data={layananLd({ nama: l.nama, deskripsi: l.description, href, foto: proyek[0]!.media[0]!.src })} />
      <JsonLd data={faqLd(l.faqs)} />
      <KepalaHalaman label="Layanan" h1={l.h1} pembuka={l.pembuka} foto={l.foto} pesan={l.pesan} jumlah={proyek.length} />
      <PilihanSection {...l.pilihan} />
      <section id="koleksi" aria-labelledby="koleksi-judul" className="wrap py-20 sm:py-28">
        <h2 id="koleksi-judul" className="h-section max-w-3xl">{proyek.length} contoh {l.nama.charAt(0).toLowerCase() + l.nama.slice(1)}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">Klik salah satu untuk melihat semua fotonya. Ukuran, warna, bahan, dan modelnya bisa disesuaikan.</p>
        <GridProyek slugs={proyek.map((p) => p.slug)} judul="h3" />
      </section>
      <CatatanSection {...l.siapkan}>
        <p className="mt-4 max-w-md leading-relaxed text-muted">Tidak harus lengkap. Yang belum tahu bisa dibahas saat konsultasi atau survei.</p>
        <Link href="/kontak" className="mt-6 inline-flex min-h-13 items-center rounded-lg bg-accent px-5 py-2 text-lg leading-tight font-bold text-accent-ink transition hover:brightness-110">
          Kirim ukuran ruang
        </Link>
      </CatatanSection>
      <div className="pt-20 sm:pt-28">
        <FaqSection judul={`Tanya jawab ${l.nama === 'Pintu HPL' ? l.nama : l.nama.charAt(0).toLowerCase() + l.nama.slice(1)}`} isi={l.faqs} />
      </div>
      <TautanLain kecuali={href} />
      <Ajakan wa={l.pesan} />
    </>
  );
}
