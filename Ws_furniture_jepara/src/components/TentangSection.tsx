// Tentang kami: penjelasan singkat + 4 kartu kategori.
// Isi dari caption Instagram @wsfurniture_jepara; tanpa angka atau klaim karangan.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { foto, site } from '@/data/ws';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const rooms = [
  {
    cat: 'makan',
    title: 'Meja & kursi makan',
    text: 'Meja persegi, bundar, atau oval, sampai kursi bar.',
    img: foto('set-meja-bundar'),
  },
  {
    cat: 'kamar',
    title: 'Dipan & lemari',
    text: 'Dipan, lemari pakaian, dan meja rias.',
    img: foto('dipan-tiang'),
  },
  {
    cat: 'ruang',
    title: 'Meja TV & kabinet',
    text: 'Bufet, rak, meja kerja, dan lemari sepatu.',
    img: foto('kabinet-100'),
  },
  {
    cat: 'santai',
    title: 'Sofa & kursi santai',
    text: 'Untuk ruang tamu, teras, dan tepi kolam.',
    img: foto('kursi-santai-jati'),
  },
];

const link =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text hover:underline';

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-12">
        <div className="reveal flex flex-col">
          <h2 className="h-section">Pilih menurut ruangannya</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Kami menerima pesanan satuan maupun proyek untuk rumah, vila, kantor, bar, dan kafe.
            Bahan utamanya kayu jati, bisa dipadukan dengan rotan atau marmer.
          </p>
          <Link href="/koleksi/" className={`${link} mt-4 self-start`}>
            Lihat koleksi <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
          </Link>
          <div className="mt-6 flex gap-3 rounded-2xl bg-surface p-4 ring-1 ring-line lg:mt-auto">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text"
            >
              <FontAwesomeIcon icon={faLocationDot} className="size-4" />
            </span>
            <span className="min-w-0 text-[0.95rem] leading-relaxed">
              <span className="block font-semibold">{site.city}</span>
              <span className="block text-muted">Melayani pengiriman ke luar kota.</span>
              <a
                href={buildWhatsAppLink(
                  'Halo WS Furniture Jepara, saya ingin bertanya ongkir ke kota saya.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Tanya ongkir <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                <span className="sr-only"> (tab baru)</span>
              </a>
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
          {rooms.map((r) => (
            <li
              key={r.cat}
              className="reveal group relative isolate flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-2xl bg-ink text-[#f1f2f4] ring-1 ring-line"
            >
              <Image
                src={r.img.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 36vw, (min-width: 480px) 45vw, 92vw"
                className="-z-20 object-cover object-[50%_72%] transition duration-700 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101215] via-[#101215]/50 to-transparent"
              />
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-[1.35rem] leading-tight">{r.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#f1f2f4]/85">{r.text}</p>
                <Link
                  href={`/koleksi/#kategori-${r.cat}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f1f2f4]/15 px-4 text-sm font-semibold ring-1 ring-[#f1f2f4]/30 transition group-hover:bg-accent group-hover:text-accent-ink after:absolute after:inset-0 after:content-['']"
                >
                  Lihat <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                  <span className="sr-only"> {r.title.toLowerCase()}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
