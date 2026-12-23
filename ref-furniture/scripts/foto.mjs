// Mengompres foto pilihan (scripts/foto.json) dari aset mentah ke public/foto. Jalankan: npm run foto
// Hanya proyek tertentu: npm run foto -- <slug> <slug>
// Format sumber: <folder>/<nomor>            foto
//                <folder>/<nomor>@<detik>    satu gambar dari video (butuh ffmpeg); nilai di bawah 1 = bagian durasi
//                ...#x0,y0,x1,y1             potong, dalam pecahan 0-1 (membuang bingkai dan teks story)
import { execFile } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import sharp from 'sharp';

const jalankan = promisify(execFile);
const SUMBER = 'assets ref-furniture/ref.interiorjogja';
const pilihan = JSON.parse(await readFile('scripts/foto.json', 'utf8'));
await mkdir('public/foto', { recursive: true });

async function gambarVideo(file, waktu) {
  let detik = Number(waktu);
  if (detik < 1) {
    const { stdout } = await jalankan('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]);
    detik *= Number(stdout);
  }
  const { stdout } = await jalankan('ffmpeg', ['-v', 'error', '-ss', String(detik), '-i', file, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 });
  return stdout;
}

async function muat(asal) {
  const [lokasi, potong] = asal.split('#');
  const [file, waktu] = lokasi.split('@');
  const sumber = waktu ? await gambarVideo(`${SUMBER}/${file}.mp4`, waktu) : `${SUMBER}/${file}.jpg`;
  if (!potong) return sharp(sumber).rotate();
  const buf = await sharp(sumber).rotate().png({ compressionLevel: 1 }).toBuffer();
  const { width, height } = await sharp(buf).metadata();
  const [x0, y0, x1, y1] = potong.split(',').map(Number);
  return sharp(buf).extract({ left: Math.round(x0 * width), top: Math.round(y0 * height), width: Math.round((x1 - x0) * width), height: Math.round((y1 - y0) * height) });
}

const hanya = process.argv.slice(2);
const tugas = Object.entries(pilihan).filter(([slug]) => !hanya.length || hanya.includes(slug)).flatMap(([slug, daftar]) => daftar.map((asal, i) => ({ slug, asal, i })));
async function pekerja() {
  for (let t = tugas.shift(); t; t = tugas.shift()) {
    const nama = `public/foto/${t.slug}-${t.i + 1}`;
    const asli = await muat(t.asal);
    await Promise.all([
      asli.clone().resize({ width: 1200, height: 1500, fit: 'inside', withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(`${nama}.webp`),
      asli.clone().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 64, effort: 5 }).toFile(`${nama}-kecil.webp`),
    ]);
  }
}
const jumlah = tugas.length;
await Promise.all(Array.from({ length: 4 }, pekerja));
console.log('Selesai:', jumlah, 'foto');
