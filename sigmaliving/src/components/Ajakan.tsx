// Ajakan penutup di halaman Proyek
import Link from 'next/link';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

export function Ajakan() {
  return (
    <section className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-8 rounded-lg bg-ink p-6 text-[#f8efe9] sm:p-10 lg:flex-row lg:items-center lg:justify-between xl:p-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,1.2rem+2vw,3.2rem)] leading-tight text-balance">
            Mau ruang atau rumah seperti ini?
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[#f8efe9]/75">
            Kirim foto ruang atau lahannya beserta lokasi Anda. Survei dan konsultasinya gratis.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center gap-2.5 rounded-lg bg-accent px-6 font-semibold text-accent-ink transition hover:opacity-90"
          >
            <ContactIcon className="size-5" />
            Tanya via {kontak.name}
            <span className="sr-only"> (tab baru)</span>
          </a>
          <Link
            href="/cara-kerja/"
            className="inline-flex min-h-13 items-center rounded-lg border border-[#f8efe9]/30 px-6 font-semibold transition hover:border-[#f8efe9]"
          >
            Lihat cara kerja
          </Link>
        </div>
      </div>
    </section>
  );
}
