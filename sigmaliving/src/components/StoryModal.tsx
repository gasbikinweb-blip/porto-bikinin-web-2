'use client';

// Pop-up detail untuk sorotan & proses kerja: galeri foto/video di kiri, penjelasan di kanan.
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { DetailModal } from './DetailModal';
import { ContactIcon } from './icons';
import { buildWhatsAppLink, hasWa, kontak } from '@/lib/whatsapp';
import { siteConfig } from '@/lib/config';
import type { Media } from '@/data/media.generated';

export type StoryData = {
  slug: string;
  name: string;
  title: string;
  text: string;
  points: string[];
  items: (Media & { poster: string })[];
};

export function StoryModal({
  story,
  start,
  onClose,
}: {
  story: StoryData | null;
  start: number;
  onClose: () => void;
}) {
  const images = (story?.items ?? []).map((it, i) => ({
    src: it.src,
    thumb: it.thumb,
    video: it.type === 'video',
    badge: it.type === 'video' ? (it.audio ? 'Video bersuara' : 'Video') : undefined,
    alt: `${story?.name} – ${it.type === 'video' ? 'video' : 'foto'} ${i + 1}`,
  }));
  const nVideo = images.filter((m) => m.video).length;

  return (
    <DetailModal
      key={`${story?.slug}-${start}`}
      open={!!story}
      onClose={onClose}
      images={images}
      initial={start}
      labelledBy="modal-story"
      portrait
    >
      {story && (
        <>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-text uppercase">
            {story.name}
          </p>
          <h3
            id="modal-story"
            className="mt-3 font-display text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-tight tracking-tight text-balance"
          >
            {story.title}
          </h3>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{story.text}</p>
          <ul className="mt-6 grid gap-3 border-y border-line py-5">
            {story.points.map((p) => (
              <li key={p} className="flex gap-3 text-[1.02rem]">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-xs text-accent-ink"
                >
                  <FontAwesomeIcon icon={faCheck} className="size-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            {images.length - nVideo} foto · {nVideo} video. Tekan panah atau gambar kecil di bawah
            galeri untuk melihat yang lain.
          </p>
          <a
            href={buildWhatsAppLink(
              `Halo ${siteConfig.name}, saya melihat "${story.title}" di website dan ingin bertanya.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-lg ${hasWa ? 'bg-wa text-white' : 'bg-accent text-accent-ink'} px-6 text-base font-semibold transition hover:brightness-110 sm:w-auto`}
          >
            <ContactIcon className="size-6" />
            Tanya lewat {kontak.name}
            <span className="sr-only"> (tab baru)</span>
          </a>
        </>
      )}
    </DetailModal>
  );
}
