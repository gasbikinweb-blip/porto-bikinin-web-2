import Link from 'next/link';
import { WhatsAppIcon } from './icons';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const pesan = 'Halo REF Furniture, saya mau konsultasi dulu soal interior. Boleh dibantu?';

/** Penutup halaman: ajakan konsultasi */
export function Ajakan({ wa = pesan }: { wa?: string }) {
  return (
    <section aria-labelledby="ajakan-judul" className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-8 rounded-[1.5rem] bg-ink p-6 text-[#f3ebe0] sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14">
        <div className="min-w-0">
          <h2 id="ajakan-judul" className="h-section">Mau konsultasi dulu?</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#f3ebe0]/75">Ceritakan ruangnya lewat WhatsApp. Konsultasi, survei lokasi, dan desain 3D gratis.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={buildWhatsAppLink(wa)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-2.5 rounded-lg bg-wa px-5 py-2 text-lg leading-tight font-bold text-white transition hover:brightness-110">
            <WhatsAppIcon className="size-6 shrink-0" /> Chat WhatsApp<span className="sr-only"> (tab baru)</span>
          </a>
          <Link href="/kontak" className="inline-flex min-h-13 items-center rounded-lg border border-[#f3ebe0]/35 px-5 py-2 text-lg leading-tight font-bold transition hover:border-[#f3ebe0]">
            Kirim ukuran ruang
          </Link>
        </div>
      </div>
    </section>
  );
}
