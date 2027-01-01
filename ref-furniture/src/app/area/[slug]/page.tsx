import Link from 'next/link';
import { Ajakan } from '@/components/Ajakan';
import { CatatanSection, KepalaHalaman, PilihanSection, TautanLain } from '@/components/BagianHalaman';
import { FaqSection } from '@/components/FaqSection';
import { GridProyek } from '@/components/GridProyek';
import { JsonLd } from '@/components/JsonLd';
import { Remah } from '@/components/Remah';
import { areas, hrefArea, proyekArea, tempatArea } from '@/data/area';
import { hrefLayanan, layanan } from '@/data/layanan';
import { metaHalaman } from '@/lib/meta';
import { faqLd, layananLd } from '@/lib/skema';

export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const cari = async ({ params }: Props) => {
  const { slug } = await params;
  return areas.find((a) => a.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const { title, description, slug } = await cari(props);
  return metaHalaman({ title, description, path: hrefArea(slug) });
}

export default async function HalamanArea(props: Props) {
  const a = await cari(props);
  const proyek = proyekArea(a);
  const tempat = tempatArea(a);
  const href = hrefArea(a.slug);
  const pesan = `Halo REF Furniture, saya di ${a.nama} dan ingin konsultasi interior custom. Boleh dibantu?`;
  // Layanan yang sudah pernah dikerjakan di daerah ini, terbanyak dulu
  const isi = layanan
    .map((l) => ({ ...l, n: proyek.filter((p) => p.category === l.kat).length }))
    .filter((l) => l.n > 0)
    .sort((x, y) => y.n - x.n);
  return (
    <>
      <Remah jejak={[{ nama: a.nama, href }]} />
      <JsonLd data={layananLd({ nama: `Kitchen set & interior custom di ${a.nama}`, deskripsi: a.description, href, foto: proyek[0]!.media[0]!.src, area: [a.nama] })} />
      <JsonLd data={faqLd(a.faqs)} />
      <KepalaHalaman label={`Area ${a.nama}`} h1={a.h1} pembuka={a.pembuka} foto={a.foto} pesan={pesan} jumlah={proyek.length} />
      <section id="koleksi" aria-labelledby="koleksi-judul" className="border-t border-line bg-surface">
        <div className="wrap py-20 sm:py-28">
          <h2 id="koleksi-judul" className="h-section max-w-3xl">{proyek.length} proyek kami di {a.nama}</h2>
          {tempat.length > 0 && <p className="mt-4 max-w-3xl leading-relaxed text-muted">Lokasinya antara lain {tempat.join(', ')}.</p>}
          <ul aria-label={`Layanan di ${a.nama}`} className="mt-6 flex flex-wrap gap-2">
            {isi.map((l) => (
              <li key={l.slug}>
                <Link href={hrefLayanan(l.slug)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 py-1.5 leading-tight font-semibold transition hover:border-accent hover:text-accent-text">
                  {l.nama} <span className="text-sm font-medium text-muted tabular-nums">{l.n}</span>
                </Link>
              </li>
            ))}
          </ul>
          <GridProyek slugs={proyek.map((p) => p.slug)} judul="h3" />
        </div>
      </section>
      <CatatanSection {...a.catatan}>
        <Link href="/kontak" className="mt-6 inline-flex min-h-13 items-center rounded-lg bg-accent px-5 py-2 text-lg leading-tight font-bold text-accent-ink transition hover:brightness-110">
          Lihat peta & cara pesan
        </Link>
      </CatatanSection>
      {a.contoh && <PilihanSection {...a.contoh} />}
      <div className="pt-20 sm:pt-28">
        <FaqSection judul={`Pertanyaan dari ${a.nama}`} isi={a.faqs} />
      </div>
      <TautanLain kecuali={href} />
      <Ajakan wa={pesan} />
    </>
  );
}
