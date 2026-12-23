import Link from 'next/link';

export const metadata = { title: 'Halaman tidak ditemukan | Re Rent' };

export default function TidakDitemukan() {
  return (
    <section className="wrap py-24">
      <h1 className="h-section">Halaman ini tidak ada</h1>
      <p className="mt-4 text-lg text-muted">Alamatnya mungkin salah ketik. Daftar kamera dan harganya ada di sini.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/kamera" className="tombol tombol-utama">Lihat kamera & harga</Link>
        <Link href="/" className="tombol tombol-garis">Ke beranda</Link>
      </div>
    </section>
  );
}
