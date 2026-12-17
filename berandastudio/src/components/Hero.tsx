// Hero: banner geser per proyek. Latar foto fasad berganti, judul & penjelasan ikut berganti,
// kartu proyek + nomor slide + panah di kanan bawah. Lalu pita foto proyek yang terus bergeser.
import Image from 'next/image';
import { postImage, products, site } from '@/data/beranda';
import { HeroSlider, type Slide } from './HeroSlider';

// Foto banner dipilih manual: fasad yang paling kuat dari tiap proyek
const pick: { slug: string; code: string; n?: number; title: [string, string]; text: string }[] = [
  {
    slug: 'rumah-kedua',
    code: 'DfKGJU6krjp',
    title: ['Rumah yang tumbuh dari', 'cerita penghuninya.'],
    text: 'Studio arsitek dan desain interior yang merancang setiap sudut dari karakter, kebiasaan, dan gaya hidup Anda.',
  },
  {
    slug: 'rumah-a-p',
    code: 'DgjMM1DjO71',
    title: ['Cahaya alami, udara segar,', 'privasi yang terjaga.'],
    text: 'Massa geometris, bukaan terukur, dan material tahan iklim tropis untuk hunian modern yang nyaman dihuni.',
  },
  {
    slug: 'rumah-dandelion',
    code: 'Dejn97kkrwr',
    title: ['Lahan terbatas bukan', 'halangan untuk berkarakter.'],
    text: 'Rumah compact yang lapang, teduh, dan hangat, dirancang memaksimalkan setiap sudut tanpa mengorbankan estetika.',
  },
  {
    slug: 'rumah-ld',
    code: 'Ddxf8bGEreY',
    title: ['Detail kecil,', 'dampak besar.'],
    text: 'Kisi kayu sebagai sun shading, batu alam, dan pencahayaan hangat yang membuat fasad tampil dramatis saat sore.',
  },
  {
    slug: 'rumah-jingga',
    code: 'DgSZihjEj4P',
    title: ['Material lokal yang', 'hangat dan membumi.'],
    text: 'Bata terakota, beton ekspos, dan atap pelana hitam, dibingkai pepohonan di sepanjang pagar.',
  },
];

const catLabel: Record<string, string> = {
  rumah: 'Rumah tinggal',
  compact: 'Lahan terbatas',
  interior: 'Interior',
  usaha: 'Kost & usaha',
};

const slides: Slide[] = pick.flatMap((s) => {
  const p = products.find((x) => x.slug === s.slug);
  const img = postImage(s.code, s.n);
  if (!p || !img) return [];
  return [
    {
      id: s.slug,
      label: catLabel[p.category] ?? 'Proyek',
      slug: p.slug,
      name: p.name,
      src: img.src,
      thumb: img.thumb,
      title: s.title,
      text: s.text,
    },
  ];
});

const covers = products
  .map((p) => ({ slug: p.slug, img: p.media.find((m) => m.type === 'image') }))
  .filter((c) => c.img);

export function Hero() {
  return (
    <section id="beranda" className="relative isolate overflow-hidden bg-ink text-[#f1ede6]">
      <HeroSlider slides={slides} eyebrow={site.tagline} />
      {/* Pita foto proyek */}
      <div
        aria-hidden="true"
        className="marquee-pause overflow-hidden border-t border-[#f1ede6]/10 py-4"
      >
        <div className="marquee-x flex w-max gap-3">
          {[...covers, ...covers].map((c, i) => (
            <span
              key={c.slug + i}
              className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-xl sm:w-32 2xl:w-40"
            >
              <Image src={c.img!.thumb} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
