// Beranda: judul + foto geser yang membandingkan gambar desain dengan hasil jadi.
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { products } from '@/data/ref';
import { GeserDesain, type Pasangan } from './GeserDesain';

// Proyek yang sudut foto dan gambar desainnya paling mirip
const pilihan = [
  { slug: 'kamar-utama-palagan', label: 'Kamar tidur', posDesain: '50% 78%', posJadi: '50% 70%' },
  { slug: 'dapur-hitam-rejodani', label: 'Dapur', posDesain: '42% 50%', posJadi: '50% 60%' },
  { slug: 'barbershop-kulon-progo', label: 'Barbershop', posDesain: '40% 50%', posJadi: '42% 50%' },
];

const pasangan: Pasangan[] = pilihan.map(({ slug, ...sisa }) => {
  const p = products.find((x) => x.slug === slug)!;
  const desain = p.media.find((m) => m.desain)!;
  return { slug, nama: p.name, desain: desain.src, jadi: p.media[0]!.src, thumb: p.media[0]!.thumb, ...sisa };
});

export function Hero() {
  return (
    <section id="beranda" className="bg-surface-2 pt-[4.5rem]">
      <GeserDesain pasangan={pasangan} wa={buildWhatsAppLink('Halo REF Furniture, saya ingin konsultasi dan dibuatkan desain 3D. Boleh dibantu?')} />
    </section>
  );
}
