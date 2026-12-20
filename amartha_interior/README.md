# Amartha Interior – Website Portofolio

Website statis untuk **Amartha Interior**, pembuat kitchen set, wardrobe, backdrop TV, dan interior usaha custom dengan workshop sendiri
di Jombang. Konten dari Instagram [@amartha_interior](https://www.instagram.com/amartha_interior/) Okt 2024 – Des 2026.

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, Font Awesome. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets amartha_interior" ke public/
python scripts/amartha-assets/og-proyek.py   # gambar share WhatsApp (jalankan ulang bila daftar proyek berubah)
```

## Catatan konten

- WhatsApp 0856-0478-7989 dari caption & poster 2025–2026 (caption 2024 memakai 0858-8888-3337, tidak dipakai).
- Alamat Jl. Raya Gudo No. 1 Jombang dan jam buka Senin–Sabtu 08.00–16.00 dari sorotan "Workshop" di Instagram.
- Harga di sorotan "Promo" sengaja tidak ditampilkan karena masa berlakunya tidak diketahui.
- Proyek berawalan `desain-` tampak berupa gambar 3D sehingga diberi label "Konsep desain" (TODO: minta pemilik mengecek).
- Slide sebelum/sesudah dipotong dari poster Instagram; tulisan "Before/After" di atas foto ditutup, isinya tidak diubah.
- Semua isi: `src/data/amartha.ts`. Pilihan foto per proyek: `scripts/amartha-assets/build.py`.
- Logo ditelusuri sebagai vektor dari file asli pemilik (`scripts/amartha-assets/logo-asli.jpg`), warnanya mengikuti tema.

## Deploy

Vercel: Root Directory `amartha_interior`, nama project `porto-amarthainterior`. Bila alamatnya lain, ubah `url` di `src/lib/config.ts`
dan `public/robots.txt`, atau isi `NEXT_PUBLIC_SITE_URL`.
