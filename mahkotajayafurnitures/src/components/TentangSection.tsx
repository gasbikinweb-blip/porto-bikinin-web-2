// Tentang kami: siapa Mahkota Jaya Furniture, apa yang dibuat, dan kenapa memilih kami.
// Isi dari caption Instagram @mahkotajayafurnitures; angka dihitung dari isi website (bukan karangan).
// Tata letak: baris atas = judul + 4 kartu ruangan; baris bawah = foto besar + penjelasan, 3 keunggulan, kartu konsultasi.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faComments, faGem, faLocationDot, faRulerCombined, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import { products } from '@/data/mahkota';

const img = (slug: string, prefix?: string) => {
  const m = products.find((p) => p.slug === slug)?.media.filter((x) => x.type === 'image') ?? [];
  return (prefix ? m.find((x) => x.src.startsWith(prefix)) : undefined) ?? m[0];
};

const rooms = [
  { title: 'Ruang makan', text: 'Meja makan stainless gold, top marmer, dan kursi berjok.', img: img('meja-makan-stainless-marmer', '/produk/DfUsaLehYk2/01') },
  { title: 'Foyer & ruang tamu', text: 'Meja konsol artistik dan coffee table marmer.', img: img('meja-konsol', '/produk/De_ZVxXnyFZ/01') },
  { title: 'Ruang keluarga', text: 'Sofa, kursi santai, bufet, dan meja TV yang senada.', img: img('kursi-santai', '/produk/DesWV5oSSiG/01') },
  { title: 'Kamar tidur', text: 'Tempat tidur headboard berjok, nakas, dan bangku.', img: img('set-kamar', '/produk/De9EY4VBuvg/01') },
];

const reasons = [
  { icon: faGem, title: 'Material premium', text: 'Stainless, marmer import, jati.' },
  { icon: faRulerCombined, title: 'Bebas custom', text: 'Ukuran, bahan, warna, kain.' },
  { icon: faComments, title: 'Langsung workshop', text: 'Tanya langsung ke Jepara.' },
];

const big = img('meja-makan-stainless-marmer', '/produk/DfUsM33BzHA/01');
const small = img('meja-tamu', '/produk/DfTjOxDhvIk/01');

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      {/* Baris atas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:gap-8">
        <div className="reveal flex flex-col">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Furniture mewah untuk <em className="text-accent-text">setiap ruangan</em>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Mahkota Jaya Furniture adalah workshop furniture di Batealit, Jepara. Ada {products.length} model di koleksi website ini, semuanya
            bisa dipesan custom.
          </p>
          <a href="#koleksi" className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-accent-text hover:underline">
            Lihat koleksi <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </a>
          <div className="mt-6 flex gap-3 rounded-2xl bg-surface-2 p-4 ring-1 ring-line lg:mt-auto">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
              <FontAwesomeIcon icon={faLocationDot} className="size-4" />
            </span>
            <span className="min-w-0 text-sm leading-relaxed">
              <span className="block font-semibold">Workshop di Jepara</span>
              <span className="block text-muted">Jl. Bawu – Batealit RT 31/06. Dikirim ke Jakarta, Surabaya, Semarang, dan kota lain.</span>
              <a href="#kontak" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Lihat lokasi <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </a>
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {rooms.map((r) => (
            <li key={r.title} className="reveal group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink text-[#f6f0e4] ring-1 ring-line min-[480px]:min-h-[22rem]">
              {/* Foto memenuhi seluruh kartu, teks di atas gradasi gelap: kartu setinggi apa pun tetap penuh */}
              {r.img && <Image src={r.img.thumb} alt="" fill sizes="(min-width: 1280px) 17vw, (min-width: 480px) 45vw, 92vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />}
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f0c09] via-[#0f0c09]/55 to-transparent" />
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-[1.35rem] leading-tight font-medium">{r.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-[#f6f0e4]/80">{r.text}</p>
                <a href="#koleksi" className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#f6f0e4]/12 px-4 text-sm font-semibold ring-1 ring-[#f6f0e4]/25 transition after:absolute after:inset-0 after:content-[''] hover:bg-[#d4a95c] hover:text-[#15110d]">
                  Lihat <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                  <span className="sr-only"> koleksi {r.title.toLowerCase()}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Baris bawah */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center xl:mt-8 xl:gap-12">
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-2 lg:aspect-[5/4.2]">
          {big && <Image src={big.src} alt="Set meja makan stainless gold dengan kursi beludru biru buatan Mahkota Jaya Furniture" fill sizes="(min-width: 1024px) 52vw, 92vw" className="object-cover" />}
        </div>
        <div className="reveal min-w-0">
          <p className="eyebrow">Kenapa Mahkota Jaya</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Wujudkan furniture <em className="text-accent-text">impian Anda</em>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Kami melayani pemesanan furniture custom: sofa, set kamar, kitchen set, bufet, dining table, dan furniture lainnya. Materialnya
            kayu, stainless steel, besi dengan coating, atau sesuai permintaan Anda.
          </p>
          <ul className="mt-7 grid grid-cols-1 gap-4 min-[420px]:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title} className="min-w-0">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full ring-1 ring-line text-accent-text">
                  <FontAwesomeIcon icon={r.icon} className="size-4" />
                </span>
                <span className="mt-3 block font-semibold leading-tight">{r.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{r.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-center gap-4 rounded-2xl bg-surface-2 p-3 ring-1 ring-line sm:p-4">
            {small && (
              <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl max-[359px]:hidden sm:size-24">
                <Image src={small.thumb} alt="" fill sizes="6rem" className="object-cover" />
              </span>
            )}
            <span className="min-w-0 text-sm leading-relaxed">
              <span className="flex items-center gap-2 font-semibold">
                <FontAwesomeIcon icon={faWandMagicSparkles} className="size-3.5 text-accent-text" /> Punya foto model sendiri?
              </span>
              <span className="block text-muted">Kirim fotonya lewat WhatsApp, kami buatkan dengan ukuran dan warna pilihan Anda.</span>
              <a href="#kontak" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Kirim foto <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
