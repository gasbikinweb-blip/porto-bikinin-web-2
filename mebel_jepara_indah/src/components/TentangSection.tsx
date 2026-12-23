// Tentang kami: penjelasan singkat + 4 kartu kategori.
// Isi dari caption Instagram @mebel_jepara_indah; tanpa angka atau klaim karangan.
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { foto, site } from '@/data/mebel';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const rooms = [
  {
    cat: 'suar',
    title: 'Meja kayu suar',
    text: 'Papan utuh atau sambung, lengkap dengan kursinya.',
    img: foto('meja-sambung-selly', 2),
  },
  {
    cat: 'set',
    title: 'Set meja makan',
    text: 'Untuk ruang makan keluarga sampai kafe.',
    img: foto('set-jati-140'),
  },
  {
    cat: 'kursi',
    title: 'Kursi makan & kafe',
    text: 'Selly, Ropan, Thonet, dan kursi rangka besi.',
    img: foto('kursi-ropan-jok'),
  },
  {
    cat: 'santai',
    title: 'Sofa & kursi santai',
    text: 'Sofa, bangku, dan kursi teras.',
    img: foto('sofa-jati'),
  },
];

const link =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text hover:underline';

export function TentangSection() {
  return (
    <section id="tentang" className="wrap py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-12">
        <div className="reveal flex flex-col">
          <h2 className="h-section">Bukan cuma meja</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Ada juga kursi bar, dipan, nakas, dan kabinet gantung. Kalau modelnya belum ada di sini,
            kirim saja fotonya.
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
              <span className="block text-muted">Dikirim ke alamat Anda.</span>
              <a
                href={buildWhatsAppLink(
                  'Halo Mebel Jepara Indah, saya ingin bertanya ongkir ke kota saya.',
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
            <li key={r.cat} className="reveal group relative min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-2">
                <Image
                  src={r.img.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 32vw, (min-width: 480px) 45vw, 92vw"
                  className="object-cover object-[50%_72%] transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-display text-[1.35rem] leading-tight">
                <Link
                  href={`/koleksi/#kategori-${r.cat}`}
                  className="inline-flex items-center gap-2.5 group-hover:text-accent-text after:absolute after:inset-0 after:content-['']"
                >
                  {r.title}
                  <FontAwesomeIcon icon={faArrowRight} className="size-3.5 shrink-0" />
                </Link>
              </h3>
              <p className="mt-1 text-[0.98rem] leading-relaxed text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
