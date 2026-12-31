import { hasWa } from '@/lib/whatsapp';
// Ikon SVG sederhana (garis), semua dekoratif kecuali diberi label oleh pemakai
type P = { className?: string };

const line = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const ThreadsIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.19 23.5h-.01c-3.48-.02-6.15-1.17-7.95-3.4C2.64 18.1 1.82 15.33 1.79 11.9v-.02c.03-3.43.85-6.2 2.44-8.18C6.03 1.47 8.7.32 12.18.3h.02c2.67.02 4.9.7 6.63 2.04 1.63 1.25 2.77 3.04 3.4 5.3l-1.98.55c-1.07-3.84-3.79-5.8-8.06-5.83-2.82.02-4.95.9-6.34 2.63-1.3 1.62-1.97 3.96-2 6.96.03 3 .7 5.34 2 6.96 1.39 1.73 3.52 2.61 6.34 2.63 2.54-.02 4.22-.61 5.62-1.98 1.6-1.56 1.57-3.48 1.06-4.65-.3-.69-.85-1.26-1.59-1.7-.19 1.31-.6 2.38-1.25 3.18-.86 1.08-2.08 1.67-3.63 1.75-1.17.06-2.3-.21-3.17-.79-1.04-.68-1.64-1.72-1.71-2.93-.06-1.17.4-2.25 1.3-3.04.87-.75 2.08-1.19 3.5-1.27 1.05-.06 2.03-.01 2.94.14-.12-.73-.37-1.3-.74-1.72-.51-.58-1.3-.88-2.35-.89h-.03c-.84 0-1.98.23-2.71 1.31l-1.73-1.16c.97-1.44 2.55-2.24 4.44-2.24h.04c3.16.02 5.05 1.96 5.24 5.34.11.05.21.1.32.15 1.47.69 2.54 1.74 3.1 3.03.79 1.8.86 4.74-1.53 7.08-1.83 1.79-4.05 2.6-7.2 2.62Zm.99-11.64c-.24 0-.48.01-.73.02-1.82.1-2.95.94-2.89 2.12.07 1.25 1.44 1.83 2.76 1.76 1.21-.06 2.79-.54 3.05-3.67-.67-.15-1.4-.23-2.19-.23Z" />
  </svg>
);

export const TikTokIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
    <path d="M14 3c.3 2.6 2.2 4.6 5 4.8" />
  </svg>
);

export const FacebookIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M14.5 21v-7.5H17l.5-3h-3V8.7c0-.9.4-1.5 1.6-1.5h1.5V4.6c-.3 0-1.2-.1-2.3-.1-2.4 0-3.8 1.4-3.8 4V10.5H9v3h2.5V21" />
  </svg>
);

export const CloseIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowIcon = ({ className, dir = 'right' }: P & { dir?: 'left' | 'right' }) => (
  <svg {...line} className={className}>
    <path d={dir === 'right' ? 'M5 12h14m-6-6 6 6-6 6' : 'M19 12H5m6-6-6 6 6 6'} />
  </svg>
);

export const CheckIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const PinIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const LinkIcon = ({ className }: P) => (
  <svg {...line} className={className}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

export const ServiceIcon = ({ name, className }: P & { name: string }) => {
  const paths: Record<string, React.ReactNode> = {
    rumah: (
      <>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    renovasi: (
      <>
        <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5Z" />
      </>
    ),
    interior: (
      <>
        <path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
        <path d="M4 15h16M6 18v2M18 18v2M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
      </>
    ),
    taman: (
      <>
        <path d="M12 21v-8" />
        <path d="M12 13c-4 0-6-2.5-6-6 3.5 0 6 2 6 6Z" />
        <path d="M12 13c4 0 6-2.5 6-6-3.5 0-6 2-6 6Z" />
        <path d="M5 21h14" />
      </>
    ),
    material: (
      <>
        <rect x="3" y="13" width="8" height="5" />
        <rect x="13" y="13" width="8" height="5" />
        <rect x="8" y="7" width="8" height="5" />
      </>
    ),
  };
  return (
    <svg {...line} className={className}>
      {paths[name]}
    </svg>
  );
};

/** Ikon saluran kontak: WhatsApp bila nomor tersedia, selain itu Instagram */
export const ContactIcon = (props: P) =>
  hasWa ? <WhatsAppIcon {...props} /> : <InstagramIcon {...props} />;
