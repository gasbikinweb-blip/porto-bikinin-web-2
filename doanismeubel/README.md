# Doanis Meubel – Website Portofolio

Website statis untuk **Doanis Meubel**, interior & custom furniture. Konten dari Instagram
[@doanismeubel](https://www.instagram.com/doanismeubel/) Jan – Des 2026: 191 post menjadi 65 produk, ditambah 10 sorotan
(owner, pengiriman, project cafe, konsul stainless, kursi bar, meja makan, meja stainless, marmer, PVC, sampel kain).
Semua pemesanan lewat WhatsApp (0895 3869 97783).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets doanismeubel/doanismeubel" ke public/
```

## Catatan konten

- Bahan mentah Instagram (sekitar 1 GB) tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, sorotan, FAQ: `src/data/doanis.ts`. Semua caption Instagram-nya sama, jadi nama & keterangan produk ditulis dari isi foto (TODO: minta pemilik mengecek).
- Tidak ada sorotan testimoni, jadi bagian testimoni tidak ditampilkan. Tidak ada harga atau angka karangan.
- Logo asli dari pemilik ("assets doanismeubel/logo", tidak di-commit), latar hitam dihapus jadi transparan di `public/brand/` (mark, wordmark, logo-stack, logo-h); dipakai sebagai mask agar warnanya ikut tema.
- Lokasi "Jepara, Jawa Tengah" diambil dari tagar #furniturejepara #mebeljepara di caption; alamat lengkap belum ada.
