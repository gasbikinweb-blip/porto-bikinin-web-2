# REF Furniture

Website 14 halaman (Beranda, Proyek, Cara pesan & kontak, 6 layanan, 5 daerah) untuk REF Furniture, Bagelen, Purworejo. Next.js static export.

- `npm run dev` untuk mengedit, `npm run build` menghasilkan folder `out/`.
- Tambah proyek: daftarkan foto di `scripts/foto.json`, jalankan `npm run foto`, lalu isi teksnya di `src/data/ref.ts`.
- Nomor WhatsApp dan alamat situs: `src/lib/config.ts` atau `.env` (lihat `.env.example`).
- Halaman layanan (`/layanan/...`): isinya di `src/data/layanan.ts`. Halaman daerah (`/area/...`): `src/data/area.ts`. Proyeknya terisi otomatis dari kategori dan lokasi di `ref.ts`.
- Daerah baru sebaiknya dibuat setelah ada minimal 3 proyek di sana, dengan teks yang berbeda dari daerah lain.
- `sitemap.xml` dibuat otomatis saat build (`src/app/sitemap.ts`).
