# Beranda Studio – Website Portofolio

Website statis untuk **Beranda Studio**, studio arsitek, desain interior, dan build dari Tasikmalaya (melayani Tasikmalaya, Ciamis,
Bandung, dan sekitarnya). Konten dari Instagram [@berandastudio](https://www.instagram.com/berandastudio/) Jan – Des 2026:
16 proyek (Rumah BD, A+P, Jingga, Biru, Alineea, Kedua, SN, Dandelion, RR, ATD, LD, AR, P+, Fasad Terakota, kamar, Lovelo Kost),
video proses kerja (konsultasi, site survey, pembangunan), dan sorotan (fasad, arsitektur, interior, animasi, visualisasi, info arsitektur).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, Font Awesome. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "berandastudio/berandastudio" ke public/
```

## Catatan konten

- **Nomor WhatsApp belum ada** di caption/sorotan. Selama `DEFAULT_WA_NUMBER` di `src/lib/config.ts` (atau `NEXT_PUBLIC_WA_NUMBER`) kosong,
  semua tombol kontak membuka DM Instagram dan pesan dari form disalin otomatis. Isi nomornya dan semua tombol berubah ke WhatsApp.
- Lokasi diambil dari hashtag yang paling sering dipakai (#arsitektasikmalaya, #arsitekciamis, #arsitekbandung); alamat lengkap belum ada.
- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/proyek` dan `public/sorotan`.
- Data proyek, layanan, proses, sorotan, FAQ: `src/data/beranda.ts`. Poster kutipan/grafis dan sorotan "Introduce" tidak dipakai sebagai karya.
- Logo asli (wordmark tulisan tangan) diambil dari post Instagram dan dihapus latarnya → `public/brand/`.
- Penjelasan sorotan bersifat umum (TODO: minta pemilik mengecek). Tidak ada harga, angka, atau testimoni karangan.
