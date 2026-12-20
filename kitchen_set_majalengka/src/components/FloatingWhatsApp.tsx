import { ContactIcon } from './icons';
import { buildWhatsAppLink, generalMessage, hasWa, kontak } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${kontak.name} Kitchen Set Majalengka (tab baru)`}
      className={`${hasWa ? 'wa-pulse bg-wa text-white' : 'bg-accent text-accent-ink'} fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full shadow-lg hover:brightness-110 sm:right-6 sm:bottom-6`}
    >
      <ContactIcon className="size-7" />
    </a>
  );
}
