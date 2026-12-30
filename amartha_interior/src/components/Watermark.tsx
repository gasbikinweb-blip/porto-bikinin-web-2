// Watermark "Kenalin Web" di seluruh layar. Nyala/mati lewat `watermark` di src/lib/config.ts.
// Tidak menghalangi klik, gulir, atau pembaca layar.
import { siteConfig } from '@/lib/config';

export function Watermark() {
  if (!siteConfig.watermark) return null;
  return <div aria-hidden="true" className="watermark" />;
}
