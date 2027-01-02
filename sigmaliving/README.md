# Sigma Living – Website Portofolio

Website statis untuk **Sigma Living**, kontraktor dan interior di Tuban, Jawa Timur. Konten dari Instagram
[@sigmaliving00](https://www.instagram.com/sigmaliving00/) (Nov 2021 – Des 2026). Semua kontak lewat WhatsApp 0813 6935 2945.

Tiga halaman utama (Beranda, Proyek, Cara kerja & kontak), 41 proyek, dan 41 halaman share `/p/<slug>/`.

## Ruang 3D di Beranda

Satu ruang dibangun lima tahap, dari bata sampai furnitur, lalu dipilih warna panel, plafon, dan lampunya. Tiga ruangnya meniru proyek
yang sudah jadi. Pesan WhatsApp-nya membawa link `/#rakit=<ruang>.<panel>.<plafon>.<lampu>.<lebar>x<panjang>x<tinggi>` yang membuka pilihan yang sama.

- `src/lib/rakit.ts`: pilihan dan kode link. `src/lib/panggung.ts`: gambar 3D (three.js).
- Ukuran ruang bisa digeser (lebar 3–6 m, panjang 2,4–4,5 m, tinggi 2,6–3,4 m); furnitur mengikuti. Link dalam desimeter: `44x30x28`.
- `rakitProyek` di `rakit.ts` menghubungkan 8 proyek ke ruang 3D yang sejenis.
- Tanpa WebGL, gambarnya diganti foto proyek aslinya.

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, three.js. Tanpa backend.

## Perintah

```bash
npm install
npm run dev
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto, video, dan logo dari "assets sigmaliving" ke public/
npm run banding    # empat pasang foto sebelum/sesudah
npm run og         # gambar share 1200x630 (jalankan setelah nama atau foto proyek berubah)
```

## Catatan konten

- Bahan mentah Instagram (206 MB) tidak di-commit.
- Data proyek, layanan, FAQ: `src/data/katalog.ts`. Status `jadi` = foto/video di lokasi, `desain` = gambar rancangan 3D. Jangan dicampur.
- Nama pemilik rumah di caption tidak ditulis di website. Dua video sorotan (bengkel dan rumah 700 m²) memuat nama di dalam videonya. TODO: tanyakan ke pemilik.
- Unggahan 2021–2023 memakai nama Sigma Studio; ditulis "Desain Sigma Studio".
- Logo diambil dari video Instagram. TODO: minta berkas logo asli.
- TODO: alamat kantor/workshop, jangkauan di luar Tuban, dan domain.
