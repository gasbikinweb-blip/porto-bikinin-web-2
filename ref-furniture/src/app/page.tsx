import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DesainJadi, type Pasangan } from '@/components/DesainJadi';
import { IkonPanah, IkonWa } from '@/components/icons';
import { KartuProyek } from '@/components/KartuProyek';
import { Lemari } from '@/components/Logo';
import { cari, fiturDapur, jumlahFoto, kategori, proyek } from '@/data/proyek';
import { buildWhatsAppLink, pesanUmum } from '@/lib/whatsapp';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const bilik = [
  { slug: 'lemari-wonosari', foto: 1, jeda: '0.45s', kelas: '' },
  { slug: 'kamar-hijau-marmer', foto: 1, jeda: '0.65s', kelas: 'pintu-kanan' },
  { slug: 'backdrop-lemari-kaca', foto: 0, jeda: '0.85s', kelas: '' },
];
const pasangan: Pasangan[] = (
  [['dapur-hitam-rejodani', 'Dapur hitam'], ['kamar-utama-palagan', 'Kamar utama'], ['barbershop-kulon-progo', 'Barbershop'], ['toko-kacamata-magelang', 'Toko kacamata']] as const
).map(([slug, nama]) => {
  const { foto } = cari(slug);
  return { slug, nama, jadi: foto[0]!, desain: foto.at(-1)! };
});
const sampulKategori: Record<string, string> = {
  dapur: 'dapur-jalan-kaliurang',
  lemari: 'lemari-bawah-tangga',
  kamar: 'meja-rias-cangkrep',
  keluarga: 'partisi-kisi-kayu',
  usaha: 'kedai-es-krim-magelang',
  lainnya: 'pintu-hpl-garis-hitam',
};

export default function Beranda() {
  const utama = cari('dapur-japandi-cangkrep').foto[0]!;
  return (
    <>
      <section className="rangka grid-cols-2 border-b-[3px] border-nat lg:h-[min(calc(100dvh-4.7rem),52rem)] lg:grid-cols-[1.5fr_1fr_0.72fr_0.72fr] lg:grid-rows-2">
        <div className="col-span-2 flex flex-col justify-center gap-6 px-[clamp(0.75rem,4vw,2.5rem)] py-10 lg:col-span-1 lg:row-span-2">
          <h1>Dibuat pas untuk ruangmu, sampai ke sudutnya.</h1>
          <p className="max-w-[46ch] text-lg text-redup">
            REF Furniture merancang dan membuat kitchen set, lemari, kamar, dan interior tempat usaha. Kami melayani Jogja, Purworejo, dan sekitarnya.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={buildWhatsAppLink(pesanUmum)} target="_blank" rel="noopener noreferrer" className="tombol tombol-emas">
              <IkonWa /> Konsultasi gratis
            </a>
            <Link href="/proyek" className="tombol tombol-garis">Lihat {jumlahFoto} foto proyek</Link>
          </div>
        </div>
        <div className="foto col-span-2 aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto">
          <Image src={utama.src} alt={utama.alt} fill priority sizes="(min-width: 64rem) 30vw, 100vw" />
        </div>
        {bilik.map((b) => {
          const f = cari(b.slug).foto[b.foto]!;
          return (
            <div key={b.slug} className="foto bilik aspect-[4/5] lg:aspect-auto">
              <Image src={f.kecil} alt={f.alt} fill priority sizes="(min-width: 64rem) 18vw, 50vw" />
              <span aria-hidden className={`pintu ${b.kelas}`} style={{ '--jeda': b.jeda } as React.CSSProperties} />
            </div>
          );
        })}
        <div className="grid aspect-[4/5] place-items-center p-[14%] lg:aspect-auto">
          <svg viewBox="397 227 258 386" aria-hidden className="h-full max-h-64 w-full"><Lemari /></svg>
        </div>
      </section>

      <section className="wadah py-16 lg:py-24">
        <h2>Yang bisa kami buat</h2>
        <ul className="rangka mt-8 grid-cols-2 border-[3px] border-nat lg:grid-cols-6">
          {kategori.map((k) => {
            const f = cari(sampulKategori[k.id]!).foto[0]!;
            return (
              <li key={k.id}>
                <Link href={`/proyek#${k.id}`} className="group block h-full">
                  <span className="foto block aspect-[3/4]">
                    <Image src={f.kecil} alt="" fill sizes="(min-width: 64rem) 17vw, 50vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
                  </span>
                  <span className="flex min-h-14 items-center justify-between gap-2 p-3 font-semibold group-hover:text-emas-teks">
                    {k.label} <IkonPanah className="size-4 shrink-0" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-panel-2 py-16 lg:py-24">
        <div className="wadah">
          <h2>Lihat gambarnya dulu, baru dibuat</h2>
          <p className="mt-4 mb-8 max-w-[60ch] text-lg text-redup">
            Desain 3D kami buatkan gratis, jadi kamu bisa menilai warna dan susunannya sebelum produksi. Ini gambar desain dan hasil jadinya.
          </p>
          <DesainJadi daftar={pasangan} />
        </div>
      </section>

      <section className="wadah grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="rangka grid-cols-2 border-[3px] border-nat">
          {([['dapur-kayu-abu', 2], ['dapur-hitam-rejodani', 2], ['dapur-hitam-rejodani', 3], ['dapur-segaris-sedayu', 2]] as const).map(([s, i]) => {
            const f = cari(s).foto[i]!;
            return (
              <div key={s + i} className="foto aspect-square">
                <Image src={f.kecil} alt={f.alt} fill sizes="(min-width: 64rem) 25vw, 50vw" />
              </div>
            );
          })}
        </div>
        <div>
          <h2>Isi dapur bisa kamu minta sendiri</h2>
          <p className="mt-4 text-lg text-redup">Sebutkan yang kamu butuhkan. Fitur ini tidak menambah biaya.</p>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {fiturDapur.map((f) => (
              <li key={f} className="border-t border-garis py-3 font-medium">{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wadah pb-16 lg:pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2>Beberapa proyek kami</h2>
          <Link href="/proyek" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-emas-teks">
            Lihat {proyek.length} proyek <IkonPanah />
          </Link>
        </div>
        <ul className="rangka grid-cols-1 border-[3px] border-nat min-[22rem]:grid-cols-2 lg:grid-cols-4">
          {proyek.slice(0, 8).map((p) => (
            <li key={p.slug}>
              <Link href={`/proyek#semua/${p.slug}`} className="group block"><KartuProyek p={p} /></Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#d9a321] text-[#151515]">
        <div className="wadah flex flex-wrap items-center justify-between gap-8 py-14 lg:py-20">
          <div>
            <h2>Punya ruang yang mau diisi?</h2>
            <p className="mt-3 max-w-[52ch] text-lg">Kirim foto dan ukurannya lewat WhatsApp. Konsultasi, survei, dan desain 3D gratis.</p>
          </div>
          <a href={buildWhatsAppLink(pesanUmum)} target="_blank" rel="noopener noreferrer" className="tombol bg-[#151515] text-white hover:bg-black">
            <IkonWa /> Chat WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
