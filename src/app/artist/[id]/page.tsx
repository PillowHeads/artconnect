'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';

const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    clientName: 'Budi Santoso',
    packageName: 'Anime Headshot / Avatar',
    rating: 5,
    date: '18 Nov 2026',
    comment: 'Hasilnya sangat memuaskan! Ekspresi karakter dan pencahayaannya sesuai banget sama referensi yang saya kirim, proses revisi sketsa juga cepat.',
  },
  {
    id: 'rev-2',
    clientName: 'Nadia Putri',
    packageName: 'Full Body Character Illustration',
    rating: 5,
    date: '04 Nov 2026',
    comment: 'Detail kostum dan proporsinya rapi banget. Komunikasi lewat progres tahap demi tahap bikin tenang karena tahu perkembangan gambarnya.',
  },
  {
    id: 'rev-3',
    clientName: 'Rizky Pratama',
    packageName: 'Anime Headshot / Avatar',
    rating: 5,
    date: '22 Okt 2026',
    comment: 'Selesai lebih cepat dari estimasi 4 hari dan file resolusi tingginya langsung siap pakai untuk avatar VTuber.',
  },
];

export default function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [artist, setArtist] = useState<any>(null);
  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [deskripsi, setDeskripsi] = useState('');
  const [referensi, setReferensi] = useState('');
  const [catatan, setCatatan] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [feedback, setFeedback] = useState('');
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'portofolio' | 'paket' | 'ulasan'>('portofolio');

  useEffect(() => {
    fetch(`/api/artist/${id}`).then((r) => r.json()).then(setArtist);
  }, [id]);

  useEffect(() => {
    if (selectedPkg) {
      document.getElementById('brief-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedPkg]);

  useEffect(() => {
    const savedArtists = localStorage.getItem('saved_artists');
    if (!savedArtists) {
      setIsSaved(false);
      return;
    }

    try {
      const parsed: unknown = JSON.parse(savedArtists);
      if (!Array.isArray(parsed)) throw new Error('Daftar artist tersimpan tidak valid.');
      setIsSaved(parsed.some((savedId) => String(savedId) === id));
    } catch {
      setFeedback('Daftar artist tersimpan tidak dapat dibaca.');
    }
  }, [id]);

  const requireClient = () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (!token || !savedUser) {
      router.push('/login');
      return null;
    }

    let user: { peran?: string };
    try {
      user = JSON.parse(savedUser);
    } catch {
      router.push('/login');
      return null;
    }

    if (user.peran !== 'Client') {
      setFeedback('Hanya akun Client yang bisa memesan komisi.');
      return null;
    }

    setFeedback('');
    return token;
  };

  const toggleSavedArtist = () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (!token || !savedUser) {
      router.push('/login');
      return;
    }

    try {
      JSON.parse(savedUser);
    } catch {
      router.push('/login');
      return;
    }

    const savedArtists = localStorage.getItem('saved_artists');
    let artistIds: string[] = [];
    if (savedArtists) {
      try {
        const parsed: unknown = JSON.parse(savedArtists);
        if (!Array.isArray(parsed)) throw new Error('Daftar artist tersimpan tidak valid.');
        artistIds = parsed.map(String);
      } catch {
        setFeedback('Daftar artist tersimpan tidak dapat dibaca.');
        return;
      }
    }

    const nextSaved = artistIds.includes(id)
      ? artistIds.filter((savedId) => savedId !== id)
      : [...artistIds, id];
    localStorage.setItem('saved_artists', JSON.stringify(nextSaved));
    setIsSaved(nextSaved.includes(id));
    setFeedback('');
  };

  const handleSelectPackage = (pkg: any) => {
    if (!requireClient()) return;
    setSelectedPkg(pkg);
    setTimeout(() => {
      document.getElementById('brief-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = requireClient();
    if (!token) return;

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id_paket: selectedPkg.id_paket,
        deskripsi,
        referensi,
        catatan,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.error);

    router.push(`/checkout/${data.id_pesanan}`);
  };

  if (!artist) return <div className="p-8 text-center">Memuat profil seniman...</div>;

  const slotFull = artist.activeQueue >= artist.max_slot;

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-10 lg:px-0">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-5">
          <div className="grid size-[88px] shrink-0 place-items-center overflow-hidden rounded-[16px] bg-[#202829] text-[28px] font-bold text-white">
            {artist.nama?.charAt(0) || 'A'}
          </div>
          <div>
            <h1 className="text-[26px] font-semibold leading-[1.45] text-[#202829] sm:text-[36px]">
              {artist.nama}
            </h1>
            <p className="mt-[-2px] text-[14px] text-[#68716e]">
              @{artist.nama?.toLowerCase().replace(/\s/g, '')} • Ilustrator karakter &amp; dunia fantasi
            </p>
            <p className="mt-3 text-[13px] text-[#68716e]">
              ★ 4,9&nbsp;&nbsp; · &nbsp;&nbsp;32 ulasan&nbsp;&nbsp; / &nbsp;&nbsp;Bandung, Indonesia
            </p>
          </div>
        </div>
        <div className="pt-0 text-right">
          <div className="inline-flex items-center justify-center rounded-full bg-[#e6f4ef] px-4 py-1.5 text-[12px] font-semibold text-[#27634f]">
            {artist.activeQueue} dari {artist.max_slot} slot tersedia
          </div>
          <button
            type="button"
            onClick={toggleSavedArtist}
            className={`mt-12 block h-[46px] w-[190px] rounded-[8px] border bg-white text-[13px] font-semibold ${
              isSaved
                ? 'border-[#6246ea] text-[#6246ea]'
                : 'border-[#e3e6df] text-[#202829]'
            }`}
          >
            {isSaved ? '✓ Artist tersimpan' : 'Simpan artist'}
          </button>
        </div>
      </header>

      <p className="mt-8 max-w-[870px] text-[18px] leading-[1.45] text-[#202829]">
        {artist.bio || 'Mewujudkan karakter dan cerita yang hidup, sederhana, dan penuh perasaan.'}
      </p>
      {feedback && (
        <p role="alert" className="mt-4 text-[13px] font-medium text-rose-600">
          {feedback}
        </p>
      )}

      {/* Navigasi Tab Aktif */}
      <div className="mt-12 border-b border-[#e3e6df]">
        <div className="flex h-[46px] gap-12 text-[15px]">
          {[
            { id: 'portofolio', label: 'Portofolio' },
            { id: 'paket', label: 'Paket komisi' },
            { id: 'ulasan', label: 'Ulasan (32)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as 'portofolio' | 'paket' | 'ulasan')}
              className={`relative pb-3 transition ${
                activeTab === tab.id
                  ? 'font-semibold text-[#202829]'
                  : 'text-[#68716e] hover:text-[#202829]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-[-1px] left-0 h-[3px] w-full bg-[#6246ea]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Konten Berdasarkan Tab */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[838px_400px] lg:gap-[42px]">
        <div>
          {activeTab === 'portofolio' && (
            <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-[438px_380px] sm:grid-rows-[194px_194px]">
              {artist.portofolio?.[0] && (
                <img
                  src={artist.portofolio[0].gambar_url}
                  alt={artist.portofolio[0].judul}
                  className="col-span-1 row-span-2 h-[408px] w-full rounded-[10px] object-cover"
                />
              )}
              {artist.portofolio?.slice(1, 3).map((item: any) => (
                <img
                  key={item.id_portofolio}
                  src={item.gambar_url}
                  alt={item.judul}
                  className="h-[194px] w-full rounded-[10px] object-cover"
                />
              ))}
            </div>
          )}

          {activeTab === 'paket' && (
            <div className="space-y-4">
              {artist.paket?.map((pkg: any) => (
                <div
                  key={pkg.id_paket}
                  className="flex items-center justify-between rounded-[10px] border border-[#e3e6df] bg-white p-6"
                >
                  <div className="max-w-[520px]">
                    <span className="rounded-[6px] bg-[#f4f1ff] px-2.5 py-1 text-[11px] font-semibold text-[#6246ea]">
                      {pkg.gaya_visual || 'Ilustrasi Kustom'}
                    </span>
                    <h3 className="mt-2.5 text-[20px] font-semibold text-[#202829]">
                      {pkg.nama_paket}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-[#68716e]">
                      {pkg.deskripsi || 'Ilustrasi karakter resolusi tinggi lengkap dengan file sumber dan pratinjau bertahap.'}
                    </p>
                    <p className="mt-3 text-[12px] font-medium text-[#27634f]">
                      ✓ Estimasi {pkg.estimasi_hari} hari pengerjaan &nbsp;•&nbsp; ✓ Maksimal {pkg.maks_revisi}x revisi
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[24px] font-semibold text-[#202829]">
                      Rp{Number(pkg.harga).toLocaleString('id-ID')}
                    </p>
                    <button
                      type="button"
                      disabled={slotFull}
                      onClick={() => handleSelectPackage(pkg)}
                      className="mt-3 h-[42px] rounded-[8px] bg-[#6246ea] px-5 text-[13px] font-semibold text-white hover:bg-[#5238d4] disabled:bg-slate-300"
                    >
                      {slotFull ? 'Slot Penuh' : 'Pilih Paket →'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ulasan' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-[10px] border border-[#e3e6df] bg-white px-6 py-4">
                <div>
                  <p className="text-[14px] font-semibold text-[#202829]">Rating Keseluruhan</p>
                  <p className="text-[12px] text-[#68716e]">Berdasarkan 32 pesanan terverifikasi</p>
                </div>
                <p className="text-[24px] font-bold text-[#c94b2d]">★ 4,9 / 5,0</p>
              </div>

              {SAMPLE_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-[10px] border border-[#e3e6df] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[14px] font-semibold text-[#202829]">{rev.clientName}</p>
                      <p className="text-[12px] text-[#68716e]">Paket: {rev.packageName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[13px] font-semibold text-[#c94b2d]">
                        {'★'.repeat(rev.rating)}
                      </p>
                      <p className="text-[11px] text-[#68716e]">{rev.date}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[#202829]">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Kartu Paket Komisi */}
        <aside className="space-y-5">
          {artist.paket?.map((pkg: any) => (
            <div
              key={pkg.id_paket}
              className={`rounded-[10px] border bg-white px-6 py-6 transition ${
                selectedPkg?.id_paket === pkg.id_paket
                  ? 'border-[#6246ea] ring-1 ring-[#6246ea]'
                  : 'border-[#e3e6df]'
              }`}
            >
              <p className="text-[11px] font-semibold text-[#6246ea]">PAKET KOMISI</p>
              <h2 className="mt-3 text-[23px] font-semibold leading-[1.45] text-[#202829]">
                {pkg.nama_paket}
              </h2>
              <p className="mt-3 text-[34px] font-semibold leading-[1.45] text-[#202829]">
                Rp{Number(pkg.harga).toLocaleString('id-ID')}
              </p>
              <p className="mt-2 text-[13px] text-[#68716e]">
                Karakter impianmu, dengan detail penuh.
              </p>
              <div className="my-5 h-px bg-[#e3e6df]" />
              <p className="whitespace-pre-line text-[13px] leading-[2] text-[#68716e]">
                ✓  Estimasi {pkg.estimasi_hari} hari
                {'\n'}✓  Maksimal {pkg.maks_revisi}x revisi
              </p>
              <div className="mt-5 h-[28px] rounded-[6px] border border-[#e3e6df] bg-[#eaf2ed] px-3 leading-[28px] text-[12px] text-[#27634f]">
                Antrean aktif {artist.activeQueue} / {artist.max_slot}
              </div>
              <button
                type="button"
                disabled={slotFull}
                onClick={() => handleSelectPackage(pkg)}
                className="mt-5 h-[46px] w-full rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white disabled:bg-slate-300"
              >
                {slotFull ? 'Slot Antrean Penuh' : 'Pesan komisi  →'}
              </button>
              <p className="mt-5 text-[12px] leading-[1.45] text-[#68716e]">
                Dana ditahan aman hingga kamu mengonfirmasi hasil akhir.
              </p>
            </div>
          ))}
        </aside>
      </div>

      <section className="mt-10 max-w-[830px]">
        <h2 className="text-[22px] font-semibold text-[#202829]">Aturan komisi</h2>
        <p className="mt-4 whitespace-pre-line text-[14px] leading-[1.45] text-[#68716e]">
          {artist.paket?.[0]?.aturan_komisi ||
            'Untuk penggunaan pribadi. Hak cipta tetap pada seniman; izin komersial perlu disepakati secara terpisah.'}
        </p>
      </section>

      {selectedPkg && (
        <section id="brief-form" className="mt-16 grid grid-cols-1 gap-7 rounded-[10px] lg:grid-cols-[720px_372px]">
          <div className="rounded-[10px] border border-[#e3e6df] bg-white p-6">
            <h2 className="text-[24px] font-semibold text-[#202829]">Detail konsep</h2>
            <form onSubmit={handleOrder} className="mt-6 space-y-6">
              <div>
                <label className="block text-[13px] font-medium text-[#202829]">Deskripsi konsep *</label>
                <textarea
                  required
                  rows={5}
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="mt-2 w-full rounded-[8px] border border-[#e3e6df] p-[14px] text-[14px] outline-none focus:border-[#6246ea]"
                  placeholder="Karakter perempuan dewasa, seorang penjaga taman bulan..."
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#202829]">Kebutuhan khusus</label>
                <input
                  type="text"
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none"
                  placeholder="Half-body, pose memegang bunga, ekspresi tenang"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#202829]">Referensi visual *</label>
                <input
                  type="text"
                  required
                  value={referensi}
                  onChange={(e) => setReferensi(e.target.value)}
                  className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none"
                  placeholder="https://..."
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="h-[46px] flex-1 rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white">
                  Lanjut ke Pembayaran Escrow
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPkg(null)}
                  className="h-[46px] rounded-[8px] border border-[#e3e6df] px-5 text-[14px]"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>

          <aside className="h-fit rounded-[10px] border border-[#e3e6df] bg-white p-5">
            <p className="text-[12px] font-semibold text-[#6246ea]">{artist.nama}</p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#202829]">{selectedPkg.nama_paket}</h3>
            <p className="mt-4 text-[30px] font-semibold text-[#202829]">
              Rp{Number(selectedPkg.harga).toLocaleString('id-ID')}
            </p>
            <p className="mt-3 text-[12px] text-[#68716e]">
              {selectedPkg.estimasi_hari} hari pengerjaan / {selectedPkg.maks_revisi} revisi
            </p>
          </aside>
        </section>
      )}
    </div>
  );
}