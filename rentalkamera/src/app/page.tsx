import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { RakKamera } from '@/components/RakKamera';
import { hasil } from '@/data/rental';
import { siteConfig } from '@/lib/config';

const isiTas = [
  ['Body kamera', 'Canon atau Fujifilm'],
  ['Satu lensa', 'fix atau kit, sesuai paket'],
  ['Dua baterai', 'satu dipakai, satu cadangan'],
  ['Charger', 'untuk mengisi di jalan'],
  ['Kartu memori', 'langsung bisa memotret'],
  ['Tas kamera', 'aman dibawa naik motor'],
];

const langkah = [
  ['Isi form booking', 'Pilih kamera, tanggal, jam, dan durasi. Total harganya langsung terlihat.'],
  ['Kirim ke WhatsApp', 'Detailnya sudah tersusun rapi. Admin mengecek jadwal lalu membalas.'],
  ['Ambil di Nobon Cell', 'Bawa 2 identitas asli, isi formulir sewa, dan kamera siap dibawa.'],
];

export default function Beranda() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: siteConfig.name,
          alternateName: 'Nobon Cell Rental Kamera',
          description: siteConfig.description,
          url: siteConfig.url,
          image: new URL('/og.jpg', siteConfig.url).href,
          telephone: `+${siteConfig.waNumber}`,
          priceRange: 'Rp10.000 - Rp90.000',
          address: { '@type': 'PostalAddress', streetAddress: 'Nobon Cell, pojok perempatan Nagung, Bendungan', addressRegion: 'Daerah Istimewa Yogyakarta', addressLocality: 'Kulon Progo', addressCountry: 'ID' },
          geo: { '@type': 'GeoCoordinates', latitude: -7.8951994, longitude: 110.1528235 },
          sameAs: [siteConfig.instagram],
        }}
      />
      <Hero />

      <section className="bg-surface py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="h-section">Enam kamera, pilih durasinya</h2>
            <Link href="/kamera" className="flex min-h-11 items-center text-lg font-bold text-accent-text underline underline-offset-4">Harga lensa dan tripod</Link>
          </div>
          <div className="reveal"><RakKamera /></div>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 sm:py-24 lebar:grid-cols-2 lebar:gap-16">
        <div className="reveal relative">
          <Image src="/foto/isi-tas.webp" alt="Kamera, lensa, charger, dan tripod Re Rent yang ditata di meja" width={994} height={1033} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-square w-full rounded-xl object-cover" />
        </div>
        <div className="reveal">
          <h2 className="h-section">Satu tas, tinggal berangkat</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">Semua paket kamera sudah berisi ini. Tidak ada biaya tambahan untuk baterai atau memori.</p>
          <dl className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {isiTas.map(([a, b]) => (
              <div key={a} className="border-t border-line py-4">
                <dt className="font-display text-lg font-bold">{a}</dt>
                <dd className="text-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Rol film: selalu gelap di mode terang maupun gelap */}
      <section className="bg-ink py-16 text-[#e9f3f4] [--lubang:#e9f3f4] sm:py-24">
        <div className="wrap reveal mb-8">
          <h2 className="h-section">Dipotret dengan kamera yang sama</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#e9f3f4]/80">Hasil Fujifilm X-A10 dan Canon 700D, dua kamera yang bisa Anda sewa di sini. Geser untuk melihat semuanya.</p>
        </div>
        <div tabIndex={0} role="region" aria-label="Contoh hasil foto, bisa digeser" className="overflow-x-auto bg-black [scrollbar-color:#e9f3f4_#000]">
          <div className="w-max">
            <div aria-hidden="true" className="perforasi mt-2" />
            <ul className="flex gap-3 px-3 py-2">
              {hasil.map((h, n) => (
                <li key={h.src} className="w-[min(68vw,18rem)]">
                  <Image src={h.src} alt={h.alt} width={h.w} height={h.h} sizes="18rem" className="aspect-[3/4] w-full object-cover" />
                  <p className="flex justify-between gap-3 pt-2 text-[0.95rem] text-[#f5c98a]">
                    <span>{h.kamera}<span className="block text-[#e9f3f4]/75">Foto: {h.oleh}</span></span>
                    <span aria-hidden="true" className="font-display tabular-nums">{n + 1}A</span>
                  </p>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="perforasi mb-2" />
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="h-section reveal">Dari form sampai kamera di tangan</h2>
        <ol data-stagger className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {langkah.map(([a, b], n) => (
            <li key={a} className="reveal border-t-[6px] border-badan pt-5">
              <h3 className="font-display text-xl font-bold">{n + 1}. {a}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface">
        <div className="wrap grid items-center gap-10 py-16 sm:py-24 lebar:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lebar:gap-16">
          <div className="reveal">
            <h2 className="h-section">Cari papan Nobon Cell</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">Kamera diambil dan dikembalikan di sini: pojok perempatan Nagung, Bendungan, Kulon Progo.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/booking" className="tombol tombol-utama">Booking kamera</Link>
              <a href={siteConfig.rute} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis">Buka rute di Maps<span className="sr-only"> (tab baru)</span></a>
            </div>
          </div>
          <Image src="/foto/toko.webp" alt="Tampak depan Nobon Cell dengan papan nama bertulisan ungu dan banner rental kamera" width={1045} height={1033} sizes="(min-width: 1024px) 50vw, 100vw" className="reveal aspect-[5/4] w-full rounded-xl object-cover object-bottom" />
        </div>
      </section>
    </>
  );
}
