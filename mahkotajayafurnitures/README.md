# Mahkota Jaya Furniture – Website Portofolio

Website statis untuk **Mahkota Jaya Furniture**, workshop furniture custom di Jl. Bawu – Batealit RT 31/06, Jepara:
stainless steel gold & silver, top marmer import, dan kayu jati.
Konten dari Instagram [@mahkotajayafurnitures](https://www.instagram.com/mahkotajayafurnitures/): 115 post (Sep – Des 2026)
menjadi 17 produk, ditambah 14 sorotan. Satu halaman; semua pemesanan lewat WhatsApp (0823-2723-7369).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets mahkotajayafurnitures/mahkotajayafurnitures" ke public/
```

## Catatan konten

- Bahan mentah Instagram (`assets mahkotajayafurnitures/`) dan salinan template lama (`_template-lama/`) tidak di-commit; hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, material, sorotan, FAQ: `src/data/mahkota.ts`. Nama produk dari caption & foto (TODO: cek ke pemilik).
- Postingan katalog berharga (DerfD99H_5q) tidak ditampilkan. Tidak ada harga, angka, atau testimoni karangan.
- Nomor WA: caption lama memakai 0823-2723-6369, caption terbaru & INFORMASI.txt memakai 0823-2723-7369 (yang dipakai).
- Logo asli dari pemilik, latar krem dihapus jadi `public/brand/` (versi gelap & gading).
