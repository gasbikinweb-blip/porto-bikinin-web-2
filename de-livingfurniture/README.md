# De Living Furniture – Website Portofolio

Website statis untuk **De Living Furniture (DLF)**, custom furniture kayu jati dari Jepara, Jawa Tengah. Konten dari Instagram
[@de.livingfurniture](https://www.instagram.com/de.livingfurniture/) Sep 2025 – Des 2026. Semua pemesanan lewat WhatsApp (0858 7900 4798).

Paket Bulan: 3 halaman utama (Beranda, Koleksi, Cara pesan & kontak), 100 produk, dan 100 halaman share `/p/<slug>/`.

## Studio kabinet 3D

Pengunjung menyusun meja TV, bufet, nakas, atau lemari: ukuran, jumlah dan isi kolom, warna, kaki, dan ukuran TV. Pintu dan laci
bisa ditekan untuk dibuka. Hasilnya jadi pesan WhatsApp dan link `/#kabinet=...`.

- `src/lib/kabinet.ts`: pilihan, batas ukuran, dan kode link. `src/lib/studio.ts`: gambar 3D (three.js).
- `src/data/contoh.ts`: produk asli yang bisa dibuka di studio.
- Tanpa WebGL, studio diganti foto dan pengaturannya tetap bisa dipakai.

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, three.js. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets rezeki-megah-nusantara/de.livingfurniture" ke public/
npm run og         # gambar share 1200x630 di public/og (jalankan setelah nama atau foto produk berubah)
```

## Catatan konten

- Bahan mentah Instagram tidak di-commit (lihat `.gitignore`); hasil kompresi ada di `public/produk` dan `public/sorotan`.
- Data produk, sorotan, FAQ: `src/data/delf.ts`. Nama, ukuran, dan material diambil dari caption; produk tanpa caption diberi nama sesuai fotonya.
- Sorotan "Payment" sengaja tidak ditampilkan karena memuat nama dan rekening pelanggan. "Testi" juga tidak dipakai.
- Poster "Promo Hemat" (berisi harga promo) sengaja tidak ditampilkan.
- Logo asli dari pemilik (`Logo.jpg` di folder aset) dipotong & dihapus latarnya jadi `public/brand/` (versi gelap & krem). Alamat lengkap belum ada, hanya "Jepara, Jawa Tengah".
- Penjelasan sorotan bersifat umum (TODO: minta pemilik mengecek).
