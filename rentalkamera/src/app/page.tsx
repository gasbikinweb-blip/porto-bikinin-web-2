import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Lingkar } from '@/components/Coretan';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { CheckIcon } from '@/components/icons';
import { RakKamera } from '@/components/RakKamera';
import { hasil, items, rupiah } from '@/data/rental';
import { siteConfig } from '@/lib/config';

const isiTas = [
  ['Body kamera', 'Canon atau Fujifilm'],
  ['Satu lensa', 'fix atau kit, sesuai paket'],
  ['Dua baterai', 'satu dipakai, satu cadangan'],
  ['Charger', 'untuk mengisi di jalan'],
  ['Kartu memori', 'langsung bisa memotret'],
  ['Tas kamera', 'aman dibawa naik motor'],
];

const contoh = items.find((i) => i.id === 'bokeh-700d')!;

const giliran = (i: number) => ({ '--i': i }) as CSSProperties;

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

      {/* Rak kamera: kuning dari logo, sama di mode terang dan gelap */}
      <section className="terang bg-[#f0c33f] py-16 text-foreground sm:py-24">
        <div className="wrap">
          <div className="reveal mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="h-section">Enam kamera, pilih durasinya</h2>
            <Link href="/kamera" className="flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4">Harga lensa dan tripod</Link>
          </div>
          <RakKamera />
        </div>
      </section>

      <section className="adegan wrap grid items-center gap-12 py-16 sm:py-24 lebar:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lebar:gap-20">
        <figure className="cetak a-lempar -rotate-2">
          <div className="relative">
            <Image src="/foto/isi-tas.webp" alt="Kamera, lensa, charger, dan tripod Re Rent yang ditata di meja" width={994} height={1033} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full" />
            <Lingkar className="top-[59%] left-[23%] h-[21%] w-[20%] text-[#c2331a]" />
            <Lingkar className="top-[63%] left-[38%] h-[29%] w-[27%] text-[#c2331a]" />
            <span aria-hidden="true" className="a-tulis spidol absolute top-[80%] left-[15%] -rotate-3 text-[clamp(1.1rem,4.6vw,2rem)] text-[#a92a13]">charger</span>
            <span aria-hidden="true" style={giliran(5)} className="a-tulis spidol absolute top-[93%] left-[37%] rotate-1 text-[clamp(1.1rem,4.6vw,2rem)] text-[#a92a13]">kamera + lensa</span>
          </div>
          <figcaption className="spidol">tripod disewa terpisah ya</figcaption>
        </figure>
        <div>
          <h2 className="a-naik h-section">Satu tas, tinggal berangkat</h2>
          <p className="a-naik mt-4 max-w-lg text-lg leading-relaxed text-muted">Semua paket kamera sudah berisi ini. Tidak ada biaya tambahan untuk baterai atau memori.</p>
          <ul className="mt-7 grid gap-3">
            {isiTas.map(([a, b], n) => (
              <li key={a} style={giliran(n + 3)} className="a-naik flex items-start gap-3 text-lg leading-snug">
                <CheckIcon className="mt-0.5 size-6 shrink-0 text-accent-text" />
                <span><strong>{a}</strong> <span className="text-muted">{b}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lembar contact sheet: selalu gelap di mode terang maupun gelap */}
      <section className="overflow-clip bg-ink py-16 text-[#e9f3f4] [--lubang:#e9f3f4] sm:py-24">
        <div className="reveal wrap mb-10">
          <h2 className="h-section">Dipotret dengan kamera yang sama</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#e9f3f4]/80">Dua strip ini hasil Fujifilm X-A10 dan Canon 700D, dua kamera yang bisa Anda sewa di sini.</p>
        </div>
        <div tabIndex={0} role="region" aria-label="Contoh hasil foto" className="adegan -mx-3 overflow-x-auto lg:overflow-visible py-5 [scrollbar-color:#e9f3f4_transparent]">
          <div className="mx-auto grid w-max gap-4 px-6 lg:w-[min(100%,88rem)] lg:-rotate-[1.5deg]">
            {hasil.map((strip, s) => (
              <div key={strip.kamera} className={`film bg-black ${s ? 'film-balik' : ''}`}>
                <div aria-hidden="true" className="perforasi mt-1.5" />
                <ul className="grid grid-cols-5 gap-2.5 px-2.5">
                  {strip.foto.map(([src, alt], n) => (
                    <li key={src} style={giliran(n + s * 2)} className="relative w-[46vw] max-w-52 lg:w-auto lg:max-w-none">
                      <Image src={src} alt={alt} width={800} height={1067} sizes="(min-width: 1024px) 18vw, 13rem" className="a-cuci aspect-[3/4] w-full object-cover" />
                      <span aria-hidden="true" className="absolute top-full left-1 text-[0.8rem] font-bold text-[#f5c98a] tabular-nums">{n + 1 + s * 5}A</span>
                      {n === (s ? 1 : 0) && <Lingkar className="-top-[4%] -left-[5%] z-10 h-[108%] w-[110%] text-[#ffd23f]" />}
                    </li>
                  ))}
                </ul>
                <p className="flex items-center gap-x-6 px-3.5 pt-6 text-[#f5c98a]">
                  <span className="text-[0.95rem] font-bold">{strip.kamera}</span>
                  <span className="spidol text-[#ffd23f]">foto: {strip.oleh}</span>
                </p>
                <div aria-hidden="true" className="perforasi mb-1.5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap overflow-x-clip py-16 sm:py-24">
        <h2 className="reveal h-section max-w-3xl">Dari form sampai kamera di tangan</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.25fr)] xl:gap-x-14">
          <li className="adegan">
            <Nomor n={1} judul="Isi form booking" />
            <p className="mt-2 text-lg leading-relaxed text-muted">Totalnya langsung terlihat.</p>
            <div className="a-cetak nota mt-6 rotate-[-1.5deg] px-5 pt-5 text-lg drop-shadow-md">
              <p className="font-black">{contoh.nama}</p>
              <p className="mt-2 flex justify-between gap-3"><span>12 jam</span><span className="tabular-nums">{rupiah(contoh.harga[1])}</span></p>
              <p className="mt-3 flex justify-between gap-3 border-t-2 border-dashed border-current/40 pt-3 font-black"><span>Total</span><span className="tabular-nums">{rupiah(contoh.harga[1])}</span></p>
            </div>
          </li>
          <li className="adegan md:mt-14">
            <Nomor n={2} judul="Kirim ke WhatsApp" />
            <p className="mt-2 text-lg leading-relaxed text-muted">Pesannya sudah tersusun, admin tinggal cek jadwal.</p>
            <div className="a-balon mt-6 rounded-2xl rounded-tr-sm bg-[#d5f5cd] px-5 py-4 leading-relaxed text-[#12301c] shadow-md">
              <p>Halo Re Rent, saya mau booking:</p>
              <p className="mt-2">Kamera: {contoh.nama}<br />Ambil: Sabtu, 09.00 WIB<br />Durasi: 12 jam<br />Kembali: Sabtu, 21.00 WIB</p>
              <p className="mt-2">Apakah unitnya tersedia?</p>
            </div>
            <p className="mt-3 text-muted">Contoh pesan</p>
          </li>
          <li className="adegan md:mt-28">
            <Nomor n={3} judul="Ambil di Nobon Cell" />
            <p className="mt-2 text-lg leading-relaxed text-muted">Bawa 2 identitas asli ke pojok perempatan Nagung, Bendungan.</p>
            <figure className="a-lempar cetak mt-6 rotate-2">
              <Image src="/foto/toko.webp" alt="Tampak depan Nobon Cell dengan papan nama bertulisan ungu dan banner rental kamera" width={1045} height={1033} sizes="(min-width: 768px) 36vw, 100vw" className="aspect-[5/4] w-full object-cover object-bottom" />
              <figcaption className="a-tulis spidol">cari papan yang ini</figcaption>
            </figure>
          </li>
        </ol>
        <div className="reveal mt-14 flex flex-wrap gap-3">
          <Link href="/booking" className="tombol tombol-utama text-lg">Booking kamera</Link>
          <a href={siteConfig.rute} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis">Buka rute di Maps<span className="sr-only"> (tab baru)</span></a>
        </div>
      </section>
    </>
  );
}

function Nomor({ n, judul }: { n: number; judul: string }) {
  return (
    <h3 className="a-naik flex items-center gap-4 text-xl leading-tight font-black">
      <span className="spidol relative grid size-12 shrink-0 place-items-center !text-[2rem] text-accent-text">
        {n}
        <Lingkar className="inset-0 size-full" />
      </span>
      {judul}
    </h3>
  );
}
