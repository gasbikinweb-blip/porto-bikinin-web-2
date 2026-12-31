// Model asli yang bisa langsung dibuka di studio 3D. Susunannya mendekati foto; ukuran dari caption, dibatasi rentang studio.
export const contohStudio: Record<string, string> = {
  'rak-sepatu-ra': 'bufet-120-40-90-rotan.rotan-lurus-1-0-0',
  'rak-sepatu-rani': 'bufet-100-45-110-rotan.rotan-lurus-1-0-0',
  'kabinet-rotan-200': 'bufet-200-45-90-rotan.rotan.rotan-lurus-1-0-0',
  'kabinet-geser': 'tv-160-40-69-salur.salur.rak-kotak-1-0-0',
  'laci-rotan-marmer': 'bufet-120-40-85-laci.laci-miring-2-0-0',
  'meja-tv-walnut': 'tv-200-45-50-polos.rak.polos-kotak-2-0-0',
  'kabinet-bleaching': 'tv-200-40-60-salur.laci.salur-lurus-0-0-0',
  'meja-tv-133': 'tv-133-50-66-polos.polos-lurus-0-0-0',
  'meja-tv-salur': 'tv-220-40-45-salur.laci.salur-kotak-2-0-0',
  'nakas-bleaching': 'nakas-45-35-60-laci-miring-0-0-0',
};
/** Yang tampil di Beranda */
export const contohBeranda = [
  'laci-rotan-marmer',
  'kabinet-rotan-200',
  'kabinet-geser',
  'kabinet-bleaching',
] as const;
