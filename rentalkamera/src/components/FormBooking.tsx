'use client';

// Form booking: tidak menyimpan data apa pun. Semua isian disusun menjadi satu pesan WhatsApp ke admin.
import Image from 'next/image';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { Lingkar } from './Coretan';
import { GambarAlat, WhatsAppIcon } from './icons';
import { durasiJam, grup, identitasLain, identitasWajib, items, namaKamera, rupiah, type Item } from '@/data/rental';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type Paket = 'bokeh' | 'murah' | 'tanpa';
const tambahan = items.filter((i) => !i.kamera);
// Semua waktu dihitung dalam WIB, juga kalau HP penyewa memakai zona waktu lain
const JAM = 3_600_000;
const isoWib = (d: Date) => new Date(d.getTime() + 7 * JAM).toISOString();
const isoHari = (d: Date) => isoWib(d).slice(0, 10);
const waktuTeks = (d: Date) =>
  `${d.toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${isoWib(d).slice(11, 16).replace(':', '.')}`;
const bulat = (hari: string) => /^\d{1,2}$/.test(hari) && Number(hari) >= 2 && Number(hari) <= 30;
const diam = () => () => {};

/** Pilihan awal dari link, contoh /booking?unit=murah-700d&durasi=12 */
function awal(cari: string) {
  const q = new URLSearchParams(cari);
  const unit = items.find((i) => i.id === q.get('unit'));
  const p = unit ? unit.grup : q.get('paket');
  const durasi = durasiJam.find((d) => String(d) === q.get('durasi')) ?? 6;
  return {
    paket: (p === 'bokeh' || p === 'murah' ? p : unit ? 'tanpa' : 'murah') as Paket,
    unit: unit?.kamera ? unit.id : '',
    alat: unit && !unit.kamera ? [unit.id] : [],
    durasi: String(durasi),
    hari: '2',
    nama: '',
    tanggal: '',
    jam: '',
    id1: 'KTP',
    id2: '',
    perlu: '',
  };
}
type Isian = ReturnType<typeof awal>;
type Galat = Partial<Record<'unit' | 'tanggal' | 'jam' | 'hari' | 'nama' | 'id2', string>>;

export function FormBooking() {
  // Alamat halaman hanya ada di browser; kunci `key` memasang ulang form dengan pilihan dari link
  const cari = useSyncExternalStore(diam, () => window.location.search, () => '');
  const hariIni = useSyncExternalStore(diam, () => isoHari(new Date()), () => '');
  return <Form key={cari} mulai={awal(cari)} hariIni={hariIni} />;
}

function periksa(v: Isian, kamera?: Item, ambil?: Date | null): Galat {
  const g: Galat = {};
  if (v.paket !== 'tanpa' && !kamera) g.unit = 'Pilih kameranya dulu.';
  if (v.paket === 'tanpa' && !v.alat.length) g.unit = 'Pilih minimal satu lensa atau tripod.';
  if (!v.tanggal) g.tanggal = 'Isi tanggal ambil.';
  else if (!/^\d{4}-/.test(v.tanggal) || v.tanggal > isoHari(new Date(Date.now() + 366 * 24 * JAM))) g.tanggal = 'Cek lagi tahunnya, maksimal setahun ke depan.';
  if (!v.jam) g.jam = 'Isi jam ambil.';
  if (ambil && ambil.getTime() < Date.now()) g[v.tanggal < isoHari(new Date()) ? 'tanggal' : 'jam'] = 'Waktu ini sudah lewat.';
  if (v.durasi === 'hari' && !bulat(v.hari)) g.hari = 'Isi angka bulat, 2 sampai 30 hari.';
  if (!v.nama.trim()) g.nama = 'Isi nama penyewa.';
  if (!v.id2) g.id2 = 'Pilih identitas kedua.';
  else if (v.id2 === v.id1) g.id2 = 'Pilih yang berbeda dari identitas pertama.';
  return g;
}

