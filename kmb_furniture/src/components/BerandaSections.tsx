// Bagian-bagian Beranda di bawah panggung 3D: katalog, servis sofa, video, cara pesan, dan pengiriman.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { ProductCatalog } from './ProductCatalog';
import { ProjectStories } from './ProjectStories';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';
import { siteConfig } from '@/lib/config';

const jarak = 'py-[clamp(3.5rem,8vw,7rem)]';
const jangkar = 'scroll-mt-16 sm:scroll-mt-20';

export function KatalogSection() {
  return (
    <section id="katalog" aria-labelledby="judul-katalog" className={`${jangkar} ${jarak}`}>
      <div className="wrap">
        <SectionHeading
          id="judul-katalog"
          title="Bukan cuma sofa"
          description="Foto asli dari toko dan rumah pembeli. Ukuran, kain, dan warnanya bisa disesuaikan."
        />
        <div className="mt-8">
          <ProductCatalog />
        </div>
      </div>
    </section>
  );
}

const reparasi = [
  { id: 'a', isi: 'Kain garis cokelat jadi abu dua warna.' },
  { id: 'd', isi: 'Set 3-2-1 dari hitam jadi krem.' },
];

export function ReparasiSection() {
  return (
    <section aria-labelledby="judul-reparasi" className={`bg-surface ${jarak}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading
            id="judul-reparasi"
            title="Sofa lama jangan dibuang dulu"
            description="Kalau rangkanya masih bagus, kain dan busanya bisa kami ganti. Kirim fotonya untuk dicek."
          />
          <div className="reveal">
            <WhatsAppButton
              message={`Halo ${siteConfig.name}, saya mau servis sofa. Saya kirim fotonya, ya.`}
            >
              Kirim foto sofa
            </WhatsAppButton>
          </div>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {reparasi.map((r) => (
            <li key={r.id} className="reveal min-w-0">
              <div className="grid grid-cols-2 gap-1.5 max-[259px]:grid-cols-1">
                {(['lama', 'baru'] as const).map((k) => (
                  <div
                    key={k}
                    className={`bantal relative aspect-[8/7] overflow-hidden ${k === 'lama' ? 'min-[260px]:rounded-r-md' : 'min-[260px]:rounded-l-md'}`}
                  >
                    <Image
                      src={`/bengkel/${r.id}-${k}.webp`}
                      alt={`${k === 'lama' ? 'Sebelum' : 'Sesudah'}: ${r.isi}`}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[1.05rem] leading-snug font-semibold">{r.isi}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function VideoSection() {
  return (
    <section id="video" aria-labelledby="judul-video" className={`${jangkar} ${jarak}`}>
      <div className="wrap">
        <SectionHeading
          id="judul-video"
          title="Dikerjakan di tempat kami"
          description="Rekaman asli dari toko dan workshop. Tekan video untuk layar penuh, atau tombol suara untuk mendengarnya."
        />
        <ProjectStories />
      </div>
    </section>
  );
}

const langkah = [
  {
    judul: 'Ceritakan kebutuhannya',
    isi: 'Kirim foto contoh, ukuran ruangan, atau hasil rancangan 3D lewat WhatsApp.',
  },
  {
    judul: 'Sepakati detailnya',
    isi: 'Ukuran, kain, harga, lama pengerjaan, dan ongkos kirim dibahas di chat sebelum mulai.',
  },
  {
    judul: 'Dikerjakan lalu diantar',
    isi: 'Barang yang ready di toko bisa langsung dibawa.',
  },
];

const tanya = [
  {
    q: 'Bisa pesan dengan ukuran sendiri?',
    a: 'Bisa. Kirim ukuran ruangan atau foto yang Anda mau, nanti kami sesuaikan.',
  },
  {
    q: 'Ada barang yang siap beli?',
    a: 'Ada beberapa yang ready di toko. Stoknya berubah-ubah, jadi tanyakan dulu lewat WhatsApp.',
  },
  {
    q: 'Dipan tersedia ukuran berapa saja?',
    a: 'Lebar 90, 120, 160, dan 180 cm. Kirim ukuran kasur Anda kalau berbeda.',
  },
  {
    q: 'Bisa bayar pakai QRIS?',
    a: 'Bisa. Kode QRIS diberikan oleh toko saat pembayaran.',
  },
];

export function PesanSection() {
  return (
    <section id="pesan" aria-labelledby="judul-pesan" className={`bg-surface ${jangkar} ${jarak}`}>
      <div className="wrap">
        <SectionHeading
          id="judul-pesan"
          title="Mulai dari foto atau ukuran"
          description="Pemesanan lewat WhatsApp, langsung dengan toko."
        />
        <ol className="mt-9 grid gap-8 border-t border-line pt-8 md:grid-cols-3 lg:gap-12">
          {langkah.map((l, i) => (
            <li key={l.judul} className="reveal min-w-0">
              <span className="grid size-11 place-items-center rounded-full bg-emas font-serif text-xl font-bold text-[#14301f]">
                {i + 1}
              </span>
              <h3 className="mt-4 font-serif text-[1.35rem] leading-snug font-semibold [overflow-wrap:anywhere]">
                {l.judul}
              </h3>
              <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">{l.isi}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-x-12 border-t border-line [overflow-wrap:anywhere] lg:grid-cols-2">
          {tanya.map((t) => (
            <details key={t.q} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.1rem] leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {t.q}
                <FontAwesomeIcon
                  icon={faPlus}
                  className="size-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[66ch] pb-5 leading-relaxed text-muted">{t.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tujuan yang disebut di Instagram Stories @kmb_furn
const tujuan = [
  'Rogojampi',
  'Genteng',
  'Muncar',
  'Jajag',
  'Kalibaru',
  'Kalipuro',
  'Jembrana, Bali',
  'Pulau Sepeken',
];

export function KirimSection() {
  return (
    <section aria-labelledby="judul-kirim" className="bg-emas text-[#14301f]">
      <div
        className={`wrap grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 ${jarak}`}
      >
        <div className="min-w-0">
          <h2
            id="judul-kirim"
            className="reveal font-serif text-[clamp(1.6rem,1.05rem+2.8vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.02em] text-balance [overflow-wrap:anywhere]"
          >
            Gratis antar di Banyuwangi kota
          </h2>
          <p className="reveal mt-4 max-w-[46ch] text-[1.08rem] leading-relaxed">
            Di luar kota, ongkos kirimnya disepakati dulu di WhatsApp sebelum barang berangkat.
          </p>
        </div>
        <div className="min-w-0">
          <p className="reveal font-semibold">Sudah pernah kami antar ke</p>
          <ul className="reveal mt-3 flex flex-wrap gap-2">
            {tujuan.map((t) => (
              <li
                key={t}
                className="rounded-full border-2 border-dashed border-[#14301f]/45 px-4 py-2 font-serif text-[clamp(1rem,0.85rem+0.6vw,1.4rem)] leading-tight font-bold"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
