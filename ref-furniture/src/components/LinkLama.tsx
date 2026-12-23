'use client';

// Link versi satu halaman (#produk-..., #kategori-..., #kontak, dst) yang sudah terlanjur dibagikan diarahkan ke halaman barunya.
import { useEffect } from 'react';

export function LinkLama() {
  useEffect(() => {
    const h = location.hash;
    if (/^#(produk-|kategori-|koleksi$|sorotan$)/.test(h)) location.replace(`/proyek${h}`);
    else if (/^#(proses|faq|kontak)$/.test(h)) location.replace(`/kontak${h}`);
  }, []);
  return null;
}
