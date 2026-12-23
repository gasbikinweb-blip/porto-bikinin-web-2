# Re Rent Rental Kamera Kulon Progo

Website statis 3 halaman (Paket Bulan) untuk **Re Rent / Nobon Cell**, rental kamera di pojok perempatan Nagung, Bendungan, Kulon Progo.
Semua booking lewat WhatsApp 0813-4129-3090. Next.js 16 (`output: 'export'`), TypeScript, Tailwind CSS v4, tanpa backend.

| Halaman | Isi |
|---|---|
| `/` | Cincin bukaan lensa (Paket Bokeh / Paket Murah), rak kamera, isi tas, contoh hasil, cara sewa, lokasi |
| `/kamera` | Harga 6, 12, 24 jam untuk 11 paket kamera, 3 lensa, 1 tripod. Harga bisa diketuk untuk booking |
| `/booking` | Form booking ke WhatsApp, syarat sewa, peta, tanya jawab |

## Perintah

```bash
npm install
npm run dev
npm run build            # hasil di out/
npm run aset             # olah ulang foto dari "assets rentalkamera/" (Python: opencv-python-headless numpy pillow)
node scripts/ikon.mjs    # ikon tab dan og.jpg
```

## Mengubah isi

- Harga, unit, syarat, FAQ: `src/data/rental.ts`. Ubah sekali, semua halaman dan form ikut.
- Nomor WA, alamat, peta: `src/lib/config.ts`.
- Link langsung ke form: `/booking?unit=murah-700d&durasi=12`.

## Desain

Tema meja fotografer: foto cetak berbingkai putih, contact sheet yang dilingkari spidol, label harga gantung, dan nota sewa.
Arah ini dari referensi Pinterest "Contact sheet art" dan "Photography zine". Judul Dela Gothic One, teks Zen Kaku Gothic New.
Font disimpan di `src/fonts/` (huruf latin saja, lisensi SIL Open Font License). Jangan kembalikan ke `next/font/google`: ratusan potongan huruf Jepang ikut terunduh.
Tulisan spidol (`.spidol`, `Coretan.tsx`) hanya dipakai di atas foto dan penanda nomor.

Animasi scroll: beri kelas `adegan` pada bagian, lalu `a-taruh`, `a-ayun`, `a-lempar`, dan lainnya pada bendanya (`globals.css`). Mati otomatis kalau pengunjung memilih gerakan dikurangi.

Tombol unduh memakai gambar asli klien di `public/daftar-harga-re-rent.jpg` (pratinjau `public/foto/daftar-harga.webp`). Kalau harga di `rental.ts` berubah, ganti juga kedua gambar ini.

## Catatan

- Form tidak menyimpan data dan tidak mengunci jadwal. Admin mengonfirmasi lewat WhatsApp.
- Sewa lebih dari 24 jam tidak ada di daftar harga, jadi totalnya diminta ke admin.
- Contoh hasil foto: Razi (X-A10) dan adit.syahfiar (700D), nama dari caption Instagram. TODO: minta izin sebelum dipakai resmi.
