# WS Furniture Jepara – Website Katalog

Website statis untuk **WS Furniture Jepara**, furniture kayu jati custom dan interior HPL.
Tema sama dengan `kitchen_set_majalengka`, isinya dari Instagram [@wsfurniture_jepara](https://www.instagram.com/wsfurniture_jepara/) Mar – Des 2026.

Tiga halaman (Paket Bulan): Beranda `/`, Koleksi `/koleksi/`, Cara pesan & kontak `/pesan/`. `/p/<slug>/` hanya halaman pengantar untuk kartu share WhatsApp (noindex).

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto, video, dan gambar share dari "assets Ws_furniture_jepara" ke public/
```

## Catatan konten

- Semua isi: `src/data/ws.ts`. Pilihan foto per model: `scripts/ws-assets/build.py`. Nomor WhatsApp: `src/lib/config.ts`.
- Bahan dan ukuran hanya ditulis bila disebut di caption. Chat pelanggan dan bukti transfer tidak dipakai.
- TODO tanya pemilik: file logo bersih (di logo kiriman masih ada sisa watermark samar), alamat lengkap, jam buka, dan apakah semua foto boleh dipakai (sebagian tampak seperti foto studio/repost).
- Caption sofa 240 cm menyebut dua bahan (rangka kayu karet dan kayu jati), jadi bahannya tidak ditulis.

## Deploy

Vercel: Root Directory `Ws_furniture_jepara`, nama project `porto-wsfurniturejepara`. Bila alamatnya lain, ubah `url` di
`src/lib/config.ts` dan `public/robots.txt`.

## Beranda

- Pembuka `AturUkuran.tsx` + `src/lib/panggung.ts` (three.js): furnitur 3D yang ukurannya bisa ditarik. Ukuran awal = model asli di koleksi; batas di `pilihan` hanya batas gambar, ubah bila pemilik punya batas sendiri.
- Tekstur kayu: `python scripts/ws-assets/serat.py`.
- `PenggarisSection.tsx`: lebar foto sebanding dengan panjang barang (cm dari caption).
- Logo: `python scripts/ws-assets/logo.py`, lalu `python scripts/ws-assets/og-koleksi.py` untuk gambar share.
