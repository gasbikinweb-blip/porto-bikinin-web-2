// Tentang kami: siapa Woodperfectin, apa yang dikerjakan, dan kenapa memilih kami.
// Isi dari caption Instagram @woodperfectin; angka dihitung dari isi website (bukan karangan).
// Tata letak: baris atas = judul + 4 kartu ruangan; baris bawah = foto besar + penjelasan, 3 keunggulan, kartu konsultasi.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faComments, faHammer, faLocationDot, faRulerCombined, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import { products } from '@/data/wood';

const img = (slug: string, prefix?: string) => {
  const m = products.find((p) => p.slug === slug)?.media.filter((x) => x.type === 'image') ?? [];
  return (prefix ? m.find((x) => x.src.startsWith(prefix)) : undefined) ?? m[0];
};

const rooms = [
  { title: 'Kitchen set', text: 'Dapur bersih, island, dan lemari pantry setinggi plafon.', img: img('ruang-keluarga-modern', '/produk/DR3f3DnCY91/05') },
  { title: 'Kamar tidur', text: 'Headboard berjok, wardrobe, meja rias, dan panel dinding.', img: img('kamar-tidur-modern', '/produk/Dfwt98PnxWD/01') },
  { title: 'Ruang keluarga', text: 'Backdrop TV, rak dinding, sofa, dan meja tamu yang senada.', img: img('ruang-keluarga-modern', '/produk/DGc6arJSxEm/03') },
  { title: 'Ruang makan', text: 'Meja makan, kursi berjok, dan lampu gantung yang hangat.', img: img('ruang-keluarga-modern', '/produk/DR3f3DnCY91/03') },
];

const reasons = [
  { icon: faRulerCombined, title: 'Custom penuh', text: 'Desain & ukuran mengikuti ruangan.' },
  { icon: faHammer, title: 'Tukang sendiri', text: 'Diproduksi & dipasang tim sendiri.' },
  { icon: faComments, title: 'Konsultasi gratis', text: 'Tanya dulu, tidak harus langsung pesan.' },
];

const big = img('lemari-pajang', '/produk/DfzYJ1gH5Ih/01');
const small = img('kamar-tidur-modern', '/produk/DXrXhCmCbrF/02');

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      {/* Baris atas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:gap-8">
        <div className="reveal flex flex-col">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Interior custom untuk <em className="text-accent-text">setiap ruangan</em>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Woodperfectin adalah jasa build interior & furniture residensial. Ada {products.length} proyek dan produk di website ini, semuanya
            dikerjakan custom sesuai ruangan klien.
          </p>
          <a href="#koleksi" className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-accent-text hover:underline">
            Lihat proyek <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </a>
          <div className="mt-6 flex gap-3 rounded-2xl bg-surface-2 p-4 ring-1 ring-line lg:mt-auto">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
              <FontAwesomeIcon icon={faLocationDot} className="size-4" />
            </span>
            <span className="min-w-0 text-sm leading-relaxed">
              <span className="block font-semibold">Surabaya, Madura & luar kota</span>
              <span className="block text-muted">Proyek kami sampai Kediri, Jakarta, Kalimantan, dan Bali.</span>
              <a href="#kontak" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Tanya area Anda <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </a>
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {rooms.map((r) => (
            <li key={r.title} className="reveal group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-ink text-[#f1efe8] ring-1 ring-line min-[480px]:min-h-[22rem]">
              {/* Foto memenuhi seluruh kartu, teks di atas gradasi gelap: kartu setinggi apa pun tetap penuh */}
              {r.img && <Image src={r.img.thumb} alt="" fill sizes="(min-width: 1280px) 17vw, (min-width: 480px) 45vw, 92vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />}
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0c140f] via-[#0c140f]/55 to-transparent" />
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-[1.35rem] leading-tight font-medium">{r.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-[#f1efe8]/80">{r.text}</p>
                <a href="#koleksi" className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#f1efe8]/12 px-4 text-sm font-semibold ring-1 ring-[#f1efe8]/25 transition after:absolute after:inset-0 after:content-[''] hover:bg-[#c8a373] hover:text-[#17231c]">
                  Lihat <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                  <span className="sr-only"> proyek {r.title.toLowerCase()}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Baris bawah */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center xl:mt-8 xl:gap-12">
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-2 lg:aspect-[5/4.2]">
          {big && <Image src={big.src} alt="Panel dinding berlampu dengan lukisan bunga karya Woodperfectin" fill sizes="(min-width: 1024px) 52vw, 92vw" className="object-cover" />}
        </div>
        <div className="reveal min-w-0">
          <p className="eyebrow">Kenapa Woodperfectin</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Dari konsep <em className="text-accent-text">hingga kenyataan</em>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Kami menghadirkan interior yang indah, nyaman, dan fungsional, disesuaikan dengan kebutuhan dan gaya Anda. Mulai dari kitchen set,
            wardrobe, kamar tidur, kamar anak, backdrop TV, hingga sofa dan kursi, semuanya dengan finishing duco yang halus dan rapi.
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
                <FontAwesomeIcon icon={faWandMagicSparkles} className="size-3.5 text-accent-text" /> Punya referensi Pinterest?
              </span>
              <span className="block text-muted">Kirim saja fotonya, kami hitung dan wujudkan sesuai ruangan Anda.</span>
              <a href="#kontak" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Konsultasi gratis <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
