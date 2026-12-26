# KMB Furniture

Website katalog statis (Next.js static export). Semua pemesanan lewat WhatsApp, tanpa backend.

| Halaman      | Isi                                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `/`          | Foto pembuka berganti, rancang sofa dan bufet 3D, produk pilihan, servis sofa, video workshop, tujuan pengiriman |
| `/katalog/`  | 100 produk: kategori, pencarian, simpanan, dan video Instagram                                                   |
| `/pesan/`    | Cara pesan, penyusun pesan WhatsApp, tanya jawab, kontak dan peta                                                |
| `/p/<slug>/` | Halaman share per produk supaya link di WhatsApp tampil bergambar                                                |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Mengubah isi

- Kontak, alamat, nomor WhatsApp: `src/lib/config.ts` atau variabel `NEXT_PUBLIC_*`.
- Produk: ubah `scripts/kmb-assets/katalog.txt`, lalu `npm run katalog` (menulis `src/data/products.ts`,
  `src/data/stories.ts`, `public/produk`, dan `public/video`) dan `npm run og` (gambar share).
  Jangan ubah `products.ts` dengan tangan.
- 3D: pilihan di `src/lib/sofa.ts` dan `src/lib/bufet.ts`, adegan di `src/lib/panggung3d.ts`.
- Logo: `scripts/kmb-assets/logo-asli.jpg` dipotong dan dibuang latarnya oleh `scripts/kmb-assets/logo.py`.

Foto dan video mentah ada di `assets kmb_furniture/` dan tidak ikut ke git.

## Deploy

Vercel memakai `vercel.json` (Root Directory: `kmb_furniture`). Header keamanan untuk hosting lain ada di `public/_headers`.

- Foto pembuka Beranda: `python scripts/kmb-assets/hero.py`, teks dan urutannya di `src/components/HeroFoto.tsx`.
