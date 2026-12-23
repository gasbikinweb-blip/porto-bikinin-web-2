// Membuat ikon tab dan gambar pratinjau link (og.jpg). Jalankan: node scripts/ikon.mjs
import sharp from 'sharp';

const warna = ['#0c69b0', '#99599f', '#f27550', '#e2b83c', '#00a996', '#14a4da'];
function bilah(celah, buka = 0.55, R = 50) {
  const r = 4 + buka * 40, putar = -0.35 + (1 - buka) * 1.1;
  const t = warna.map((_, i) => {
    const a = putar + (i * Math.PI) / 3, b = a - Math.PI / 3;
    const [x, y, dx, dy] = [r * Math.cos(a), r * Math.sin(a), Math.cos(a) - Math.cos(b), Math.sin(a) - Math.sin(b)];
    const p = x * dx + y * dy, s = -p + Math.sqrt(p * p - r * r + R * R);
    return [x, y, x + s * dx, y + s * dy];
  });
  return `<g stroke="${celah}" stroke-width="2.4" stroke-linejoin="round">${t.map((a, i) => { const b = t[(i + 1) % 6]; return `<path fill="${warna[i]}" d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}A${R} ${R} 0 0 1 ${b[2]} ${b[3]}L${b[0]} ${b[1]}Z"/>`; }).join('')}</g>`;
}
const svg = (isi) => Buffer.from(isi);
await sharp(svg(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="-52 -52 104 104"><circle r="52" fill="#fff"/>${bilah('#fff')}</svg>`)).png().toFile('src/app/icon.png');
await sharp(svg(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="-66 -66 132 132"><rect x="-66" y="-66" width="132" height="132" fill="#154156"/><circle r="55" fill="#fff"/>${bilah('#fff')}</svg>`)).flatten().png().toFile('src/app/apple-icon.png');

const [W, H] = [600, 630];
const foto = (f) => sharp(f).resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer();
const teks = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Bahnschrift, Arial" fill="#e9f3f4">
<g transform="translate(118 130) scale(1.05)"><circle r="54" fill="#0d2734"/>${bilah('#0d2734')}</g>
<text x="196" y="124" font-size="40" font-weight="700">RE RENT</text><text x="196" y="162" font-size="26">Rental kamera Kulon Progo</text>
<text font-size="66" font-weight="700"><tspan x="64" y="312">Sewa kamera</tspan><tspan x="64" y="388">mulai Rp35.000</tspan></text>
<text font-size="30"><tspan x="64" y="456">Canon &amp; Fujifilm, lengkap dengan</tspan><tspan x="64" y="496">lensa, baterai, memori, dan tas</tspan></text>
<rect x="64" y="546" width="66" height="8" fill="${warna[4]}"/><rect x="134" y="546" width="66" height="8" fill="${warna[5]}"/><rect x="204" y="546" width="66" height="8" fill="${warna[0]}"/><rect x="274" y="546" width="66" height="8" fill="${warna[1]}"/><rect x="344" y="546" width="66" height="8" fill="${warna[2]}"/><rect x="414" y="546" width="66" height="8" fill="${warna[3]}"/></svg>`;
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0d2734' } })
  .composite([{ input: await foto('public/hero/latar-1.8.webp'), left: 600, top: 0 }, { input: await foto('public/hero/kamera.webp'), left: 600, top: 0 }, { input: svg(teks) }])
  .jpeg({ quality: 84 }).toFile('public/og.jpg');
