# De Living Furniture – Website Portofolio

Website statis untuk **De Living Furniture (DLF)**, custom furniture kayu jati dari Jepara, Jawa Tengah. Konten dari Instagram
[@de.livingfurniture](https://www.instagram.com/de.livingfurniture/) Sep 2025 – Des 2026: 122 post menjadi 58 produk, ditambah
sorotan (Progres, Packing, Shipping, Testi, Payment, Meja makan, Meja TV, Rotan, Stok). Semua pemesanan lewat WhatsApp (0858 7900 4798).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets rezeki-megah-nusantara/de.livingfurniture" ke public/
```

## Catatan konten

- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, sorotan, FAQ: `src/data/delf.ts`. Nama, ukuran, dan material diambil dari caption; produk tanpa caption diberi nama sesuai fotonya.
- Poster "Promo Hemat" (berisi harga promo) sengaja tidak ditampilkan.
- Logo asli dari pemilik (`Logo.jpg` di folder aset) dipotong & dihapus latarnya jadi `public/brand/` (versi gelap & krem). Alamat lengkap belum ada, hanya "Jepara, Jawa Tengah".
- Penjelasan sorotan bersifat umum (TODO: minta pemilik mengecek).
