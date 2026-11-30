'use client';

import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [portfolios, setPortfolios] = useState<any[]>([]);

  const loadData = () => {
    const token = localStorage.getItem('token');
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setOrders);
    fetch('/api/portfolio').then((r) => r.json()).then(setPortfolios);
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalDitahan = orders
    .filter((o) => o.pembayaran?.status_escrow === 'Ditahan')
    .reduce((acc, o) => acc + Number(o.pembayaran?.jumlah || 0), 0);

  const totalDicairkan = orders
    .filter((o) => o.pembayaran?.status_escrow === 'Dicairkan')
    .reduce((acc, o) => acc + Number(o.pembayaran?.jumlah || 0), 0);

  const deletePortfolio = async (id: string) => {
    if (!confirm('Hapus konten portofolio ini?')) return;
    await fetch(`/api/portfolio?id=${id}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Dashboard Admin — Escrow & Moderasi</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <span className="text-xs text-slate-500">Total Transaksi</span>
          <p className="text-2xl font-bold mt-1">{orders.length} Pesanan</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <span className="text-xs text-slate-500">Dana Ditahan (Escrow Aktif)</span>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            Rp{totalDitahan.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <span className="text-xs text-slate-500">Dana Dicairkan ke Artist</span>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            Rp{totalDicairkan.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      {/* Laporan Transaksi Escrow */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 overflow-x-auto">
        <h2 className="font-bold text-lg mb-4">Laporan Transaksi & Escrow</h2>
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="py-2">ID Pesanan</th>
              <th>Client</th>
              <th>Artist</th>
              <th>Nominal</th>
              <th>Status Pesanan</th>
              <th>Status Escrow</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id_pesanan} className="border-b border-slate-100">
                <td className="py-3 font-mono text-xs">{o.id_pesanan}</td>
                <td>{o.client?.nama}</td>
                <td>{o.paket?.artist?.nama}</td>
                <td>Rp{Number(o.pembayaran?.jumlah || 0).toLocaleString('id-ID')}</td>
                <td>{o.status.replace('_', ' ')}</td>
                <td className="font-semibold text-emerald-700">{o.pembayaran?.status_escrow}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Moderasi Konten Portofolio */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="font-bold text-lg mb-4">Moderasi Konten Portofolio</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {portfolios.map((p) => (
            <div key={p.id_portofolio} className="border border-slate-200 rounded-xl p-3 flex justify-between items-center">
              <div>
                <p className="font-semibold text-sm">{p.judul}</p>
                <p className="text-xs text-slate-500">Oleh: {p.artist?.nama} ({p.gaya_visual})</p>
              </div>
              <button
                onClick={() => deletePortfolio(p.id_portofolio)}
                className="text-xs bg-rose-50 text-rose-600 px-3 py-1.5 rounded-lg hover:bg-rose-100"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}