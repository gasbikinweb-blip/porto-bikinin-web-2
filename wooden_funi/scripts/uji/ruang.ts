// Uji hitungan perancang ruangan: npm run uji
import assert from 'node:assert/strict';
import { products } from '../../src/data/katalog';
import {
  barangBaru,
  barangTeks,
  celah,
  dariKode,
  dariProduk,
  infoBarang,
  keKode,
  periksa,
  ruangAwal,
  ruangUntuk,
  tambah,
  ubahBarang,
  ubahUkuran,
  type Ruang,
} from '../../src/lib/ruang';

// Ruang bawaan: semua barang masuk, tanpa masalah, dan kode linknya bolak-balik sama
for (const r of Object.values(ruangAwal)) {
  assert.deepEqual(periksa(r), [], r.jenis);
  assert.equal(r.barang.length, { makan: 2, kamar: 4, keluarga: 3 }[r.jenis]);
  assert.equal(keKode(dariKode(keKode(r))!), keKode(r));
}
// Jarak: meja 100 x 60 tanpa kursi di tengah ruang 300 x 300
let r: Ruang = { jenis: 'makan', p: 300, l: 300, warna: 0, barang: [] };
r.barang = [barangBaru('makan', { id: 1, p: 100, l: 80, kursi: 0, x: 150, z: 150 })];
assert.deepEqual(
  celah(r, r.barang[0]!).map((c) => c.cm),
  [110, 100, 110, 100],
);
r = ubahBarang(r, 1, { arah: 1 });
assert.deepEqual(
  celah(r, r.barang[0]!).map((c) => c.cm),
  [100, 110, 100, 110],
);
// Bertumpuk dan tidak muat terdeteksi
r.barang.push(barangBaru('bufet', { id: 2, x: 150, z: 150 }));
assert.match(periksa(r)[0]!.judul, /bertumpuk/);
const sempit = ubahUkuran({ ...ruangAwal.kamar }, { p: 200, l: 200 });
assert.ok(periksa(sempit).some((m) => m.berat));
// Ruang penuh: tidak dipaksakan
assert.equal(tambah({ ...r, p: 200, l: 200, barang: [] }, barangBaru('sofa', { p: 300 })), null);
// Tiap jenis barang bisa ditaruh di ruang kosong mana pun
for (const q of Object.values(ruangAwal))
  for (const j of Object.keys(infoBarang) as (keyof typeof infoBarang)[]) {
    const h = tambah({ ...q, barang: [] }, barangBaru(j));
    assert.ok(h && !periksa(h.ruang).length, `${q.jenis} ${j}`);
  }
// Kode rusak ditolak
for (const k of ['', 'x,1.2.3', 'makan,400.350.9', 'makan,400.350.2,sofa.1.2', 'toString,1.1.1'])
  assert.equal(dariKode(k), null, k);

let n = 0;
for (const p of products) {
  const h = dariProduk(p);
  if (!h) {
    console.log('-', p.slug);
    continue;
  }
  const u = ruangUntuk(p);
  assert.ok(u, p.slug);
  assert.deepEqual(periksa(u.ruang), [], p.slug);
  n++;
  if (process.argv.includes('-v'))
    console.log(
      p.slug,
      '|',
      p.specs.at(-1)!.value,
      '|',
      barangTeks(h.barang),
      '|',
      u.ruang.p,
      u.ruang.barang.length,
    );
}
console.log(`Lolos. ${n} dari ${products.length} model bisa ditaruh di ruangan.`);
