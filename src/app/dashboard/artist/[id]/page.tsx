'use client';

import { useEffect, useState } from 'react';

const NEXT_STAGE: Record<string, string> = {
  Dalam_Antrean: 'Sketsa',
  Sketsa: 'Pewarnaan',
  Pewarnaan: 'Finalisasi',
  Finalisasi: 'Menunggu_Konfirmasi',
};

export default function ArtistDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [previewUrl, setPreviewUrl] = useState('/images/sample1.png');
  const [namaPaket, setNamaPaket] = useState('');
  const [harga, setHarga] = useState('');
  const [estimasi, setEstimasi] = useState('5');
  const [revisi, setRevisi] = useState('2');
  const [aturan, setAturan] = useState('Personal use. Pembayaran via Escrow.');

  const loadOrders = () => {
    const token = localStorage.getItem('token');
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setOrders);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const advanceStage = async (order: any) => {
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
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Dashboard Seniman (Workspace)</h1>

      {/* Antrean Pesanan */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="font-bold text-lg">Antrean Pesanan Aktif</h2>
          <div className="flex items-center gap-2 text-xs">
            <span>Gambar Pratinjau Demo:</span>
            <select
              value={previewUrl}
              onChange={(e) => setPreviewUrl(e.target.value)}
              className="border border-slate-300 rounded-lg px-2 py-1"
            >
              <option value="/images/sample1.png">/images/sample1.png</option>
              <option value="/images/sample2.png">/images/sample2.png</option>
            </select>
          </div>
        </div>

        {orders.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada pesanan masuk.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id_pesanan} className="p-4 border border-slate-200 rounded-xl space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-slate-400">{o.id_pesanan}</span>
                    <h3 className="font-bold">
                      {o.no_antrean ? `[Antrean #${o.no_antrean}] ` : ''}
                      {o.paket?.nama_paket} — Klien: {o.client?.nama}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                    {o.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-sm bg-slate-50 p-3 rounded-lg">
                  <strong>Brief:</strong> {o.brief?.deskripsi}
                </p>
                {NEXT_STAGE[o.status] && (
                  <button
                    onClick={() => advanceStage(o)}
                    className="bg-emerald-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-emerald-700"
                  >
                    Lanjutkan ke Tahap: {NEXT_STAGE[o.status].replace('_', ' ')}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tambah Paket Komisi */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="font-bold text-lg mb-4">Tambah Paket Komisi Baru</h2>
        <form onSubmit={createPackage} className="grid md:grid-cols-2 gap-4">
          <input
            required
            placeholder="Nama Paket (misal: Chibi Full Color)"
            value={namaPaket}
            onChange={(e) => setNamaPaket(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2"
          />
          <input
            required
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2"
          />
          <input
            required
            type="number"
            placeholder="Estimasi Hari"
            value={estimasi}
            onChange={(e) => setEstimasi(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2"
          />
          <input
            required
            type="number"
            placeholder="Maks Revisi"
            value={revisi}
            onChange={(e) => setRevisi(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2"
          />
          <input
            required
            placeholder="Aturan Komisi & Hak Cipta"
            value={aturan}
            onChange={(e) => setAturan(e.target.value)}
            className="md:col-span-2 border border-slate-300 rounded-lg px-3 py-2"
          />
          <button type="submit" className="bg-emerald-600 text-white py-2.5 rounded-lg font-medium md:col-span-2">
            Simpan Paket Komisi
          </button>
        </form>
      </div>
    </div>
  );
}