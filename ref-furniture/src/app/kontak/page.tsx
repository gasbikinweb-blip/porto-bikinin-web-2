import type { Metadata } from 'next';
import Image from 'next/image';
import { IkonInstagram, IkonPeta, IkonWa } from '@/components/icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, pesanUmum } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Tentang & Kontak',
  description: 'Workshop REF Furniture ada di barat bandara YIA, Kulon Progo. Lihat cara pesan, wilayah layanan, dan nomor WhatsApp kami.',
  alternates: { canonical: '/kontak' },
};

// Urutan mengikuti caption: menyampaikan kebutuhan, proses desain, proses produksi
const langkah = [
  ['Ceritakan kebutuhanmu', 'Kirim foto ruang, ukuran, dan contoh yang kamu suka lewat WhatsApp. Survei ke lokasi gratis.'],
  ['Kami buatkan desain 3D', 'Pilih warna, bahan, dan susunan isinya sesuai anggaran. Desainnya juga gratis.'],
  ['Kami buat dan pasang', 'Produksi dikerjakan di workshop kami di Kulon Progo, lalu dipasang di tempatmu.'],
];
const tanya = [
  ['Apakah bisa untuk dapur atau kamar kecil?', 'Bisa. Kami pernah membuat dapur segaris sepanjang 1,8 m dan 2 m. Ukurannya mengikuti ruang yang ada.'],
  ['Bahan apa yang dipakai?', 'Antara lain multiplek dan PVC board, dengan lapisan HPL. Untuk dapur yang sering basah, PVC board lebih tahan air.'],
  ['Apakah menerima proyek kost, toko, atau kantor?', 'Ya. Kami sudah mengerjakan kamar kost, kedai, barbershop, toko kacamata, butik, dan kantor pelayanan desa.'],
  ['Berapa harganya?', 'Tergantung ukuran, bahan, dan isinya. Kirim ukuran ruang lewat WhatsApp untuk minta perkiraan.'],
];
const luar = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Kontak() {
  return (
    <>
      <section className="rangka border-b-[3px] border-nat lg:grid-cols-[1.25fr_1fr_1fr]">
        <div className="flex flex-col justify-center gap-6 px-[clamp(0.75rem,4vw,2.5rem)] py-12 lg:py-20">
          <h1>Dibuat di workshop sendiri</h1>
          <p className="max-w-[50ch] text-lg text-redup">
            REF Furniture, atau REF Interior, mengerjakan furnitur dan interior custom dari Kulon Progo. Setiap kabinet dirakit di workshop kami sebelum dibawa ke rumah atau tempat usahamu.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={buildWhatsAppLink(pesanUmum)} {...luar} className="tombol tombol-emas"><IkonWa /> {siteConfig.waDisplay}</a>
            <a href={siteConfig.instagram} {...luar} className="tombol tombol-garis"><IkonInstagram /> Instagram</a>
          </div>
        </div>
        <div className="foto aspect-square lg:aspect-auto lg:min-h-[30rem]"><Image src="/workshop/papan.webp" alt="Papan nama Workshop REF Interior di depan bangunan workshop" fill priority sizes="(min-width: 64rem) 30vw, 100vw" /></div>
        <div className="foto aspect-square lg:aspect-auto lg:min-h-[30rem]"><Image src="/workshop/rangka.webp" alt="Rangka kabinet yang sedang dirakit di workshop" fill loading="eager" sizes="(min-width: 64rem) 30vw, 100vw" /></div>
      </section>

      <section className="wadah py-16 lg:py-24">
        <h2>Cara pesan</h2>
        <ol className="rangka mt-8 border-[3px] border-nat md:grid-cols-3">
          {langkah.map(([judul, teks], i) => (
            <li key={judul} className="p-6 lg:p-8">
              <span className="font-judul text-4xl font-bold text-emas-teks">{i + 1}</span>
              <h3 className="mt-5">{judul}</h3>
              <p className="mt-2 text-redup">{teks}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="lokasi" className="bg-panel-2 py-16 lg:py-24">
        <div className="wadah grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2>Lokasi workshop</h2>
            <p className="mt-4 text-lg">Barat bandara YIA, Kulon Progo, Yogyakarta.</p>
            <p className="mt-3 text-redup">Peta ini menunjuk ke bandara sebagai patokan. Hubungi kami dulu lewat WhatsApp untuk titik persisnya.</p>
            <p className="mt-3 text-redup">Kami melayani Jogja, Purworejo, dan sekitarnya. Beberapa proyek kami juga ada di Magelang.</p>
            <a href={siteConfig.maps} {...luar} className="tombol tombol-garis mt-6"><IkonPeta /> Buka Google Maps</a>
          </div>
          <iframe title="Peta daerah sekitar bandara YIA, Kulon Progo" src={siteConfig.mapsEmbed} loading="lazy" className="h-96 w-full border-[3px] border-nat lg:h-[28rem]" />
        </div>
      </section>

      <section className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-24">
        <h2>Yang sering ditanyakan</h2>
        <div>
          {tanya.map(([t, j]) => (
            <details key={t} className="group border-t border-garis last:border-b">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-emas-teks [&::-webkit-details-marker]:hidden">
                {t}
                <span aria-hidden className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-[7px] before:h-[2px] before:bg-current after:absolute after:inset-y-0 after:left-[7px] after:w-[2px] after:bg-current group-open:after:hidden" />
              </summary>
              <p className="max-w-[62ch] pb-5 text-redup">{j}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
