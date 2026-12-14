# Woodperfectin – Website Portofolio

Website statis untuk **Woodperfectin** (Crafted with Perfection), jasa build interior & furniture residensial: kitchen set, wardrobe, kamar tidur, kamar anak, ruang keluarga, hingga interior kafe. Proyek di Surabaya, Madura, Kediri, Jakarta, Kalimantan, dan Bali.
Konten dari Instagram [@woodperfectin](https://www.instagram.com/woodperfectin/): 132 post (Jan 2024 – Des 2026)
menjadi 31 proyek & produk, ditambah 8 sorotan. Satu halaman; semua konsultasi lewat WhatsApp (0821-3642-0648).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets-src/woodperfectin" ke public/
```

## Catatan konten

- Bahan mentah Instagram (`assets-src/`), folder `Logo/`, dan template lama (`_template-lama/`) tidak di-commit; hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data proyek, sorotan, FAQ: `src/data/wood.ts`. Nama proyek & kota diambil dari caption (TODO: cek ke pemilik).
- Sorotan bernama akun (mis. @owner_imd_glow) adalah dokumentasi proyek klien yang di-tag, bukan testimoni. Tidak ada testimoni karangan.
- Belum ada logo resmi Woodperfectin (folder `Logo/` berisi logo template lain), jadi dipakai wordmark sementara di `src/components/Logo.tsx`.
- Alamat workshop, email, dan marketplace belum ada di Instagram, jadi tidak ditampilkan.
