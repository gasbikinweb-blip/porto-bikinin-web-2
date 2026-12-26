'use client';

// Bagian rancang di Beranda: sofa atau bufet 3D yang dirakit dari rangkanya, lalu masuk ke ruang tamu selebar dinding
// pengunjung. Kartu di samping mengatur pilihannya, dan semuanya ikut terkirim lewat WhatsApp.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCouch, faDoorOpen, faDownload, faHandPointer } from '@fortawesome/free-solid-svg-icons';
import { WhatsAppIcon } from './icons';
import { PratinjauChat } from './PratinjauChat';
import { fotoProduk } from '@/data/products';
import {
  bacaBufet,
  bufetAwal,
  cariKayu,
  cariMuka,
  kayu,
  LEBAR_MAKS,
  lebarMin,
  muka,
  tahapBufet,
  tulisBufet,
  type Bufet,
} from '@/lib/bufet';
import { siteConfig } from '@/lib/config';
import {
  bacaSofa,
  bersisi,
  cariKain,
  cariLengan,
  cariModel,
  dindingBatas,
  kain,
  lengan,
  model,
  sofaAwal,
  tahapan as tahapSofa,
  tulisSofa,
  type ModelId,
  type Sofa,
} from '@/lib/sofa';
import type { Panggung, Rancangan } from '@/lib/panggung3d';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const pilihan =
  'relative inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line px-2 text-center text-[0.95rem] leading-tight font-semibold transition hover:border-foreground/50 disabled:opacity-40 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-accent';
const judulPilihan = 'mb-1.5 text-[0.95rem]';
const isian = 'absolute inset-0 size-full cursor-pointer opacity-0';

/** Sofa dilihat dari atas; bentuknya sama dengan yang di panggung */
function Denah({ id, kiri }: { id: ModelId; kiri: boolean }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, rx: 3 };
  return (
    <svg
      viewBox="0 0 48 34"
      aria-hidden="true"
      className={`mx-auto h-8 w-auto max-w-full ${kiri ? '-scale-x-100' : ''}`}
    >
      {id === 'tunggal' ? (
        <>
          <rect x="13" y="6" width="22" height="22" {...s} />
          <path d="M18 28V12h12v16" {...s} />
        </>
      ) : (
        <>
          <path
            d={
              id === 'lurus'
                ? 'M5 8h38v18H5z'
                : id === 'selonjor'
                  ? 'M4 4h40v27H29V18H4z'
                  : 'M4 4h40v28H31V17H4z'
            }
            {...s}
            strokeLinejoin="round"
          />
          <path
            d={
              id === 'lurus'
                ? 'M9 13h30M24 13v13'
                : id === 'selonjor'
                  ? 'M8 9h32M16.5 9v9M29 9v9'
                  : 'M8 9h31v23M17.5 9v8M31 9v8M31 24h8'
            }
            {...s}
            strokeWidth={1.8}
          />
        </>
      )}
    </svg>
  );
}

const dariHash = (hash: string): Rancangan | null => {
  const s = bacaSofa(hash);
  const b = bacaBufet(hash);
  if (b)
    return { jenis: 'bufet', bufet: b.bufet, sofa: { ...(s ?? sofaAwal), dinding: b.dinding } };
  return s && hash.startsWith('#sofa=') ? { jenis: 'sofa', sofa: s, bufet: bufetAwal } : null;
};
const awal: Rancangan = { jenis: 'sofa', sofa: sofaAwal, bufet: bufetAwal };

function GambarPintu({ id }: { id: Bufet['muka'] }) {
  return (
    <svg
      viewBox="0 0 34 34"
      aria-hidden="true"
      className="mx-auto h-8 w-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="3" width="26" height="28" rx="2.5" />
      {id === 'rotan' && (
        <path
          d="M9 8h16v18H9zM9 14l6-6M9 20 21 8M9 26 25 10M15 26l10-10M21 26l4-4"
          strokeWidth="1.5"
        />
      )}
      {id === 'bulat' && (
        <>
          <circle cx="17" cy="17" r="8" />
          <path
            d="m11.5 14.5 5-5M10 20.5 20.5 10M13.5 23.5l10-10M19 24.5l5.5-5.5"
            strokeWidth="1.5"
          />
        </>
      )}
      {id === 'kayu' && <path d="M25 14v6" />}
    </svg>
  );
}

