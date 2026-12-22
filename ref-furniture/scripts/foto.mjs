// Mengompres foto pilihan (scripts/foto.json) dari aset mentah ke public/foto. Jalankan: npm run foto
import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';

const SUMBER = 'assets ref-furniture/ref.interiorjogja';
const pilihan = JSON.parse(await readFile('scripts/foto.json', 'utf8'));
await mkdir('public/foto', { recursive: true });

const tugas = Object.entries(pilihan).flatMap(([slug, daftar]) => daftar.map((asal, i) => ({ slug, asal, i })));
async function pekerja() {
  for (let t = tugas.shift(); t; t = tugas.shift()) {
    const nama = `public/foto/${t.slug}-${t.i + 1}`;
    const asli = sharp(`${SUMBER}/${t.asal}.jpg`).rotate();
    await Promise.all([
      asli.clone().resize({ width: 1200, height: 1500, fit: 'inside', withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(`${nama}.webp`),
      asli.clone().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 64, effort: 5 }).toFile(`${nama}-kecil.webp`),
    ]);
  }
}
await Promise.all(Array.from({ length: 4 }, pekerja));
console.log('Selesai:', Object.values(pilihan).flat().length, 'foto');
