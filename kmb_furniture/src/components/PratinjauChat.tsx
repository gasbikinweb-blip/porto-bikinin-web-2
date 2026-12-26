// Pratinjau pesan WhatsApp: kartu link bergambar dan teksnya, seperti yang akan dilihat pengunjung di WhatsApp.
import Image from 'next/image';
import { siteConfig } from '@/lib/config';

type Props = { pesan: string; kartu?: { gambar: string; judul: string } };

export function PratinjauChat({ pesan, kartu }: Props) {
  return (
    <div className="rounded-xl bg-[#e4ddc9] p-3 text-[#1d1b18] sm:p-4">
      <div className="ml-auto w-fit max-w-[24rem] rounded-xl bg-[#d9fdd3] p-1.5 shadow-sm">
        {kartu && (
          <div className="overflow-hidden rounded-lg bg-[#c6efbf]">
            <Image
              src={kartu.gambar}
              alt=""
              width={1200}
              height={630}
              className="block aspect-[1200/630] w-full object-cover"
            />
            <p className="px-2.5 pt-2 leading-snug font-semibold [overflow-wrap:anywhere]">
              {kartu.judul}
            </p>
            <p className="px-2.5 pb-2 text-[0.85rem] break-all text-[#46604a]">
              {new URL(siteConfig.url).host}
            </p>
          </div>
        )}
        <p className="px-2 py-1.5 text-[0.95rem] leading-relaxed [overflow-wrap:anywhere] whitespace-pre-line">
          {pesan}
        </p>
      </div>
    </div>
  );
}
