'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

const NEXT_STAGE: Record<string, string> = {
  Dalam_Antrean: 'Sketsa',
  Sketsa: 'Pewarnaan',
  Pewarnaan: 'Finalisasi',
  Finalisasi: 'Menunggu_Konfirmasi',
};

type CommissionPackage = {
  id_paket: string;
  nama_paket: string;
  harga: number | string;
  estimasi_hari: number;
  maks_revisi: number;
};

type PortfolioArtwork = {
  id_portofolio: string;
  judul: string;
  gambar_url: string;
  gaya_visual?: string;
};

type ArtistProfile = {
  id_pengguna: string;
  paket: CommissionPackage[];
  portofolio: PortfolioArtwork[];
};

type ArtistOrder = {
  id_pesanan: string;
  status: string;
  no_antrean?: number | null;
  paket?: { nama_paket?: string | null } | null;
  client?: { nama?: string | null } | null;
  brief?: { deskripsi?: string | null } | null;
  pembayaran?: { status_escrow?: string | null } | null;
};

export default function ArtistDashboardPage() {
  const [orders, setOrders] = useState<ArtistOrder[]>([]);
  const [artist, setArtist] = useState<ArtistProfile | null>(null);
  const [artistError, setArtistError] = useState('');
  const [portfolioError, setPortfolioError] = useState('');
  const [portfolioTitle, setPortfolioTitle] = useState('');
  const [portfolioImage, setPortfolioImage] = useState('/images/sample1.png');
  const [customPortfolioImage, setCustomPortfolioImage] = useState('');
  const [previewUrl, setPreviewUrl] = useState('/images/sample1.png');
  const [namaPaket, setNamaPaket] = useState('');
  const [harga, setHarga] = useState('');
  const [estimasi, setEstimasi] = useState('5');
  const [revisi, setRevisi] = useState('2');
  const [aturan, setAturan] = useState('Personal use. Pembayaran via Escrow.');

  const loadOrders = useCallback(() => {
    const token = localStorage.getItem('token');
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setOrders);
  }, []);

  const loadArtistProfile = useCallback(async (id: string) => {
    try {
      const response = await fetch(`/api/artist/${id}`);
      const data = await response.json();
      if (!response.ok) {
        setArtistError(data.error || 'Profil seniman gagal dimuat.');
        return;
      }
      setArtist(data);
      setArtistError('');
    } catch {
      setArtistError('Profil seniman gagal dimuat. Periksa koneksi lalu coba lagi.');
    }
  }, []);

  useEffect(() => {
    loadOrders();

    const initializeArtist = async () => {
      const savedUser = localStorage.getItem('user');
      if (!savedUser) throw new Error('Data akun tidak ditemukan. Silakan masuk kembali.');

      const user: { id_pengguna?: string } = JSON.parse(savedUser);
      if (!user.id_pengguna) {
        throw new Error('ID seniman tidak ditemukan. Silakan masuk kembali.');
      }
      await loadArtistProfile(user.id_pengguna);
    };
    void initializeArtist().catch((error: unknown) => {
      setArtistError(
        error instanceof Error ? error.message : 'Data akun tidak dapat dibaca. Silakan masuk kembali.',
      );
    });
  }, [loadArtistProfile, loadOrders]);

  const advanceStage = async (order: ArtistOrder) => {
    const next = NEXT_STAGE[order.status];
    if (!next) return;
    const token = localStorage.getItem('token');
    await fetch(`/api/orders/${order.id_pesanan}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        status: next,
        pratinjau: previewUrl,
        catatan: `Artist memperbarui progres ke tahap ${next.replace('_', ' ')}`,
      }),
    });
    loadOrders();
  };

  const createPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const res = await fetch('/api/packages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        nama_paket: namaPaket,
        harga,
        estimasi_hari: estimasi,
        maks_revisi: revisi,
        aturan_komisi: aturan,
      }),
    });
    if (res.ok) {
      alert('Paket komisi berhasil ditambahkan!');
      setNamaPaket('');
      setHarga('');
      if (artist?.id_pengguna) await loadArtistProfile(artist.id_pengguna);
    }
  };

  const createArtwork = async (e: React.FormEvent) => {
    e.preventDefault();
    setPortfolioError('');
    const token = localStorage.getItem('token');
    if (!token) {
      setPortfolioError('Sesi masuk tidak ditemukan. Silakan masuk kembali.');
      return;
    }

    try {
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          judul: portfolioTitle,
          gaya_visual: 'Ilustrasi Kustom',
          gambar_url: portfolioImage === 'custom' ? customPortfolioImage : portfolioImage,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setPortfolioError(data.error || 'Karya gagal ditambahkan ke portofolio.');
        return;
      }

      setArtist((current) =>
        current ? { ...current, portofolio: [...current.portofolio, data] } : current,
      );
      setPortfolioTitle('');
      setCustomPortfolioImage('');
      setPortfolioImage('/images/sample1.png');
    } catch {
      setPortfolioError('Karya gagal ditambahkan. Periksa koneksi lalu coba lagi.');
    }
  };

  const activeCount = orders.filter((order) => order.status !== 'Selesai').length;
  const heldCount = orders.filter((order) => order.pembayaran?.status_escrow === 'Ditahan').length;

  return (
    <div className="grid min-h-[calc(100vh-82px)] grid-cols-[233px_1fr] bg-[#faf9f6]">
      <aside className="border-r border-[#e3e6df] bg-[#fffffe] px-4 py-8">
        <p className="px-3 text-[10px] font-semibold tracking-[0.12em] text-[#68716e]">
          ARTIST WORKSPACE
        </p>
        <nav className="mt-6 space-y-2">
          {[
            { label: 'Ringkasan & Antrean', href: '#antrean', sectionId: 'antrean' },
            { label: 'Paket Komisi Saya', href: '#paket-saya', sectionId: 'paket-saya' },
            { label: 'Portofolio Karya', href: '#portofolio-saya', sectionId: 'portofolio-saya' },
            {
              label: 'Lihat Profil Publik',
              href: artist?.id_pengguna ? `/artist/${artist.id_pengguna}` : '/login',
            },
          ].map(({ label, href, sectionId }, index) => (
            <Link
              key={label}
              href={href}
              onClick={(event) => {
                if (!sectionId) return;
                event.preventDefault();
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`flex h-[44px] items-center rounded-[8px] px-3 text-[14px] ${
                index === 0
                  ? 'bg-[#eaf2ed] font-semibold text-[#27634f]'
                  : 'text-[#68716e] hover:bg-[#faf9f6]'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-[420px] rounded-[10px] border border-[#e3e6df] bg-[#faf9f6] p-4">
          <p className="text-[14px] font-semibold text-[#202829]">Butuh bantuan?</p>
          <p className="mt-2 text-[12px] leading-[1.45] text-[#68716e]">
            Tim ArtConnect siap mendampingimu.
          </p>
          <button type="button" className="mt-5 text-[12px] font-medium text-[#6246ea]">
            Pusat bantuan ↗
          </button>
        </div>
      </aside>

      <main className="px-12 py-10">
        <section id="antrean" className="scroll-mt-8">
          <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6246ea]">
            ARTIST WORKSPACE
          </p>
          <h1 className="mt-2 text-[36px] font-semibold leading-[1.45] text-[#202829]">
            Ringkasan dan antrean
          </h1>

          <div className="mt-8 grid grid-cols-3 gap-5">
            {[
              ['Pesanan aktif', activeCount.toString(), 'Dalam pengerjaan'],
              ['Dana ditahan', heldCount.toString(), 'Escrow aktif'],
              ['Paket komisi', artist?.paket.length.toString() || '0', 'Paket tersedia'],
            ].map(([label, value, note]) => (
              <div
                key={label}
                className="h-[138px] rounded-[10px] border border-[#e3e6df] bg-white p-5"
              >
                <p className="text-[12px] text-[#68716e]">{label}</p>
                <p className="mt-3 text-[28px] font-semibold text-[#202829]">{value}</p>
                <p className="mt-2 text-[12px] text-[#68716e]">{note}</p>
              </div>
            ))}
          </div>

          <section className="mt-8 rounded-[10px] border border-[#e3e6df] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[20px] font-semibold text-[#202829]">Antrean pesanan aktif</h2>
                <p className="mt-1 text-[12px] text-[#68716e]">
                  Perbarui tahapan pengerjaan pesanan klien.
                </p>
              </div>
              <label className="flex items-center gap-2 text-[12px] text-[#68716e]">
                Gambar pratinjau
                <select
                  value={previewUrl}
                  onChange={(e) => setPreviewUrl(e.target.value)}
                  className="h-[36px] rounded-[8px] border border-[#e3e6df] bg-white px-2 text-[12px] text-[#202829]"
                >
                  <option value="/images/Artwork.png">Artwork.png</option>
                  <option value="/images/Nara sample.png">Nara sample.png</option>
                </select>
              </label>
            </div>

            {orders.length === 0 ? (
              <p className="mt-6 rounded-[8px] bg-[#faf9f6] p-5 text-[13px] text-[#68716e]">
                Belum ada pesanan masuk.
              </p>
            ) : (
              <div className="mt-5 space-y-3">
                {orders.map((order) => (
                  <article
                    key={order.id_pesanan}
                    className="rounded-[8px] border border-[#e3e6df] p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[11px] font-mono text-[#68716e]">{order.id_pesanan}</p>
                        <h3 className="mt-1 text-[15px] font-semibold text-[#202829]">
                          {order.no_antrean ? `[Antrean #${order.no_antrean}] ` : ''}
                          {order.paket?.nama_paket} — Klien: {order.client?.nama}
                        </h3>
                      </div>
                      <span className="rounded-[6px] bg-[#eaf2ed] px-3 py-1 text-[11px] font-semibold text-[#27634f]">
                        {order.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="mt-3 rounded-[8px] bg-[#faf9f6] p-3 text-[13px] text-[#68716e]">
                      <strong className="text-[#202829]">Brief:</strong> {order.brief?.deskripsi}
                    </p>
                    {NEXT_STAGE[order.status] && (
                      <button
                        onClick={() => advanceStage(order)}
                        className="mt-4 h-[38px] rounded-[8px] bg-[#6246ea] px-4 text-[12px] font-semibold text-white"
                      >
                        Lanjutkan ke Tahap: {NEXT_STAGE[order.status].replace('_', ' ')}
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>

        <section
          id="paket-saya"
          className="mt-8 scroll-mt-8 rounded-[10px] border border-[#e3e6df] bg-white p-6"
        >
          <h2 className="text-[20px] font-semibold text-[#202829]">Daftar Paket Komisi Aktif</h2>
          {artistError && <p role="alert" className="mt-3 text-[13px] text-rose-600">{artistError}</p>}
          {!artistError && artist?.paket.length === 0 && (
            <p className="mt-4 rounded-[8px] bg-[#faf9f6] p-4 text-[13px] text-[#68716e]">
              Belum ada paket komisi.
            </p>
          )}
          {artist?.paket.length ? (
            <div className="mt-5 grid grid-cols-2 gap-4">
              {artist.paket.map((pkg) => (
                <article key={pkg.id_paket} className="rounded-[8px] border border-[#e3e6df] p-4">
                  <h3 className="font-semibold text-[#202829]">{pkg.nama_paket}</h3>
                  <p className="mt-2 text-[14px] text-[#202829]">
                    Rp{Number(pkg.harga).toLocaleString('id-ID')}
                  </p>
                  <p className="mt-2 text-[12px] text-[#68716e]">
                    Estimasi {pkg.estimasi_hari} hari · Maks. {pkg.maks_revisi} revisi
                  </p>
                </article>
              ))}
            </div>
          ) : null}

          <h2 className="mt-8 text-[20px] font-semibold text-[#202829]">
            Tambah Paket Komisi Baru
          </h2>
          <form onSubmit={createPackage} className="mt-5 grid grid-cols-2 gap-4">
            <input
              required
              placeholder="Nama Paket (misal: Chibi Full Color)"
              value={namaPaket}
              onChange={(e) => setNamaPaket(e.target.value)}
              className="h-[48px] rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
            />
            <input
              required
              type="number"
              placeholder="Harga (Rp)"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              className="h-[48px] rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
            />
            <input
              required
              type="number"
              placeholder="Estimasi Hari"
              value={estimasi}
              onChange={(e) => setEstimasi(e.target.value)}
              className="h-[48px] rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
            />
            <input
              required
              type="number"
              placeholder="Maks Revisi"
              value={revisi}
              onChange={(e) => setRevisi(e.target.value)}
              className="h-[48px] rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
            />
            <input
              required
              placeholder="Aturan Komisi & Hak Cipta"
              value={aturan}
              onChange={(e) => setAturan(e.target.value)}
              className="col-span-2 h-[48px] rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
            />
            <button
              type="submit"
              className="col-span-2 h-[46px] rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
            >
              Simpan Paket Komisi
            </button>
          </form>
        </section>

        <section
          id="portofolio-saya"
          className="mt-8 scroll-mt-8 rounded-[10px] border border-[#e3e6df] bg-white p-6"
        >
          <h2 className="text-[20px] font-semibold text-[#202829]">Portofolio Karya</h2>
          <form onSubmit={createArtwork} className="mt-5 grid grid-cols-2 gap-4">
            <label className="text-[13px] font-medium text-[#202829]">
              Judul Karya
              <input
                required
                value={portfolioTitle}
                onChange={(e) => setPortfolioTitle(e.target.value)}
                className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
              />
            </label>
            <label className="text-[13px] font-medium text-[#202829]">
              Gambar Karya
              <select
                value={portfolioImage}
                onChange={(e) => setPortfolioImage(e.target.value)}
                className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
              >
                <option value="/images/Artwork.png">Artwork.png</option>
                <option value="/images/sample1.png">sample1.png</option>
                <option value="/images/sample2.png">sample2.png</option>
                <option value="custom">URL gambar kustom</option>
              </select>
            </label>
            {portfolioImage === 'custom' && (
              <label className="col-span-2 text-[13px] font-medium text-[#202829]">
                URL Gambar
                <input
                  required
                  type="url"
                  value={customPortfolioImage}
                  onChange={(e) => setCustomPortfolioImage(e.target.value)}
                  placeholder="https://..."
                  className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] px-[14px] text-[14px] outline-none focus:border-[#6246ea]"
                />
              </label>
            )}
            {portfolioError && (
              <p role="alert" className="col-span-2 text-[13px] text-rose-600">
                {portfolioError}
              </p>
            )}
            <button
              type="submit"
              className="col-span-2 h-[46px] rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
            >
              Tambahkan Karya
            </button>
          </form>

          {artist?.portofolio.length ? (
            <div className="mt-6 grid grid-cols-3 gap-4">
              {artist.portofolio.map((artwork) => (
                <article
                  key={artwork.id_portofolio}
                  className="overflow-hidden rounded-[8px] border border-[#e3e6df] bg-white"
                >
                  <Image
                    src={artwork.gambar_url}
                    alt={artwork.judul}
                    width={600}
                    height={380}
                    unoptimized
                    className="h-[190px] w-full object-cover"
                  />
                  <h3 className="p-3 text-[14px] font-semibold text-[#202829]">{artwork.judul}</h3>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-[8px] bg-[#faf9f6] p-4 text-[13px] text-[#68716e]">
              Belum ada karya di portofolio.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
