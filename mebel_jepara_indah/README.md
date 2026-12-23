# Mebel Jepara Indah

Website katalog statis (Next.js, `output: export`) untuk Mebel Jepara Indah, Jepara. Pemesanan lewat WhatsApp.
Paket Bulan: 3 halaman (Beranda, Koleksi, Cara pesan & kontak) dan 100 model.

## Jalankan

```
npm install
npm run dev      # pengembangan
npm run build    # hasil di out/
npm run lint
npm run typecheck
```

## Ubah isi

| Yang diubah | File |
| --- | --- |
| Nomor WhatsApp, alamat website | `src/lib/config.ts` atau `.env` (lihat `.env.example`) |
| Model, alamat, tahap pesan, FAQ | `src/data/mebel.ts` |
| Batas ukuran, warna, kaki, kursi di studio 3D | `src/lib/papan.ts` |
| Bentuk 3D dan ruangannya | `src/lib/studio.ts` |
| Warna dan font | `src/app/globals.css`, `src/app/layout.tsx` |

`asli: true` pada model berarti fotonya diambil di workshop sendiri (label "Workshop" di Koleksi).

## Gambar dan video

Foto asli ada di `assets mebel_jepara_indah/` dan tidak ikut ke Git. Yang ikut hanya versi kecil di `public/`.

```
python scripts/aset/build.py --baru   # olah yang belum ada
python scripts/aset/og-koleksi.py     # gambar saat link dibagikan
python scripts/aset/logo.py           # logo dan ikon
```

Logo asli dari pemilik ada di `scripts/aset/logo-asli.webp`. Video memakai suara aslinya; olah ulang videonya saja dengan `python scripts/aset/build.py --video`.

## Deploy (Vercel)

Root Directory: `mebel_jepara_indah`. Pengaturan lain sudah ada di `vercel.json`.