export function HeroRancang() {
  const bagian = useRef<HTMLElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const layar = useRef<HTMLDivElement>(null);
  const kosong = useRef<HTMLDivElement>(null);
  const alat = useRef<Panggung | null>(null);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [r, setR] = useState<Rancangan>(awal);
  const [tahap, setTahap] = useState(0);
  const [pernahTekan, setPernahTekan] = useState(false);
  const pilih = useRef(r);
  const { sofa: s, bufet: b } = r;
  const iniBufet = r.jenis === 'bufet';
  const ubah = (q: Partial<Sofa>) => setR((a) => ({ ...a, sofa: { ...a.sofa, ...q } }));
  const ubahBufet = (q: Partial<Bufet>) =>
    setR((a) => {
      const n = { ...a.bufet, ...q };
      return { ...a, bufet: { ...n, lebar: Math.max(n.lebar, lebarMin(n)) } };
    });
  const ganti = (jenis: Rancangan['jenis']) => {
    if (jenis === r.jenis) return;
    setR({ ...r, jenis });
    setPernahTekan(false);
    alat.current?.mulai(0.9);
  };

  useEffect(() => {
    pilih.current = r;
    alat.current?.atur(r);
  }, [r]);

  useEffect(() => {
    let batal = false;
    const el = kanvas.current!;
    const wadah = layar.current!;
    const ukur = () => {
      // Pengamat ukuran sempat terpanggil sekali saat pindah halaman
      if (!kosong.current || !alat.current) return;
      const a = wadah.getBoundingClientRect();
      const b = kosong.current.getBoundingClientRect();
      alat.current.ukuran(a.width, a.height, {
        x: b.left - a.left,
        y: b.top - a.top,
        w: b.width,
        h: b.height,
      });
    };
    const amati = new ResizeObserver(ukur);
    amati.observe(wadah);
    amati.observe(kosong.current!);
    // Mesin 3D baru diunduh saat bagiannya hampir terlihat, dan perakitannya mulai saat sudah di layar
    const terlihat = (margin: string, ambang: number) =>
      new Promise<void>((ok) => {
        const o = new IntersectionObserver(
          (e) => {
            if (!e.at(-1)?.isIntersecting) return;
            o.disconnect();
            ok();
          },
          { rootMargin: margin, threshold: ambang },
        );
        pengamat.push(o);
        o.observe(wadah);
      });
    const pengamat: IntersectionObserver[] = [];
    if (dariHash(location.hash)) bagian.current?.scrollIntoView();
    terlihat('600px 0px', 0)
      .then(() => import('@/lib/panggung3d'))
      .then(async ({ buatPanggung }) => {
        // Label ukuran di dinding memakai font halaman
        await document.fonts.ready;
        if (batal) return;
        alat.current = buatPanggung(el, {
          siap: () => setStatus('siap'),
          tahap: setTahap,
          arahkan: (bisa) => (el.style.cursor = bisa ? 'pointer' : ''),
          empuk: () => setPernahTekan(true),
        });
        const dariLink = dariHash(location.hash);
        ukur();
        alat.current.atur(dariLink ?? pilih.current);
        if (dariLink) setR(dariLink);
        // Sekali jalan dari rangka sampai di rumah; link pilihan langsung ke hasilnya
        await terlihat('0px', 0.25);
        if (!batal) alat.current?.tahap(3, dariLink ? 3 : 0.5);
      })
      .catch(() => !batal && setStatus('gagal'));
    const hash = () => {
      const x = dariHash(location.hash);
      if (!x) return;
      setR(x);
      alat.current?.tahap(3, 3);
      bagian.current?.scrollIntoView();
    };
    window.addEventListener('hashchange', hash);
    return () => {
      batal = true;
      window.removeEventListener('hashchange', hash);
      amati.disconnect();
      pengamat.forEach((o) => o.disconnect());
      alat.current?.hapus();
      alat.current = null;
    };
  }, []);

  const m = cariModel(s.model)!;
  const k = cariKain(s.kain)!;
  const l = cariLengan(s.lengan)!;
  const adaSisi = bersisi(s.model);
  // Kedalaman sofa menurut modelnya, sama dengan hitungan di panggung3d.ts
  const dalamSofa =
    s.model === 'selonjor' ? 162 : s.model === 'sudut' ? Math.max(175, s.lebar * 0.74) : 92;
  const sofaMuat = dalamSofa + 10 <= s.dinding;
  const bareng = b.bareng && sofaMuat;
  const ky = cariKayu(b.kayu)!;
  const mk = cariMuka(b.muka)!;
  const lebar = iniBufet ? b.lebar : s.lebar;
  const tahapan = iniBufet ? tahapBufet : tahapSofa;
  const sisa = s.dinding - lebar;
  const muat =
    sisa < 0
      ? `Kelebihan ${-sisa} cm dari dinding Anda`
      : sisa === 0
        ? 'Pas selebar dinding, tanpa sisa'
        : `Muat, sisa ${sisa} cm`;
  const ringkasSofa = `Sofa ${m.nama.toLowerCase()} ${s.lebar} cm`;
  const ringkas = iniBufet ? `Bufet jati ${b.lebar} cm` : ringkasSofa;
  const isiSofa = [
    `Model: ${m.nama}${adaSisi ? `, sisi panjang di ${s.sisi}` : ''}`,
    `Lebar sofa: ${s.lebar} cm`,
    `Lengan: ${l.nama}`,
    `Warna kain: ${k.nama}`,
  ];
  const isiBufet = [
    `Lebar bufet: ${b.lebar} cm`,
    `Susunan: ${b.pintu} pintu${b.laci ? `, ${b.laci} laci` : ', tanpa laci'}`,
    `Pintu: ${mk.nama}`,
    `Warna: ${ky.nama}`,
  ];
  const pesan = [
    `Halo ${siteConfig.name}, saya merancang ${iniBufet ? 'bufet' : 'sofa'} di website:`,
    ...(iniBufet ? isiBufet : isiSofa),
    `Lebar dinding saya: ${s.dinding} cm`,
    ...(iniBufet && bareng ? ['', 'Sekalian sofanya:', ...isiSofa] : []),
    'Boleh dibantu harganya?',
    '',
    `${siteConfig.url}/${
      iniBufet
        ? tulisBufet(b, s.dinding) + (bareng ? tulisSofa(s).replace('#', '&') : '')
        : tulisSofa(s)
    }`,
  ].join('\n');

  const unduh = async () => {
    const berkas = await alat.current?.foto(
      ringkas,
      `${
        iniBufet
          ? `${b.pintu} pintu ${mk.nama.toLowerCase()}, ${b.laci || 'tanpa'} laci, ${ky.nama.toLowerCase()}`
          : `Kain ${k.nama.toLowerCase()}, lengan ${l.nama.toLowerCase()}`
      }. ${siteConfig.name}, Banyuwangi`,
    );
    if (!berkas) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(berkas);
    a.download = `rancangan-${r.jenis}-kmb.jpg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  // Mengubah dinding baru terasa kalau dindingnya terlihat
  const keRumah = () => tahap < 2.9 && alat.current?.tahap(3, 2.4);

  const kini = Math.min(3, Math.max(0, Math.floor(tahap + 0.34)));
  const selesai = tahap > 2.95;
  const mati = status !== 'siap';

  return (
    <section
      ref={bagian}
      id="rancang"
      className="panggung relative scroll-mt-16 overflow-hidden pt-4 sm:scroll-mt-20 lg:pt-0"
    >
      <div className="wrap grid gap-x-8 lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="relative min-w-0 lg:static">
          {/* Kanvas selebar layar; benda 3D menempati kotak kosong di antara teks dan kartu */}
          <div
            ref={layar}
            className="absolute inset-y-0 -inset-x-[clamp(0.75rem,4vw,2.5rem)] lg:inset-0"
          >
            <canvas
              ref={kanvas}
              role="img"
              aria-label={`Model 3D ${ringkas}, warna ${iniBufet ? ky.nama : k.nama}. Tahap: ${tahapan[kini]!.nama}.`}
              className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${status === 'siap' ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
          <div className="pointer-events-none relative flex min-w-0 flex-col lg:h-[clamp(38rem,calc(100svh-5rem),76rem)]">
            <div className="pt-5 sm:pt-7 lg:pt-6">
              <h2 className="max-w-[13ch] font-serif text-[clamp(1.7rem,0.5rem+7.4vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.025em] text-balance [overflow-wrap:anywhere] lg:max-w-none lg:text-[clamp(2.4rem,0.6rem+3vw,5.4rem)]">
                Coba dulu di <span className="text-accent">dinding Anda</span>
              </h2>
              <p className="mt-3 max-w-[46rem] text-[clamp(0.98rem,0.94rem+0.25vw,1.2rem)] leading-relaxed text-foreground/85">
                Rancang sofa atau bufet, lalu cocokkan dengan lebar dinding di rumah. Kami yang
                mengerjakan di Banyuwangi.
              </p>
            </div>
            <div
              ref={kosong}
              className="mt-2 h-[clamp(15rem,80vw,32rem)] shrink-0 lg:mt-1 lg:mb-2 lg:h-auto lg:min-h-0 lg:flex-1"
            />
            {status === 'gagal' && (
              <div className="absolute inset-x-0 top-[34%] bottom-36">
                <Image
                  src={fotoProduk(iniBufet ? mk.contoh : m.contoh)}
                  alt={ringkas}
                  fill
                  sizes="70vw"
                  className="gambar-cadangan rounded-3xl object-contain"
                />
              </div>
            )}
            {status === 'muat' && (
              <p role="status" className="absolute inset-x-0 top-[55%] text-center text-muted">
                Menyiapkan rangka
              </p>
            )}

            {/* Pita kain berjahit: penggeser tahap */}
            <div
              className={`pointer-events-auto mt-auto pb-5 ${status === 'gagal' ? 'invisible' : ''}`}
            >
              <p className="mb-2 min-h-6 text-[0.98rem] leading-snug" aria-live="polite">
                {selesai && !pernahTekan && (
                  <FontAwesomeIcon icon={faHandPointer} className="mr-2 size-3.5 text-accent" />
                )}
                {tahapan[kini]!.ket}
              </p>
              <div
                className="pita relative h-10 rounded-full transition-[background-color] duration-500"
                style={{ backgroundColor: iniBufet ? ky.hex : k.hex }}
              >
                <input
                  type="range"
                  min={0}
                  max={3}
                  step={0.01}
                  value={Math.max(0, tahap)}
                  disabled={mati}
                  onChange={(e) => {
                    setTahap(+e.target.value);
                    alat.current?.tahap(+e.target.value, 9);
                  }}
                  aria-label="Tahap pengerjaan"
                  aria-valuetext={tahapan[kini]!.nama}
                  className="geser-pita absolute inset-x-0 -inset-y-0.5 w-full"
                />
              </div>
              <div className="relative mt-1.5 h-11">
                {tahapan.map((t, i) => (
                  <button
                    key={t.nama}
                    type="button"
                    disabled={mati}
                    aria-pressed={kini === i}
                    onClick={() => alat.current?.tahap(i, 1.1)}
                    style={i === 3 ? { right: 0 } : { left: `${i * 33.33}%` }}
                    className={`absolute min-h-11 min-w-9 text-[clamp(0.72rem,0.5rem+1.1vw,1.05rem)] leading-tight text-foreground/75 transition hover:text-foreground aria-pressed:font-bold aria-pressed:text-foreground ${i === 0 ? 'text-left' : i === 3 ? 'max-w-[26%] text-right' : '-translate-x-1/2 text-center'}`}
                  >
                    {t.nama}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Kartu pesanan */}
        <div className="relative min-w-0 self-center pb-10 lg:py-6">
          <div className="rounded-[1.75rem] bg-surface p-4 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.6)] max-[219px]:rounded-xl max-[219px]:p-2 sm:p-5">
            <h3 className="sr-only">Rancang furniture Anda</h3>
            <div
              role="group"
              aria-label="Yang dirancang"
              className="grid grid-cols-2 gap-1.5 rounded-2xl bg-background p-1.5"
            >
              {(['sofa', 'bufet'] as const).map((x) => (
                <button
                  key={x}
                  type="button"
                  aria-pressed={r.jenis === x}
                  onClick={() => ganti(x)}
                  className="min-h-11 rounded-xl font-serif text-lg font-bold capitalize transition hover:bg-surface-2 aria-pressed:bg-accent aria-pressed:text-background"
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="mt-3 grid gap-4 sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8">
              {iniBufet ? (
                <div className="grid min-w-0 content-start gap-4">
                  <fieldset className="min-w-0">
                    <legend className={`${judulPilihan} text-muted`}>Model pintu</legend>
                    <div className="grid grid-cols-3 gap-1.5 max-[299px]:grid-cols-1">
                      {muka.map((x) => (
                        <label key={x.id} className={`${pilihan} flex-col !gap-1 px-1 py-2`}>
                          <input
                            type="radio"
                            name="muka"
                            checked={b.muka === x.id}
                            onChange={() => ubahBufet({ muka: x.id })}
                            className={isian}
                          />
                          <GambarPintu id={x.id} />
                          <span className="text-[0.84rem]">{x.nama}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="min-w-0">
                    <legend className={judulPilihan}>
                      <span className="text-muted">Warna: </span>
                      <b className="font-semibold">{ky.nama}</b>
                    </legend>
                    <div className="grid grid-cols-4 gap-1.5">
                      {kayu.map((x) => (
                        <label key={x.id} title={x.nama} className="relative h-11 min-w-0">
                          <input
                            type="radio"
                            name="kayu"
                            checked={b.kayu === x.id}
                            onChange={() => {
                              ubahBufet({ kayu: x.id });
                              if (tahap < 1.95) alat.current?.tahap(2, 1.6);
                            }}
                            className={`peer z-10 ${isian}`}
                          />
                          <span className="sr-only">{x.nama}</span>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl ring-foreground ring-offset-2 ring-offset-surface transition peer-checked:ring-3 peer-focus-visible:ring-4 peer-focus-visible:ring-accent"
                            style={{
                              background: x.muka
                                ? `linear-gradient(${x.hex} 26%, ${x.muka} 26%)`
                                : `repeating-linear-gradient(3deg, ${x.hex} 0 5px, color-mix(in srgb, ${x.hex} 82%, #2a1508) 5px 6px, ${x.hex} 6px 12px, color-mix(in srgb, ${x.hex} 90%, #2a1508) 12px 14px)`,
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid grid-cols-[2fr_3fr] gap-4 max-[299px]:grid-cols-1">
                    <fieldset className="min-w-0">
                      <legend className={`${judulPilihan} text-muted`}>Pintu</legend>
                      <div className="flex gap-1.5">
                        {([2, 4] as const).map((x) => (
                          <label key={x} className={pilihan}>
                            <input
                              type="radio"
                              name="pintu"
                              checked={b.pintu === x}
                              onChange={() => ubahBufet({ pintu: x })}
                              className={isian}
                            />
                            {x}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset className="min-w-0">
                      <legend className={`${judulPilihan} text-muted`}>Laci</legend>
                      <div className="flex gap-1.5">
                        {([0, 3, 6] as const).map((x) => (
                          <label key={x} className={pilihan}>
                            <input
                              type="radio"
                              name="laci"
                              checked={b.laci === x}
                              onChange={() => ubahBufet({ laci: x })}
                              className={isian}
                            />
                            {x}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                </div>
              ) : (
                <div className="grid min-w-0 content-start gap-4">
                  <fieldset className="min-w-0">
                    <legend className="sr-only">Model</legend>
                    <div className="grid grid-cols-4 gap-1.5 max-[299px]:grid-cols-2">
                      {model.map((x) => (
                        <label key={x.id} className={`${pilihan} flex-col !gap-1 px-1 py-2`}>
                          <input
                            type="radio"
                            name="model"
                            checked={s.model === x.id}
                            onChange={() =>
                              ubah({
                                model: x.id,
                                lebar:
                                  s.lebar >= x.min && s.lebar <= x.max && x.id !== 'tunggal'
                                    ? s.lebar
                                    : x.awal,
                              })
                            }
                            className={isian}
                          />
                          <Denah id={x.id} kiri={s.sisi === 'kiri'} />
                          <span className="text-[0.84rem]">{x.nama}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="min-w-0">
                    <legend className={judulPilihan}>
                      <span className="text-muted">Kain: </span>
                      <b className="font-semibold">{k.nama}</b>
                    </legend>
                    <div className="grid grid-cols-8 gap-1.5 max-[339px]:grid-cols-4">
                      {kain.map((x) => (
                        <label key={x.id} title={x.nama} className="relative h-11 min-w-0">
                          <input
                            type="radio"
                            name="kain"
                            checked={s.kain === x.id}
                            onChange={() => {
                              ubah({ kain: x.id });
                              if (tahap < 1.95) alat.current?.tahap(2, 1.6);
                            }}
                            className={`peer z-10 ${isian}`}
                          />
                          <span className="sr-only">{x.nama}</span>
                          <span
                            aria-hidden="true"
                            className="pita absolute inset-0 rounded-xl ring-foreground ring-offset-2 ring-offset-surface transition peer-checked:ring-3 peer-focus-visible:ring-4 peer-focus-visible:ring-accent"
                            style={{ backgroundColor: x.hex }}
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="min-w-0">
                    <legend className={`${judulPilihan} text-muted`}>Lengan</legend>
                    <div className="flex gap-1.5 max-[299px]:flex-wrap">
                      {lengan.map((x) => (
                        <label key={x.id} className={pilihan}>
                          <input
                            type="radio"
                            name="lengan"
                            checked={s.lengan === x.id}
                            onChange={() => ubah({ lengan: x.id })}
                            className={isian}
                          />
                          {x.nama}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}
              <div className="grid min-w-0 content-start gap-3">
                {!iniBufet && adaSisi && (
                  <fieldset className="min-w-0">
                    <legend className={`${judulPilihan} text-muted`}>Sisi panjang di</legend>
                    <div className="flex gap-1.5">
                      {(['kiri', 'kanan'] as const).map((x) => (
                        <label key={x} className={`${pilihan} capitalize`}>
                          <input
                            type="radio"
                            name="sisi"
                            checked={s.sisi === x}
                            onChange={() => ubah({ sisi: x })}
                            className={isian}
                          />
                          {x}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                <div className="grid grid-cols-2 gap-x-4 max-[259px]:grid-cols-1">
                  <label className="min-w-0 text-[0.95rem]">
                    <span className="block text-muted">Lebar {r.jenis}</span>
                    <b className="font-semibold">{lebar} cm</b>
                    <input
                      type="range"
                      min={iniBufet ? lebarMin(b) : m.min}
                      max={iniBufet ? LEBAR_MAKS : m.max}
                      step={5}
                      value={lebar}
                      onChange={(e) =>
                        iniBufet
                          ? ubahBufet({ lebar: +e.target.value })
                          : ubah({ lebar: +e.target.value })
                      }
                      className="ukuran block"
                    />
                  </label>
                  <label className="min-w-0 text-[0.95rem]">
                    <span className="block text-muted">Dinding Anda</span>
                    <b className="font-semibold">{s.dinding} cm</b>
                    <input
                      type="range"
                      min={dindingBatas.min}
                      max={dindingBatas.max}
                      step={5}
                      value={s.dinding}
                      onChange={(e) => {
                        ubah({ dinding: +e.target.value });
                        keRumah();
                      }}
                      className="ukuran block"
                    />
                  </label>
                </div>
                <p
                  aria-live="polite"
                  className={`rounded-xl px-3 py-2 leading-snug font-semibold ${sisa < 0 ? 'bg-[#f7c9b8] text-[#5d1a08]' : 'bg-surface-2'}`}
                >
                  {muat}
                </p>
                {iniBufet && (
                  <label
                    className={`flex min-h-11 items-center gap-3 leading-snug ${sofaMuat ? 'cursor-pointer' : 'text-muted'}`}
                  >
                    <input
                      type="checkbox"
                      checked={b.bareng && sofaMuat}
                      disabled={!sofaMuat}
                      onChange={(e) => {
                        ubahBufet({ bareng: e.target.checked });
                        keRumah();
                      }}
                      className="size-5 shrink-0 accent-(--accent)"
                    />
                    {sofaMuat
                      ? `Tampilkan bersama ${ringkasSofa.toLowerCase()}`
                      : 'Ruangan terlalu sempit untuk sofanya'}
                  </label>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={mati}
                  onClick={() => {
                    if (tahap < 1.98) alat.current?.tahap(3, 2);
                    alat.current?.coba();
                  }}
                  className={pilihan}
                >
                  <FontAwesomeIcon icon={iniBufet ? faDoorOpen : faCouch} className="size-4" />
                  {iniBufet ? 'Buka tutup' : 'Coba duduk'}
                </button>
                <button type="button" disabled={mati} onClick={unduh} className={pilihan}>
                  <FontAwesomeIcon icon={faDownload} className="size-3.5" />
                  Simpan gambar
                </button>
              </div>
              <a
                href={buildWhatsAppLink(pesan)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-accent px-4 text-center font-semibold text-background transition hover:bg-accent-strong"
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                Tanya harga {r.jenis} ini
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
              <details className="group min-w-0 overflow-hidden rounded-xl border border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 px-3 text-center font-semibold [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Lihat isi pesannya</span>
                  <span className="hidden group-open:inline">Tutup isi pesan</span>
                </summary>
                <PratinjauChat
                  pesan={pesan}
                  kartu={{ gambar: '/og.jpg', judul: `${siteConfig.name} | ${siteConfig.tagline}` }}
                />
              </details>
              <a
                href={`#produk-${iniBufet ? mk.contoh : m.contoh}`}
                className="inline-flex min-h-11 items-center justify-center text-center leading-snug text-[0.95rem] font-semibold underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
              >
                Lihat foto asli model ini
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
