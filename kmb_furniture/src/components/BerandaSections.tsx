// Isi Beranda di bawah panggung 3D: produk pilihan, reparasi sofa, workshop, pengiriman, dan ajakan.
import Image from 'next/image';
import Link from 'next/link';
import { LazyVideo } from './LazyVideo';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';
import { categories, fotoProduk, getProduct, products } from '@/data/products';
import { siteConfig } from '@/lib/config';

const jarak = 'py-[clamp(3.5rem,8vw,7rem)]';

const unggulan = [
  'sofa-l-zaitun-laci',
  'kursi-teras-hitam',
  'sofa-navy-kancing',
  'meja-tamu-marmer',
  'bufet-retro-bulat',
  'set-sofa-krem-meja-bulat',
  'cermin-lampu',
  'dipan-jok-laci',
];

export function PilihanSection() {
  return (
    <section aria-labelledby="judul-pilihan" className={jarak}>
      <div className="wrap">
        <SectionHeading
          id="judul-pilihan"
          title="Bukan cuma sofa"
          description={`${products.length} produk yang sudah kami kerjakan. Pilih yang mendekati, lalu ubah ukuran, kain, atau warnanya.`}
        />
        <ul className="mt-9 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {unggulan.map((s) => (
            <li key={s} className="reveal min-w-0">
              <ProductCard product={getProduct(s)!} />
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug} className="min-w-0">
              <Link
                href={`/katalog/?kategori=${c.slug}`}
                className="group flex h-full min-h-20 items-center gap-4 rounded-3xl bg-surface p-3 pr-5 transition hover:bg-surface-2 max-[279px]:block"
              >
                <Image
                  src={fotoProduk(products.find((p) => p.category === c.slug)!.slug, 0, true)}
                  alt=""
                  width={80}
                  height={80}
                  className="size-18 shrink-0 rounded-2xl object-cover"
                />
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <span className="block font-serif text-[1.15rem] leading-snug font-bold">
                    {c.name}
                  </span>
                  <span className="block text-[0.95rem] leading-snug text-muted">{c.text}</span>
                </span>
                <span className="text-lg font-semibold text-accent-strong tabular-nums">
                  {products.filter((p) => p.category === c.slug).length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const reparasi = [
  { id: 'a', isi: 'Kain garis cokelat jadi abu dua warna.' },
  { id: 'b', isi: 'Motif bunga jadi cokelat tua polos.' },
  { id: 'd', isi: 'Set 3-2-1 dari hitam jadi krem.' },
  { id: 'e', isi: 'Kursi ukir dapat jok dan kain baru.' },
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

const kerja = [
  { video: 'proses-101', judul: 'Rangka dibenahi', isi: 'Dibuka sampai kayunya terlihat.' },
  { video: 'proses-316', judul: 'Kayu dirapikan', isi: 'Permukaannya dihaluskan dan dilapisi.' },
  { video: 'proses-321', judul: 'Disemprot', isi: 'Bufet mendapat warna akhirnya.' },
  { video: 'kirim-227', judul: 'Diantar', isi: 'Dibungkus, lalu naik mobil bak.' },
];

export function BengkelSection() {
  return (
    <section aria-labelledby="judul-bengkel" className={jarak}>
      <div className="wrap">
        <SectionHeading
          id="judul-bengkel"
          title="Dikerjakan di tempat kami"
          description="Rekaman asli dari Banyuwangi. Tekan tombol suara untuk mendengarnya."
        />
        <ol className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 max-[259px]:grid-cols-1 sm:gap-x-6 lg:grid-cols-4">
          {kerja.map((b) => (
            <li key={b.video} className="reveal min-w-0">
              <LazyVideo slug={b.video} judul={b.judul} />
              <h3 className="mt-3 font-serif text-xl font-bold [overflow-wrap:anywhere]">
                {b.judul}
              </h3>
              <p className="mt-1 leading-relaxed text-muted">{b.isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Tujuan yang disebut di Instagram Stories @kmb_furn
const tujuan = [
  'Rogojampi',
  'Genteng',
  'Muncar',
  'Srono',
  'Cluring',
  'Jajag',
  'Kalibaru',
  'Licin',
  'Kalipuro',
  'Wongsorejo',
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

export function AjakanSection() {
  return (
    <section aria-labelledby="judul-ajakan" className="theme-dark relative isolate overflow-hidden">
      <Image
        src={fotoProduk('sofa-hana-selonjor')}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_70%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0c271e] via-[#0c271e]/88 to-[#0c271e]/35 max-sm:bg-[#0c271e]/82" />
      <div className="wrap py-[clamp(4rem,10vw,8rem)]">
        <h2
          id="judul-ajakan"
          className="reveal max-w-[16ch] font-serif text-[clamp(1.7rem,1rem+4vw,4rem)] leading-[1.02] font-bold tracking-[-0.02em] text-balance [overflow-wrap:anywhere]"
        >
          Punya foto contoh? Kirim saja
        </h2>
        <p className="reveal mt-4 max-w-[48ch] text-[1.08rem] leading-relaxed">
          Kami bantu cocokkan ukurannya dengan ruangan Anda, lalu sebutkan harga dan lama
          pengerjaannya.
        </p>
        <div className="reveal mt-7 flex flex-wrap gap-3">
          <WhatsAppButton>Chat KMB Furniture</WhatsAppButton>
          <Link
            href="/pesan/"
            className="inline-flex min-h-12 items-center rounded-xl border border-foreground/50 px-6 font-semibold transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Lihat cara pesan
          </Link>
        </div>
      </div>
    </section>
  );
}
