import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { siteConfig } from '@/lib/config';

/** Jejak halaman (Beranda / Proyek / ...) sekaligus data terstruktur untuk Google. Item terakhir = halaman ini. */
export function Remah({ jejak }: { jejak: { nama: string; href: string }[] }) {
  const semua = [{ nama: 'Beranda', href: '/' }, ...jejak];
  return (
    <nav aria-label="Jejak halaman" className="wrap pt-[calc(4.5rem+1.25rem)]">
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        {semua.map((j, i) => (
          <li key={j.href} className="flex min-w-0 items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < semua.length - 1 ? (
              <Link href={j.href} className="inline-flex min-h-11 items-center transition hover:text-foreground">{j.nama}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-foreground">{j.nama}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: semua.map((j, i) => ({ '@type': 'ListItem', position: i + 1, name: j.nama, item: new URL(j.href, siteConfig.url).href })),
        }}
      />
    </nav>
  );
}
