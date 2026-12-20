// Tanda sementara (kabinet atas, garis lampu, kabinet bawah) karena berkas logo pemilik belum ada. Ganti bila sudah ada.
// Warnanya mengikuti teks. light = selalu terang, full = versi besar untuk footer.
export function Logo({
  className = '',
  light = false,
  full = false,
}: {
  className?: string;
  light?: boolean;
  full?: boolean;
}) {
  return (
    <span
      className={`inline-flex ${full ? 'flex-col items-start gap-4' : 'items-center gap-3'} ${light ? 'text-[#f1f2f4]' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 48 40"
        aria-hidden="true"
        className={`w-auto shrink-0 ${full ? 'h-12' : 'h-7 sm:h-8'}`}
        fill="currentColor"
      >
        <path d="M0 0h22v14H0zM26 0h22v14H26zM0 25h13v15H0zM17 25h14v15H17zM35 25h13v15H35z" />
        <path d="M0 18h48v3H0z" fill="#f5b041" />
      </svg>
      <span
        className={`font-medium ${full ? 'text-xl' : 'whitespace-nowrap hidden text-[1.02rem] min-[380px]:block'}`}
      >
        Kitchen Set Majalengka
      </span>
    </span>
  );
}
