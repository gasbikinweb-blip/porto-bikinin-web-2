// Tentang kami: siapa Banyujati Furniture, apa yang dibuat, dan kenapa memilih kami.
// Isi dari caption Instagram @banyujati_furniture_jepara; angka dihitung dari isi website (bukan karangan).
// Tata letak: baris atas = judul + 4 kartu ruangan; baris bawah = foto besar + penjelasan, 3 keunggulan, kartu marketplace.
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faComments, faLocationDot, faRulerCombined, faStore, faTree } from '@fortawesome/free-solid-svg-icons';
import { products, site } from '@/data/banyu';

const img = (slug: string, prefix?: string) => {
  const m = products.find((p) => p.slug === slug)?.media.filter((x) => x.type === 'image') ?? [];
  return (prefix ? m.find((x) => x.src.startsWith(prefix)) : undefined) ?? m[0];
};

const rooms = [
  { title: 'Ruang makan', text: 'Set meja makan jati persegi panjang maupun bundar, dengan kursi berjok.', img: img('set-meja-makan-6-kursi', '/produk/De1_T04kz7F/02') },
  { title: 'Ruang tamu', text: 'Chaise lounge, sofa rotan, resban ukir, sampai meja tamu jati.', img: img('chaise-lounge-jati', '/produk/DezZhvekw_X/03') },
  { title: 'Kamar tidur', text: 'Dipan jati minimalis, lemari pintu lengkung rotan, dan nakas.', img: img('dipan-jati', '/produk/DevtBb_kVC5/03') },
  { title: 'Taman & villa', text: 'Kursi berjemur, daybed rotan, dan set kursi teras untuk outdoor.', img: img('kursi-berjemur-jati', '/produk/DffSnBcE-cN/01') },
];

const reasons = [
  { icon: faTree, title: 'Kayu jati solid', text: 'Serat alami yang indah dan kuat.' },
  { icon: faRulerCombined, title: 'Bebas custom', text: 'Desain, ukuran, dan warna finishing.' },
  { icon: faComments, title: 'Konsultasi gratis', text: 'Cukup kirim foto lewat WhatsApp.' },
];

const big = img('lemari-lengkung-rotan', '/produk/DeuDKE9k9l-/02');
const small = img('meja-tamu-bulat-rotan');

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      {/* Baris atas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:gap-8">
        <div className="reveal flex flex-col">
          <p className="eyebrow">Tentang kami</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Furniture jati untuk <em className="text-accent-text">setiap ruangan</em>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Banyujati Furniture adalah toko furniture kayu jati langsung dari pengrajin di Surodadi, Kedung, Jepara. Ada {products.length} model di
            koleksi website, semuanya bisa disesuaikan.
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
              <span className="block text-muted">Kota asal furniture jati, dikerjakan pengrajin lokal.</span>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Buka di Maps <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                <span className="sr-only"> (tab baru)</span>
              </a>
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {rooms.map((r) => (
            <li key={r.title} className="reveal group flex flex-col overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-line">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-2 xl:aspect-[4/4.6]">
                {r.img && <Image src={r.img.thumb} alt="" fill sizes="(min-width: 1280px) 17vw, (min-width: 480px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />}
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="font-display text-xl leading-tight font-medium">{r.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{r.text}</p>
                <a href="#koleksi" className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-3 text-sm font-semibold text-accent-text hover:underline">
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
          {big && <Image src={big.src} alt="Lemari jati pintu lengkung rotan buatan Banyujati Furniture" fill sizes="(min-width: 1024px) 52vw, 92vw" className="object-cover" />}
        </div>
        <div className="reveal min-w-0">
          <p className="eyebrow">Kenapa Banyujati</p>
          <h2 className="h-section mt-4 [overflow-wrap:anywhere]">
            Kualitas kayu jati, <em className="text-accent-text">kenyamanan tanpa batas</em>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
            Desainnya minimalis, modern, dan elegan, dengan finishing rapi dan pilihan warna sesuai kebutuhan. Kami membuat tempat tidur, meja dan
            kursi makan, kursi santai, kursi taman, set outdoor, nakas, lemari, hingga partisi untuk rumah, villa, hotel, dan cafe.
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
                <FontAwesomeIcon icon={faStore} className="size-3.5 text-accent-text" /> Ada juga di marketplace
              </span>
              <span className="block text-muted">Sebagian produk bisa dibeli di Shopee dan Tokopedia Banyujati.</span>
              <a href="#kontak" className="mt-1 inline-flex min-h-9 items-center gap-1.5 font-semibold text-accent-text hover:underline">
                Lihat tokonya <FontAwesomeIcon icon={faArrowRight} className="size-3" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
