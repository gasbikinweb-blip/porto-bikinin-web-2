import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { CheckIcon, GambarAlat } from '@/components/icons';
import { durasiJam, grup, items, rupiah, type Grup } from '@/data/rental';
import { siteConfig } from '@/lib/config';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman({
  title: 'Harga Sewa Kamera Kulon Progo: Canon, Fujifilm, Lensa, Tripod | Re Rent',
  description: 'Daftar harga sewa Canon 60D, 600D, 650D, 700D, 550D, Fujifilm X-A10, lensa, dan tripod di Kulon Progo untuk 6, 12, dan 24 jam.',
  path: '/kamera',
});

const urutan: Grup[] = ['bokeh', 'murah', 'lensa', 'tripod'];

export default function HalamanKamera() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'Harga sewa kamera Re Rent',
          url: new URL('/kamera', siteConfig.url).href,
          itemListElement: items.map((i) => ({
            '@type': 'Offer',
            name: `Sewa ${i.nama}`,
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            priceSpecification: durasiJam.map((jam, n) => ({ '@type': 'UnitPriceSpecification', price: i.harga[n], priceCurrency: 'IDR', unitText: `${jam} jam` })),
          })),
        }}
      />
      <div className="wrap grid items-center gap-x-14 gap-y-8 pt-12 pb-12 sm:pt-16 lebar:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
        <h1 className="h-section text-[clamp(1.9rem,1.1rem+3vw,3.6rem)]">Kamera dan harga sewa</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">Ketuk harganya untuk langsung booking dengan unit dan durasi itu.</p>
        <nav aria-label="Kelompok harga" className="mt-6 flex flex-wrap gap-2">
          {urutan.map((g) => (
            <a key={g} href={`#${g}`} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-line bg-surface px-4 font-semibold hover:border-muted">
              <span aria-hidden="true" className="size-3 rounded-full" style={{ background: grup[g].warna }} />
              {grup[g].nama}
            </a>
          ))}
        </nav>
        </div>
        <figure>
          <Image src="/foto/unit-kami.webp" alt="Enam kamera, empat lensa, dan tiga tripod milik Re Rent ditata di meja" width={1080} height={967} priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <figcaption className="mt-2 text-muted">Unit Re Rent. Lensa di foto daftar harga hanya contoh, yang Anda terima mengikuti nama paketnya.</figcaption>
        </figure>
      </div>

      {urutan.map((g) => {
        const info = grup[g];
        return (
          <section key={g} id={g} aria-labelledby={`judul-${g}`} className="border-t border-line even:bg-surface">
            <div className="wrap grid gap-x-14 gap-y-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <span aria-hidden="true" className="mb-4 block h-2 w-16 rounded-full" style={{ background: info.warna }} />
                <h2 id={`judul-${g}`} className="h-section">{info.nama}</h2>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">{info.kalimat}</p>
                {info.cocok && <p className="mt-4 max-w-md text-lg leading-relaxed"><strong>Cocok untuk:</strong> {info.cocok}.</p>}
                <h3 className="mt-6 font-bold">Yang Anda terima</h3>
                <ul className="mt-2 flex max-w-md flex-wrap gap-x-5 gap-y-1.5">
                  {info.isi.map((x) => (
                    <li key={x} className="flex items-center gap-2"><CheckIcon className="size-5 text-accent-text" />{x}</li>
                  ))}
                </ul>
              </div>
              <ul className="divide-y divide-line border-y border-line">
                {items.filter((i) => i.grup === g).map((i) => (
                  <li key={i.id} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 py-5 sm:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,19rem)] sm:gap-x-6">
                    <span className="grid aspect-[5/4] place-items-center rounded-lg bg-surface-2 p-2">
                      {i.kamera ? (
                        <Image src={`/unit/${i.kamera}.webp`} alt="" width={240} height={210} className="max-h-full w-auto max-w-full object-contain" />
                      ) : (
                        <GambarAlat id={i.id} className="size-full text-badan" />
                      )}
                    </span>
                    <h3 className="font-display text-[1.15rem] leading-snug font-bold">{i.nama}</h3>
                    <div className="col-span-2 grid gap-2 min-[280px]:grid-cols-3 sm:col-span-1">
                      {durasiJam.map((jam, n) => (
                        <Link
                          key={jam}
                          href={`/booking?unit=${i.id}&durasi=${jam}`}
                          aria-label={`Booking ${i.nama} ${jam} jam, ${rupiah(i.harga[n] ?? 0)}`}
                          className="flex min-h-15 flex-col items-center justify-center rounded-lg border border-line bg-background leading-tight transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
                        >
                          <span className="text-[0.95rem] opacity-80">{jam} jam</span>
                          <span className="font-bold tabular-nums">{rupiah(i.harga[n] ?? 0)}</span>
                        </Link>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
