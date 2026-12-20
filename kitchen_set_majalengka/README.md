# Kitchen Set Majalengka – Website Portofolio

Website statis untuk **Kitchen Set Majalengka**, pembuat kitchen set PVC & aluminium, lemari, kamar set, dan backdrop TV custom.
Konten dari Instagram [@kitchen_set_majalengka](https://www.instagram.com/kitchen_set_majalengka/) 2023 – Des 2026.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto, video, dan gambar share dari "assets kitchen_set_majalengka" ke public/
```

## Catatan konten

- **Nomor WhatsApp belum ada** (tidak tercantum di bio maupun caption). Isi `DEFAULT_WA_NUMBER` di `src/lib/config.ts`; selama kosong,
  semua tombol membuka DM Instagram.
- Alamat workshop, jam buka, dan logo juga belum ada. Logo sekarang adalah tanda sementara (`src/components/Logo.tsx`).
- Daerah layanan (Majalengka, Indramayu, Cirebon) dari caption dan hashtag pemilik. TODO: minta pemilik mengecek.
- Postingan inspirasi/repost yang bukan pesanan sendiri tidak dipakai. Nama pelanggan tidak ditampilkan.
- Semua isi: `src/data/mjl.ts`. Pilihan foto per proyek: `scripts/mjl-assets/build.py`.

## Deploy

Vercel: Root Directory `kitchen_set_majalengka`, nama project `porto-kitchensetmajalengka`. Bila alamatnya lain, ubah `url` di
`src/lib/config.ts` dan `public/robots.txt`.
