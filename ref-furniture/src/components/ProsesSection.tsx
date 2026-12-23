import Image from 'next/image';
import { WaComposer } from './WaComposer';
import { steps } from '@/data/ref';

// Foto tiap langkah diambil dari aset nyata
const stepImages = ['/foto/dapur-japandi-cangkrep-3-kecil.webp', '/foto/dapur-segaris-sedayu-1-kecil.webp', '/foto/kamar-utama-palagan-5-kecil.webp', '/workshop/09.webp', '/foto/kamar-utama-palagan-2-kecil.webp'];

const prosesTopics = [
  { id: 'konsultasi', label: 'Mau konsultasi', ask: 'Saya mau konsultasi dulu soal interior.' },
  { id: 'referensi', label: 'Kirim referensi', ask: 'Saya punya foto referensi yang ingin dibuatkan.' },
  { id: 'survei', label: 'Minta survei', ask: 'Saya ingin minta survei ke lokasi.' },
  { id: 'desain', label: 'Desain 3D', ask: 'Saya ingin dibuatkan desain 3D.' },
  { id: 'harga', label: 'Perkiraan harga', ask: 'Saya ingin minta perkiraan harga.' },
];

export function ProsesSection() {
  return (
    <section id="proses" className="wrap py-20 sm:py-28">
      <div className="reveal grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="eyebrow">Cara pesan</p>
          <h2 className="h-section mt-4">Lima langkah, mulai dari WhatsApp</h2>
        </div>
        <p className="text-[1.05rem] leading-relaxed text-muted">Tidak perlu daftar akun atau isi formulir panjang. Cukup kirim pesan, tim kami membantu sampai terpasang.</p>
      </div>
      <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
        <span aria-hidden="true" className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-line lg:block" />
        {steps.map((s, i) => {
          const img = stepImages[i];
          return (
            <li key={s.title} className="reveal group relative flex flex-col">
              <span className="relative z-10 grid size-14 place-items-center rounded-full bg-ink font-display text-xl text-gold ring-8 ring-background dark:bg-accent dark:text-accent-ink">
                {i + 1}
              </span>
              <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-[1.25rem] bg-surface ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/10">
                {img && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                    <Image src={img} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.4rem] leading-tight lg:text-[1.1rem] xl:text-[1.4rem]">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="reveal mt-12 grid grid-cols-1 overflow-hidden rounded-[1.5rem] bg-ink text-[#f3ebe0] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-8 xl:p-10">
          <p className="eyebrow !text-gold">Mulai dari langkah pertama</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.3rem)] leading-tight [overflow-wrap:anywhere]">Lihat dulu pesan Anda, baru kirim ke WhatsApp.</p>
          <p className="mt-4 max-w-md leading-relaxed text-[#f3ebe0]/70">
            Pilih kebutuhan Anda, isi lokasi dan catatan seperlunya. Pratinjau di samping menunjukkan persis pesan yang akan masuk ke WhatsApp kami.
          </p>
        </div>
        <div className="min-w-0 bg-background p-4 text-foreground sm:p-8 lg:m-3 lg:rounded-[1.4rem]">
          <div className="-mt-4">
            <WaComposer intro="saya sudah lihat website-nya." topics={prosesTopics} />
          </div>
        </div>
      </div>
    </section>
  );
}
