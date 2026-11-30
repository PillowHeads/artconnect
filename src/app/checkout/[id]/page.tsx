'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, CreditCard } from 'lucide-react';

export default function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<any>(null);
  const [method, setMethod] = useState('QRIS / Virtual Account (Midtrans)');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/orders/${id}`).then((r) => r.json()).then(setOrder);
  }, [id]);

  const handlePay = async () => {
    setLoading(true);
    const res = await fetch(`/api/orders/${id}/pay`, { method: 'POST' });
    if (res.ok) {
      router.push(`/orders/${id}`);
    } else {
      alert('Gagal memproses pembayaran');
      setLoading(false);
    }
  };

  if (!order) return <div className="p-8 text-center">Memuat tagihan escrow...</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 space-y-6">
      <div className="flex items-center gap-3 text-emerald-700">
        <ShieldCheck className="w-7 h-7" />
        <div>
          <h1 className="text-xl font-bold">Pembayaran Escrow Aman</h1>
          <p className="text-xs text-slate-500">Nomor Pesanan: {order.id_pesanan}</p>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">Paket Komisi</span>
          <span className="font-semibold">{order.paket?.nama_paket}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Seniman</span>
          <span className="font-semibold">{order.paket?.artist?.nama}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-slate-200 text-base">
          <span className="font-bold">Total Dana Ditahan (Escrow)</span>
          <span className="font-bold text-emerald-700">
            Rp{Number(order.pembayaran?.jumlah || 0).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Pilih Metode Pembayaran</label>
        {['QRIS / Virtual Account (Midtrans)', 'Transfer Bank BCA / Mandiri (Xendit)', 'GoPay / OVO'].map((m) => (
          <button
            type="button"
            key={m}
            onClick={() => setMethod(m)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left text-sm ${
              method === m ? 'border-emerald-600 bg-emerald-50 font-medium' : 'border-slate-200'
            }`}
          >
            <CreditCard className="w-4 h-4 text-emerald-600" />
            {m}
          </button>
        ))}
      </div>

      <button
        disabled={loading}
        onClick={handlePay}
        className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700"
      >
        {loading ? 'Memverifikasi Webhook...' : 'Simulasikan Bayar & Masuk Antrean'}
      </button>
    </div>
  );
}