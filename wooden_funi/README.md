# Wooden Furniture – Website Portofolio

Website statis untuk **Wooden Furniture**, furniture jati custom dari Jepara, Jawa Tengah. Konten dari Instagram
[@woodenfurni.id](https://www.instagram.com/woodenfurni.id/) Jul 2024 – Sep 2026. Semua pemesanan lewat WhatsApp (0858 1574 3987).

Paket Bulan: 3 halaman utama (Beranda, Koleksi, Cara pesan & kontak), 100 produk, dan 100 halaman share `/p/<slug>/`.

## Ruangan 3D

Pengunjung memilih jenis ruang, mengisi ukurannya, lalu menaruh barang bentuk maket (10 jenis) dan menggesernya. Website memberi tahu
kalau ada yang bertumpuk atau ruang geraknya kurang. Ini gambaran ukuran, bukan tiruan tiap produk.

- `src/lib/ruang.ts`: ukuran, cek muat, dan kode link `/#ruang=...` (tanpa 3D; diuji dengan `npm run uji`).
- `src/lib/maket.ts`: bentuk tiap jenis barang. `src/lib/denah.ts`: gambar dan kamera (three.js).
- `/#coba=<slug>` menaruh satu model dari Koleksi. Hanya model yang ukurannya tertulis dan jenisnya cocok (84 dari 100).
- Tanpa WebGL, gambarnya diganti foto dan pengaturannya tetap bisa dipakai.

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, three.js. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets woodenfurni-id/woodenfurni.id" ke public/
npm run og         # gambar share 1200x630 di public/og (jalankan setelah nama atau foto produk berubah)
```

## Catatan konten

- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, sorotan, FAQ: `src/data/katalog.ts`. Nama, ukuran, dan material diambil dari caption; produk tanpa caption diberi nama sesuai fotonya.
- Nomor WhatsApp di caption (0856 0277 8672) sudah terblokir menurut sorotan "INFO WA BARU"; website memakai nomor barunya.
- Bukti transfer, chat, pesanan Tokopedia, dan testimoni sengaja tidak dipakai karena memuat nama, rekening, atau alamat pelanggan. Berkas sorotan yang dipakai didaftar di `GALERI` (`scripts/aset/build.py`).
- Promo Agustus 2026 tidak ditampilkan karena sudah lewat.
- Logo dipotong dari foto Instagram (`public/brand/`). TODO: minta berkas logo asli ke pemilik.
- Alamat lengkap belum ada, hanya "Jepara, Jawa Tengah" dari caption "handmade products by Jepara artisans". TODO: konfirmasi ke pemilik.
