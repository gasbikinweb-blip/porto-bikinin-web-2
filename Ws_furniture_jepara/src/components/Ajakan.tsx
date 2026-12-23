// Ajakan penutup di Beranda dan Koleksi, menuju WhatsApp atau halaman cara pesan
import Link from 'next/link';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

export function Ajakan() {
  return (
    <section className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-8 rounded-xl bg-ink p-6 text-[#f1f2f4] sm:p-10 lg:flex-row lg:items-center lg:justify-between xl:p-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,1.2rem+2vw,3.2rem)] leading-tight text-balance">
            Sudah punya model yang disuka?
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[#f1f2f4]/75">
            Kirim fotonya beserta ukuran dan kota Anda. Kami bantu hitung harga dan ongkirnya.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-accent px-6 font-semibold text-accent-ink transition hover:opacity-90"
          >
            <ContactIcon className="size-5" />
            Tanya via {kontak.name}
            <span className="sr-only"> (tab baru)</span>
          </a>
          <Link
            href="/pesan/"
            className="inline-flex min-h-13 items-center rounded-full border border-[#f1f2f4]/30 px-6 font-semibold transition hover:border-[#f1f2f4]"
          >
            Lihat cara pesan
          </Link>
        </div>
      </div>
    </section>
  );
}
