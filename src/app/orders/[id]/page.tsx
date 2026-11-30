'use client';

import { useEffect, useState, use } from 'react';

const STAGES = ['Dalam_Antrean', 'Sketsa', 'Pewarnaan', 'Finalisasi', 'Menunggu_Konfirmasi', 'Selesai'];

export default function OrderTrackerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<any>(null);

  const loadOrder = () => {
    fetch(`/api/orders/${id}`).then((r) => r.json()).then(setOrder);
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  const handleComplete = async () => {
    if (!confirm('Konfirmasi karya selesai dan cairkan dana escrow ke Artist?')) return;
    const token = localStorage.getItem('token');
    await fetch(`/api/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status: 'Selesai', catatan: 'Klien mengonfirmasi selesai. Dana dicairkan.' }),
    });
    loadOrder();
  };

  if (!order) return <div className="p-8 text-center">Memuat pelacakan pesanan...</div>;

  const currentIndex = STAGES.indexOf(order.status);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="text-xs font-mono text-slate-400">{order.id_pesanan}</span>
          <h1 className="text-2xl font-bold">{order.paket?.nama_paket}</h1>
          <p className="text-sm text-slate-600">
            Status Escrow: <strong className="text-emerald-700">{order.pembayaran?.status_escrow}</strong>
          </p>
        </div>
        {order.no_antrean && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 px-5 py-3 rounded-2xl text-center">
            <span className="text-xs block">Posisi Antrean</span>
            <strong className="text-2xl">#{order.no_antrean}</strong>
          </div>
        )}
      </div>

      {/* Progress Stepper */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="font-bold mb-4">Tahapan Pengerjaan</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {STAGES.map((stage, idx) => (
            <div
              key={stage}
              className={`p-3 rounded-xl text-center text-xs font-semibold border ${
                idx <= currentIndex
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
            >
              {stage.replace('_', ' ')}
            </div>
          ))}
        </div>

        {order.status === 'Menunggu_Konfirmasi' && (
          <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex justify-between items-center">
            <span className="text-sm font-medium text-emerald-900">
              Seniman telah mengunggah hasil final. Silakan konfirmasi untuk mencairkan dana escrow.
            </span>
            <button
              onClick={handleComplete}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-emerald-700"
            >
              Konfirmasi Selesai
            </button>
          </div>
        )}
      </div>

      {/* Riwayat Progres & Pratinjau Ber-Watermark */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
        <h2 className="font-bold">Riwayat Progres & Pratinjau</h2>
        {order.progres?.map((p: any) => (
          <div key={p.id_progres} className="border-l-4 border-emerald-600 pl-4 py-2 space-y-2">
            <div className="flex justify-between text-sm">
              <strong>{p.tahap.replace('_', ' ')}</strong>
              <span className="text-xs text-slate-400">{new Date(p.dibuat_pada).toLocaleString('id-ID')}</span>
            </div>
            <p className="text-sm text-slate-600">{p.catatan}</p>
            {p.pratinjau && (
              <div className="relative inline-block overflow-hidden rounded-xl border border-slate-200">
                <img src={p.pratinjau} alt="Preview" className="max-h-64 object-contain" />
                {order.status !== 'Selesai' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                    <span className="text-white/70 font-bold text-xl tracking-widest -rotate-12 select-none">
                      ARTCONNECT WATERMARK
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}