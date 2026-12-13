'use client';

// Pop-up detail untuk sorotan (Produksi, Packing, Pengiriman, dll): galeri foto/video di kiri, penjelasan di kanan.
import { DetailModal } from './DetailModal';
import { WaComposer, type Topic } from './WaComposer';

const storyTopics: Topic[] = [
  { id: 'mirip', label: 'Pesan yang mirip', ask: 'Saya ingin pesan model yang mirip, bisa dibantu?' },
  { id: 'harga', label: 'Tanya harga', ask: 'Boleh info kisaran harganya?' },
  { id: 'bahan', label: 'Pilihan bahan', ask: 'Pilihan bahan dan warnanya apa saja?' },
  { id: 'waktu', label: 'Lama pengerjaan', ask: 'Berapa lama waktu pengerjaannya?' },
];
import type { HighlightItem } from '@/data/media.generated';

export type StoryData = { slug: string; name: string; title: string; text: string; points: string[]; items: HighlightItem[] };

export function StoryModal({ story, start, onClose }: { story: StoryData | null; start: number; onClose: () => void }) {
  const images = (story?.items ?? []).map((it, i) => ({
    src: it.src,
    thumb: it.poster,
    video: it.type === 'video',
    badge: it.type === 'video' ? (it.audio ? 'Video bersuara' : 'Video') : undefined,
    alt: `${story?.name} – ${it.type === 'video' ? 'video' : 'foto'} ${i + 1}`,
  }));
  const nVideo = images.filter((m) => m.video).length;

  return (
    <DetailModal key={`${story?.slug}-${start}`} open={!!story} onClose={onClose} images={images} initial={start} labelledBy="modal-story" portrait>
      {story && (
        <>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-text uppercase">{story.name}</p>
          <h3 id="modal-story" className="mt-3 font-display text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-tight font-medium tracking-tight text-balance">
            {story.title}
          </h3>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{story.text}</p>
          <ul className="mt-6 grid gap-3 border-y border-line py-5">
            {story.points.map((p) => (
              <li key={p} className="flex gap-3 text-[1.02rem]">
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-xs text-accent-ink">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            {images.length - nVideo} foto · {nVideo} video. Tekan panah atau gambar kecil di bawah galeri untuk melihat yang lain.
          </p>
          <WaComposer
            intro={`saya melihat "${story.title}" di website.`}
            topics={storyTopics}
            fields={['Kota tujuan kirim (opsional)', 'Model / ukuran yang diinginkan (opsional)']}
          />
        </>
      )}
    </DetailModal>
  );
}
