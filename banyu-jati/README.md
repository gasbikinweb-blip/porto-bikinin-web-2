# Banyujati Furniture – Website Portofolio

Website statis untuk **Banyujati Furniture Jepara**, furniture kayu jati langsung dari pengrajin di Surodadi, Kedung, Jepara.
Konten dari Instagram [@banyujati_furniture_jepara](https://www.instagram.com/banyujati_furniture_jepara/): 47 post (2020 – Des 2026)
menjadi 28 produk, ditambah 13 sorotan. Semua pemesanan lewat WhatsApp (0859 5675 0803).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets banyu-jati/banyujati_furniture_jepara" ke public/
```

## Catatan konten

- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, sorotan, FAQ: `src/data/banyu.ts`. Produk tanpa caption diberi nama sesuai fotonya (TODO: cek ke pemilik).
- Poster berisi harga sengaja tidak ditampilkan; postingan pribadi lama (2020) dilewati.
- Tidak ada sorotan testimoni di Instagram-nya, jadi bagian testimoni dihapus (tidak ada testimoni karangan).
- Logo asli dari pemilik (`Logo.jpeg`), latar dihapus jadi `public/brand/`.
