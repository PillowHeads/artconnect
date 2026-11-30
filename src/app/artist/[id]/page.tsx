'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';

export default function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [artist, setArtist] = useState<any>(null);
  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [deskripsi, setDeskripsi] = useState('');
  const [referensi, setReferensi] = useState('');
  const [catatan, setCatatan] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/artist/${id}`).then((r) => r.json()).then(setArtist);
  }, [id]);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');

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
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">{artist.nama}</h1>
          <p className="text-slate-600 text-sm mt-1">{artist.bio || 'Seniman Digital Independen'}</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl text-sm">
          Slot Antrean Aktif: <strong>{artist.activeQueue} / {artist.max_slot}</strong>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold mb-3">Galeri Portofolio</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {artist.portofolio?.map((item: any) => (
            <div key={item.id_portofolio} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <img src={item.gambar_url} alt={item.judul} className="h-40 w-full object-cover" />
              <div className="p-3">
                <p className="font-semibold text-sm">{item.judul}</p>
                <span className="text-xs text-slate-500">{item.gaya_visual}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold mb-3">Paket Komisi Tersedia</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {artist.paket?.map((pkg: any) => (
            <div key={pkg.id_paket} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg">{pkg.nama_paket}</h3>
                <span className="font-bold text-emerald-700">Rp{Number(pkg.harga).toLocaleString('id-ID')}</span>
              </div>
              <p className="text-xs text-slate-500">
                Estimasi: {pkg.estimasi_hari} hari • Kuota Revisi: {pkg.maks_revisi}x
              </p>
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{pkg.aturan_komisi}</p>
              <button
                disabled={slotFull}
                onClick={() => setSelectedPkg(pkg)}
                className="w-full bg-emerald-600 disabled:bg-slate-300 text-white py-2 rounded-lg font-medium hover:bg-emerald-700"
              >
                {slotFull ? 'Slot Antrean Penuh' : 'Pesan Paket Ini'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedPkg && (
        <div className="bg-white p-6 rounded-2xl border-2 border-emerald-600 space-y-4">
          <h2 className="text-xl font-bold">Formulir Brief Terstruktur — {selectedPkg.nama_paket}</h2>
          <form onSubmit={handleOrder} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Deskripsi Konsep Karya *</label>
              <textarea
                required
                rows={3}
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-3"
                placeholder="Jelaskan pose, ekspresi, palet warna, atau latar belakang..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tautan Referensi Visual (Google Drive/Pinterest)</label>
              <input
                type="text"
                value={referensi}
                onChange={(e) => setReferensi(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Catatan Khusus</label>
              <input
                type="text"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
                placeholder="Misal: Ukuran kanvas 1920x1080px"
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium">
                Lanjut ke Pembayaran Escrow
              </button>
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="border border-slate-300 px-4 py-2.5 rounded-lg"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}