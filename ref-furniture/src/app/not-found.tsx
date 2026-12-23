import Link from 'next/link';

export const metadata = { title: 'Halaman tidak ditemukan | REF Furniture' };

export default function TidakDitemukan() {
  return (
    <section className="wrap flex flex-1 flex-col items-start justify-center pt-36 pb-24">
      <h1 className="h-section">Halaman ini tidak ada</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">Alamatnya mungkin berubah. Coba cari lewat daftar proyek.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/proyek" className="inline-flex min-h-13 items-center rounded-lg bg-accent px-5 text-lg font-bold text-accent-ink">Lihat proyek</Link>
        <Link href="/" className="inline-flex min-h-13 items-center rounded-lg border border-foreground/30 px-5 text-lg font-bold">Ke beranda</Link>
      </div>
    </section>
  );
}
