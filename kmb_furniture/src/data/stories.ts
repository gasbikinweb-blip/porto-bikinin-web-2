// Video Instagram @kmb_furn: /video/<slug>.mp4, poster /video/<slug>.webp. Slug sama dengan produknya.
// Dibuat oleh scripts/kmb-assets/katalog.py.
import type { CategorySlug } from './products';

export type Story = {
  slug: string;
  category: CategorySlug | 'proses' | 'kirim' | 'toko';
  title: string;
  /** true = video punya suara */
  sound: boolean;
};

export const stories: readonly Story[] = [
  { slug: 'toko-keliling', category: 'toko', title: 'Keliling toko KMB', sound: true },
  { slug: 'proses-101', category: 'proses', title: 'Perbaikan rangka kursi', sound: true },
  { slug: 'proses-316', category: 'proses', title: 'Kursi diberi lapisan dasar', sound: false },
  { slug: 'proses-321', category: 'proses', title: 'Bufet disemprot finishing', sound: true },
  {
    slug: 'kirim-227',
    category: 'kirim',
    title: 'Sofa dibungkus plastik lalu dikirim',
    sound: true,
  },
  { slug: 'sofa-hijau-bludru', category: 'sofa', title: 'Sofa Selonjor Hijau', sound: true },
  { slug: 'sofa-navy-kancing', category: 'sofa', title: 'Sofa Navy Kancing', sound: true },
  { slug: 'sofa-l-zaitun-laci', category: 'sofa', title: 'Sofa L Zaitun Berlaci', sound: true },
  { slug: 'sofa-kayu-corduroy', category: 'sofa', title: 'Sofa Kayu 3-2 Corduroy', sound: true },
  { slug: 'sofa-jati-tiga-laci', category: 'sofa', title: 'Sofa Jati Tiga Laci', sound: true },
  { slug: 'kursi-teras-hitam', category: 'kursi', title: 'Set Kursi Teras Hitam', sound: true },
  {
    slug: 'meja-tamu-marmer',
    category: 'meja',
    title: 'Meja Tamu Bulat Motif Marmer',
    sound: true,
  },
  { slug: 'kitchen-set', category: 'lemari', title: 'Kitchen Set', sound: true },
  { slug: 'backdrop-tv', category: 'lemari', title: 'Backdrop TV', sound: true },
  {
    slug: 'cermin-lampu',
    category: 'interior',
    title: 'Cermin Lampu dan Meja Gantung',
    sound: true,
  },
  { slug: 'standing-mirror', category: 'interior', title: 'Standing Mirror Abstrak', sound: true },
];
