import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';

type Props = { message?: string; children?: React.ReactNode; className?: string };

// Tombol WhatsApp standar; selalu membuka tab baru dengan rel aman
export function WhatsAppButton({
  message = generalMessage,
  children = 'Tanya lewat WhatsApp',
  className = '',
}: Props) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-accent px-6 text-center font-semibold text-background transition hover:bg-accent-strong max-[259px]:px-3 ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
      <span className="sr-only"> (membuka WhatsApp di tab baru)</span>
    </a>
  );
}
