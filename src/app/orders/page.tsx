'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function ClientOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setOrders);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Pesanan Saya</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id_pesanan} className="bg-white p-5 rounded-2xl border border-slate-200 flex justify-between items-center">
            <div>
              <span className="text-xs font-mono text-slate-400">{o.id_pesanan}</span>
              <h3 className="font-bold text-lg">{o.paket?.nama_paket}</h3>
              <p className="text-sm text-slate-500">
                Artist: {o.paket?.artist?.nama} • Status: <strong>{o.status.replace('_', ' ')}</strong>
                {o.no_antrean ? ` (Antrean #${o.no_antrean})` : ''}
              </p>
            </div>
            <Link
              href={o.status === 'Menunggu_Pembayaran' ? `/checkout/${o.id_pesanan}` : `/orders/${o.id_pesanan}`}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              {o.status === 'Menunggu_Pembayaran' ? 'Bayar Sekarang' : 'Lacak Progres'}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}