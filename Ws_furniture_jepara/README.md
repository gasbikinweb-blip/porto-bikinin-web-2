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
- TODO tanya pemilik: logo, alamat lengkap, jam buka, dan apakah semua foto boleh dipakai (sebagian tampak seperti foto studio/repost).
- Caption sofa 240 cm menyebut dua bahan (rangka kayu karet dan kayu jati), jadi bahannya tidak ditulis.

## Deploy

Vercel: Root Directory `Ws_furniture_jepara`, nama project `porto-wsfurniturejepara`. Bila alamatnya lain, ubah `url` di
`src/lib/config.ts` dan `public/robots.txt`.