function Form({ mulai, hariIni }: { mulai: Isian; hariIni: string }) {
  const [v, setV] = useState(mulai);
  const [galat, setGalat] = useState<Galat>({});
  const [link, setLink] = useState('');
  const ubah = (x: Partial<Isian>) => {
    setV((l) => ({ ...l, ...x }));
    setGalat((l) => Object.fromEntries(Object.entries(l).filter(([k]) => !(k in x) && !(k === 'unit' && ('alat' in x || 'paket' in x)) && !(k === 'id2' && 'id1' in x))));
    setLink('');
  };

  const kamera = v.paket === 'tanpa' ? undefined : items.find((i) => i.id === v.unit);
  const alat = tambahan.filter((i) => v.alat.includes(i.id));
  const barang = [...(kamera ? [kamera] : []), ...alat];
  const harian = v.durasi === 'hari';
  const d = durasiJam.findIndex((x) => String(x) === v.durasi);
  const total = harian ? null : barang.reduce((t, i) => t + (i.harga[d] ?? 0), 0);
  const durasiTeks = harian ? `${bulat(v.hari) ? Number(v.hari) : '...'} hari` : `${v.durasi} jam`;
  const ambil = /^\d{4}-/.test(v.tanggal) && v.jam ? new Date(`${v.tanggal}T${v.jam}+07:00`) : null;
  const kembali = ambil && (!harian || bulat(v.hari)) ? new Date(ambil.getTime() + (harian ? Number(v.hari) * 24 : Number(v.durasi)) * JAM) : null;
  // Dudukan lensa Canon tidak cocok dengan body Fujifilm
  const lensaBeda = kamera?.kamera === 'xa10' && alat.some((i) => i.grup === 'lensa');

  const gantiPaket = (paket: Paket) => {
    // Pertahankan kamera yang sama saat pindah paket, bila tersedia
    const sama = kamera && items.find((i) => i.grup === paket && i.kamera === kamera.kamera);
    ubah({ paket, unit: sama ? sama.id : paket === 'tanpa' ? v.unit : '' });
  };

  const kirim = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const g = periksa(v, kamera, ambil);
    setGalat(g);
    const pertama = (['unit', 'tanggal', 'jam', 'hari', 'nama', 'id2'] as const).find((k) => g[k]);
    if (pertama) {
      const el = e.currentTarget.querySelector<HTMLElement>(`[data-isian="${pertama}"]`);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: 'center' });
      return;
    }
    if (!ambil || !kembali) return;
    const pesan = [
      'Halo Re Rent, saya mau booking:',
      '',
      `Nama: ${v.nama.trim()}`,
      ...(kamera ? [`Kamera: ${kamera.nama} (${grup[kamera.grup].nama})`] : []),
      ...(alat.length ? [`${kamera ? 'Tambahan' : 'Alat'}: ${alat.map((i) => i.nama).join(', ')}`] : []),
      `Ambil: ${waktuTeks(ambil)} WIB`,
      `Durasi: ${durasiTeks}`,
      `Kembali: ${waktuTeks(kembali)} WIB`,
      `Identitas: ${v.id1} dan ${v.id2}`,
      ...(v.perlu.trim() ? [`Keperluan: ${v.perlu.trim()}`] : []),
      total === null ? 'Total: mohon dihitungkan untuk sewa lebih dari 1 hari' : `Total sesuai daftar harga: ${rupiah(total)}`,
      '',
      'Apakah unitnya tersedia di waktu itu?',
    ].join('\n');
    const url = buildWhatsAppLink(pesan);
    setLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={kirim} noValidate className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-12">
        <Bagian judul="Pilih kamera">
          <div className="grid gap-2 sm:grid-cols-3">
            {([['murah', 'Lensa kit, bisa zoom'], ['bokeh', 'Lensa fix, latar blur'], ['tanpa', 'Hanya lensa atau tripod']] as const).map(([p, k]) => (
              <label key={p} className="pilihan flex-col px-4 py-3 leading-snug">
                <input type="radio" name="paket" className="sr-only" checked={v.paket === p} onChange={() => gantiPaket(p)} />
                <span className="text-lg font-black">{p === 'tanpa' ? 'Tanpa kamera' : grup[p].nama}</span>
                <span className="text-muted">{k}</span>
              </label>
            ))}
          </div>
          {v.paket !== 'tanpa' && (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {items.filter((i) => i.grup === v.paket).map((i, n) => (
                <label key={i.id} className="pilihan flex-col items-center px-2 pt-3 pb-3 text-center leading-snug">
                  <input type="radio" name="unit" data-isian={n === 0 ? 'unit' : undefined} aria-describedby={galat.unit ? 'g-unit' : undefined} className="sr-only" checked={v.unit === i.id} onChange={() => ubah({ unit: i.id })} />
                  <span className="relative grid h-28 w-full max-w-40 place-items-center">
                    <Image src={`/unit/${i.kamera}.webp`} alt="" width={200} height={175} className="max-h-22 w-auto object-contain" />
                    <Lingkar className="inset-0 size-full text-accent-text" />
                  </span>
                  <span className="mt-1.5 font-black">{namaKamera[i.kamera!]}</span>
                  <span className="text-muted tabular-nums">{harian ? 'Harga dari admin' : rupiah(i.harga[d] ?? 0)}</span>
                </label>
              ))}
            </div>
          )}
          <h3 className="mt-6 mb-2 text-lg font-bold">{v.paket === 'tanpa' ? 'Pilih alatnya' : 'Tambah alat lain (boleh dilewati)'}</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {tambahan.map((i, n) => (
              <label key={i.id} className="pilihan min-h-16 items-center gap-3 py-2 pr-4 pl-2 leading-snug">
                <input
                  type="checkbox"
                  data-isian={n === 0 && v.paket === 'tanpa' ? 'unit' : undefined}
                  className="peer sr-only"
                  checked={v.alat.includes(i.id)}
                  onChange={(e) => ubah({ alat: e.target.checked ? [...v.alat, i.id] : v.alat.filter((x) => x !== i.id) })}
                />
                <GambarAlat id={i.id} className="h-12 w-18 shrink-0 text-badan" />
                <span className="min-w-0 flex-1 font-semibold">{i.nama}<span className="block font-normal text-muted tabular-nums">{harian ? 'Harga dari admin' : `+ ${rupiah(i.harga[d] ?? 0)}`}</span></span>
              </label>
            ))}
          </div>
          {lensaBeda && <p role="status" className="mt-3 font-semibold text-accent-text">Lensa sewaan ini untuk body Canon, tidak bisa dipasang di Fujifilm X-A10. Biarkan saja kalau memang untuk kamera Canon lain.</p>}
          <Pesan id="g-unit" isi={galat.unit} />
        </Bagian>

        <Bagian judul="Kapan dipakai">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[...durasiJam.map((j) => [String(j), `${j} jam`] as const), ['hari', 'Lebih dari 1 hari'] as const].map(([n, t]) => (
              <label key={n} className="pilihan min-h-13 items-center justify-center px-2 py-2 text-center leading-tight font-semibold">
                <input type="radio" name="durasi" className="sr-only" checked={v.durasi === n} onChange={() => ubah({ durasi: n })} />
                {t}
              </label>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {harian && (
              <Kolom nama="hari" label="Berapa hari?" galat={galat.hari} lebar>
                <input id="f-hari" data-isian="hari" type="number" inputMode="numeric" min={2} max={30} value={v.hari} onChange={(e) => ubah({ hari: e.target.value })} aria-invalid={!!galat.hari} aria-describedby="g-hari" className="isian sm:max-w-40" />
              </Kolom>
            )}
            <Kolom nama="tanggal" label="Tanggal ambil" galat={galat.tanggal}>
              <input id="f-tanggal" data-isian="tanggal" type="date" min={hariIni || undefined} max={hariIni ? `${Number(hariIni.slice(0, 4)) + 1}${hariIni.slice(4)}` : undefined} value={v.tanggal} onChange={(e) => ubah({ tanggal: e.target.value })} aria-invalid={!!galat.tanggal} aria-describedby="g-tanggal" className="isian" />
            </Kolom>
            <Kolom nama="jam" label="Jam ambil" galat={galat.jam}>
              <input id="f-jam" data-isian="jam" type="time" value={v.jam} onChange={(e) => ubah({ jam: e.target.value })} aria-invalid={!!galat.jam} aria-describedby="g-jam" className="isian" />
            </Kolom>
          </div>
        </Bagian>

        <Bagian judul="Data penyewa">
          <div className="grid gap-5 sm:grid-cols-2">
            <Kolom nama="nama" label="Nama sesuai identitas" galat={galat.nama} lebar>
              <input id="f-nama" data-isian="nama" autoComplete="name" maxLength={80} value={v.nama} onChange={(e) => ubah({ nama: e.target.value })} aria-invalid={!!galat.nama} aria-describedby="g-nama" className="isian" />
            </Kolom>
            <Kolom nama="id1" label="Identitas pertama (wajib)">
              <select id="f-id1" value={v.id1} onChange={(e) => ubah({ id1: e.target.value })} className="isian">
                {identitasWajib.map((x) => <option key={x}>{x}</option>)}
              </select>
            </Kolom>
            <Kolom nama="id2" label="Identitas kedua" galat={galat.id2}>
              <select id="f-id2" data-isian="id2" value={v.id2} onChange={(e) => ubah({ id2: e.target.value })} aria-invalid={!!galat.id2} aria-describedby="g-id2" className="isian">
                <option value="">Pilih</option>
                {identitasLain.map((x) => <option key={x}>{x}</option>)}
              </select>
            </Kolom>
            <Kolom nama="perlu" label="Dipakai untuk apa? (boleh kosong)" lebar>
              <input id="f-perlu" maxLength={160} value={v.perlu} onChange={(e) => ubah({ perlu: e.target.value })} className="isian" />
            </Kolom>
          </div>
          <p className="mt-4 text-muted">Cukup sebutkan jenis identitasnya. Kartu aslinya dibawa saat mengambil kamera.</p>
        </Bagian>
      </div>

      {/* Ringkasan berbentuk nota sewa, kertasnya putih di kedua mode */}
      <div className="terang drop-shadow-lg lg:sticky lg:top-24">
      <div className="nota p-6 !pb-11 sm:p-8">
        <h2 className="font-display text-[1.3rem]">Ringkasan booking</h2>
        <div aria-live="polite">
          <ul className="mt-5 grid gap-3">
            {barang.length === 0 && <li className="text-muted">Belum ada alat yang dipilih.</li>}
            {barang.map((i) => (
              <li key={i.id} className="flex justify-between gap-4 leading-snug">
                <span className="min-w-0">{i.nama}</span>
                {!harian && <span className="shrink-0 tabular-nums">{rupiah(i.harga[d] ?? 0)}</span>}
              </li>
            ))}
          </ul>
          <dl className="mt-5 grid gap-3 border-t border-dashed border-foreground/40 pt-5">
            {[['Durasi', durasiTeks], ['Ambil', ambil ? waktuTeks(ambil) : 'Belum diisi'], ['Kembali', kembali ? waktuTeks(kembali) : 'Mengikuti jam ambil']].map(([a, b]) => (
              <div key={a} className="flex justify-between gap-4 leading-snug">
                <dt className="text-muted">{a}</dt>
                <dd className="text-right">{b}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-dashed border-foreground/40 pt-5">
            <span className="text-lg">Total</span>
            <strong key={total} className="berubah font-display text-[1.75rem] font-normal tabular-nums">{total === null ? 'Dari admin' : rupiah(total)}</strong>
          </p>
        </div>
        <button type="submit" className="tombol tombol-utama mt-6 w-full text-lg"><WhatsAppIcon className="size-6 shrink-0" />Kirim ke WhatsApp</button>
        {Object.keys(galat).length > 0 && <p role="alert" className="mt-4 font-semibold text-accent-text">Masih ada isian yang perlu dilengkapi.</p>}
        {link && (
          <p role="status" className="mt-4 leading-relaxed">
            Tekan kirim di WhatsApp supaya pesannya sampai ke admin. Kalau WhatsApp tidak terbuka,{' '}
            <a href={link} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">buka dari sini</a>.
          </p>
        )}
        <p className="mt-4 leading-relaxed text-muted">Jadwal belum terkunci sampai admin membalas dan mengonfirmasi.</p>
      </div>
      </div>
    </form>
  );
}

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-display mb-4 text-[1.4rem]">{judul}</legend>
      {children}
    </fieldset>
  );
}
function Kolom({ nama, label, galat, lebar, children }: { nama: string; label: string; galat?: string; lebar?: boolean; children: ReactNode }) {
  return (
    <div className={`min-w-0 ${lebar ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={`f-${nama}`} className="mb-1.5 block font-semibold">{label}</label>
      {children}
      <Pesan id={`g-${nama}`} isi={galat} />
    </div>
  );
}
function Pesan({ id, isi }: { id: string; isi?: string }) {
  return isi ? <p id={id} className="mt-2 font-semibold text-accent-text">{isi}</p> : null;
}
