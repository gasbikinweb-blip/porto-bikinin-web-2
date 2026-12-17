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

- WhatsApp 0823 1746 8303 dan email berandarsitek@gmail.com dari profil WhatsApp Business pemilik. Bila `DEFAULT_WA_NUMBER` di
  `src/lib/config.ts` dikosongkan, semua tombol kontak otomatis membuka DM Instagram (pesan dari form disalin dulu).
- Lokasi diambil dari hashtag yang paling sering dipakai (#arsitektasikmalaya, #arsitekciamis, #arsitekbandung); alamat lengkap belum ada.
- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/proyek` dan `public/sorotan`.
- Data proyek, layanan, proses, sorotan, FAQ: `src/data/beranda.ts`. Poster kutipan/grafis dan sorotan "Introduce" tidak dipakai sebagai karya.
- Logo resmi tanda "B" dari pemilik (`scripts/beranda-assets/logo-b.jpg`), latarnya dihapus jadi `public/brand/mark-*.png`.
- Penjelasan sorotan bersifat umum (TODO: minta pemilik mengecek). Tidak ada harga, angka, atau testimoni karangan.

## Pratinjau link proyek di WhatsApp
Link proyek yang dikirim dari pop-up memakai halaman share `/p/<slug>/` (berisi `og:image` foto proyek) supaya di WhatsApp
tampil sebagai kartu bergambar, lalu otomatis membuka pop-up proyek di beranda. Gambar share dibuat oleh
`python scripts/beranda-assets/og-proyek.py` ke `public/og/proyek/` (jalankan ulang bila daftar proyek berubah).
