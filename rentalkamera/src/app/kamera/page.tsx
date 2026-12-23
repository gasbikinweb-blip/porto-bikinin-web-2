import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Lingkar } from '@/components/Coretan';
import { GambarAlat, UnduhIcon } from '@/components/icons';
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
        <h1 className="h-section text-[clamp(1.75rem,1rem+2.7vw,3.3rem)]">Kamera dan harga sewa</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">Ketuk harganya untuk langsung booking dengan unit dan durasi itu. Lensa di foto satuan hanya contoh, yang Anda terima mengikuti nama paketnya.</p>
        <nav aria-label="Kelompok harga" className="mt-6 flex flex-wrap gap-2">
          {urutan.map((g) => (
            <a key={g} href={`#${g}`} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-line bg-surface px-4 font-bold hover:border-muted">
              <span aria-hidden="true" className="size-3 rounded-full" style={{ background: grup[g].warna }} />
              {grup[g].nama}
            </a>
          ))}
        </nav>
        <a href="/daftar-harga-re-rent.jpg" download="Daftar Harga Re Rent.jpg" className="tombol tombol-utama mt-6"><UnduhIcon className="size-5 shrink-0" />Unduh daftar harga</a>
        </div>
        <figure className="cetak mendarat rotate-[1.5deg]">
          <div className="relative">
            <Image src="/foto/unit-kami.webp" alt="Enam kamera, empat lensa, dan tiga tripod milik Re Rent ditata di meja" width={1080} height={967} priority sizes="(min-width: 1024px) 40vw, 100vw" className="w-full" />
            <Lingkar className="top-[48%] left-[30%] h-[18%] w-[18%] text-[#c2331a]" />
          </div>
          <figcaption className="spidol">yang cokelat itu X-A10</figcaption>
        </figure>
      </div>

      {(['bokeh', 'murah'] as const).map((g) => (
        <section key={g} id={g} aria-labelledby={`judul-${g}`} className="relative isolate overflow-hidden bg-[#16323a]">
          {/* Latar paket = hasil lensanya: blur untuk lensa fix, tajam untuk lensa kit */}
          <Image src={`/hero/latar-${g === 'bokeh' ? '1.8' : '11'}.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_35%]" />
          <div className="absolute inset-0 -z-10 bg-[#0a1f29]/65" />
          <div className="wrap grid gap-x-14 gap-y-8 py-14 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
            <div className="reveal text-white lg:sticky lg:top-28 lg:self-start">
              <Info g={g} />
            </div>
            <Daftar g={g} />
          </div>
        </section>
      ))}

      <div className="wrap grid items-start gap-x-14 gap-y-14 py-14 sm:py-24 lg:grid-cols-2">
        {(['lensa', 'tripod'] as const).map((g) => (
          <section key={g} id={g} aria-labelledby={`judul-${g}`} className="reveal grid gap-7">
            <Info g={g} />
            <Daftar g={g} rapat />
            {g === 'tripod' && <Unduh />}
          </section>
        ))}
      </div>
    </>
  );
}

/** Gambar daftar harga asli dari Re Rent, sama dengan yang dibagikan lewat WhatsApp */
function Unduh() {
  return (
    <div id="unduh" className="mt-6 grid items-center gap-x-8 gap-y-6 min-[480px]:grid-cols-[minmax(0,11rem)_minmax(0,1fr)]">
      <a href="/daftar-harga-re-rent.jpg" target="_blank" rel="noopener" className="cetak block max-w-60 -rotate-2 !pb-[0.7rem] transition-transform hover:rotate-0">
        <Image src="/foto/daftar-harga.webp" alt="Buka gambar daftar harga rental kamera Re Rent ukuran penuh" width={760} height={1075} className="w-full" />
      </a>
      <div>
        <h3 className="text-xl font-black">Simpan daftar harganya</h3>
        <p className="mt-2 text-lg leading-relaxed">Semua harga dan syarat sewa dalam satu gambar. Bisa dibuka lagi tanpa internet atau dikirim ke teman.</p>
        <a href="/daftar-harga-re-rent.jpg" download="Daftar Harga Re Rent.jpg" className="tombol tombol-garis mt-5"><UnduhIcon className="size-5 shrink-0" />Unduh gambar</a>
      </div>
    </div>
  );
}

function Info({ g }: { g: Grup }) {
  const info = grup[g];
  return (
    <div>
      <h2 id={`judul-${g}`} className="h-section">{info.nama}</h2>
      <p className="mt-3 max-w-md text-lg leading-relaxed">{info.kalimat}</p>
      {info.cocok && <p className="mt-4 max-w-md text-lg leading-relaxed"><strong>Cocok untuk:</strong> {info.cocok}.</p>}
      <p className="mt-4 max-w-md text-lg leading-relaxed"><strong>Yang Anda terima:</strong> {info.isi.join(', ').toLowerCase()}.</p>
    </div>
  );
}

function Daftar({ g, rapat }: { g: Grup; rapat?: boolean }) {
  return (
    <ul className={`grid bg-surface text-foreground ${rapat ? 'rounded-2xl border border-line px-4 sm:px-6' : 'rounded-2xl px-4 py-2 sm:px-8 sm:py-4'}`}>
      {items.filter((i) => i.grup === g).map((i) => (
        <li key={i.id} className={`reveal grid grid-cols-1 min-[300px]:grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-line py-5 not-last:border-b ${rapat ? '' : 'md:grid-cols-[8.5rem_minmax(0,1fr)_minmax(0,18.5rem)] md:gap-x-6'}`}>
          <span className={`grid place-items-center ${rapat ? 'h-16' : 'h-24 rounded-[40%_60%_55%_45%/55%_45%_55%_45%] dark:bg-surface-2'}`}>
            {i.kamera ? (
              <Image src={`/unit/${i.kamera}.webp`} alt="" width={280} height={245} className="max-h-24 w-auto max-w-full object-contain" />
            ) : (
              <GambarAlat id={i.id} className="size-full text-badan" />
            )}
          </span>
          <h3 className="text-[1.2rem] leading-snug font-black">{i.nama}</h3>
          <div className={`grid gap-2 min-[300px]:col-span-2 min-[280px]:grid-cols-3 ${rapat ? '' : 'md:col-span-1'}`}>
            {durasiJam.map((jam, n) => (
              <Link
                key={jam}
                href={`/booking?unit=${i.id}&durasi=${jam}`}
                aria-label={`Booking ${i.nama} ${jam} jam, ${rupiah(i.harga[n] ?? 0)}`}
                className="flex min-h-15 flex-col items-center justify-center rounded-xl bg-background leading-tight transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <span className="text-[0.95rem]">{jam} jam</span>
                <span className="font-black tabular-nums">{rupiah(i.harga[n] ?? 0)}</span>
              </Link>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
