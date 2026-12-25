// Ajakan penutup di halaman Proyek
import Link from 'next/link';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, kontak } from '@/lib/whatsapp';

export function Ajakan() {
  return (
    <section className="wrap pb-20 sm:pb-28">
      <div className="reveal flex flex-col gap-8 rounded-xl bg-ink p-4 min-[360px]:p-6 text-[#eef1ec] sm:p-10 lg:flex-row lg:items-center lg:justify-between xl:p-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,1.2rem+2vw,3.2rem)] leading-tight text-balance [overflow-wrap:anywhere]">
            Ruang Anda bentuknya beda?
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[#eef1ec]/75">
            Kirim foto atau ukurannya. Kami gambar dulu dalam 3D sebelum ada yang dipotong.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center gap-2.5 rounded-md bg-gold px-4 sm:px-6 font-semibold text-[#17201b] transition hover:brightness-110"
          >
            <ContactIcon className="size-5 shrink-0" />
            Tanya via {kontak.name}
            <span className="sr-only"> (tab baru)</span>
          </a>
          <Link
            href="/kerja/"
            className="inline-flex min-h-13 items-center rounded-md border border-[#eef1ec]/30 px-6 font-semibold transition hover:border-[#eef1ec]"
          >
            Lihat cara kerja
          </Link>
        </div>
      </div>
    </section>
  );
}
