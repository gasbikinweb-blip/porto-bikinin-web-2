// Model asli yang bisa langsung dibuka di studio 3D. Susunannya mendekati foto; ukuran yang tidak ada di caption memakai ukuran umum.
export const contohStudio: Record<string, string> = {
  'bufet-rotan-tiga-laci': 'bufet-150-40-85-rotan.laci.rotan-miring-1-0-0',
  'meja-tv-rotan': 'tv-180-40-55-rotan.laci.rotan-miring-0-0-0',
  'kabinet-kisi': 'bufet-140-40-85-kisi.laci.polos-miring-0-2-0',
  'lemari-kisi': 'lemari-55-45-180-kisi-lurus-0-3-0',
  'bufet-enam-laci': 'bufet-120-45-85-laci.laci-miring-0-1-0',
  'meja-tv-satu-pintu': 'tv-160-40-55-rotan.rak.laci-miring-1-0-0',
  'bufet-rotan-oval': 'bufet-160-40-85-rotan.laci.rotan-miring-1-3-0',
  'laci-rotan-hitam': 'bufet-120-45-85-laci.laci-miring-3-3-0',
  'lemari-rak-sepatu': 'bufet-90-40-100-rotan.rotan-lurus-1-0-0',
  'kabinet-salur': 'bufet-90-40-85-salur.salur-kotak-2-3-0',
  'laci-salur': 'bufet-110-40-90-laci.laci-kotak-1-3-0',
  'nakas-rotan-panel': 'nakas-45-40-60-laci-miring-0-0-0',
  'nakas-rotan-gelap': 'nakas-45-40-60-laci-lurus-2-2-0',
  'nakas-laci-putih': 'nakas-50-40-60-laci-lurus-2-3-0',
};
/** Yang tampil di Beranda */
export const contohBeranda = [
  'bufet-rotan-tiga-laci',
  'meja-tv-rotan',
  'kabinet-kisi',
  'lemari-kisi',
] as const;
