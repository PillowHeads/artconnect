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
    <div className="mx-auto w-full max-w-[1280px] pb-20 pt-10">
      <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6246ea]">PEMBAYARAN AMAN</p>
      <h1 className="mt-2 text-[36px] font-semibold leading-[1.45] text-[#202829]">
        Tinjau dan selesaikan pesanan
      </h1>

      <div className="mt-8 grid grid-cols-[720px_372px] gap-7">
        <section className="rounded-[10px] border border-[#e3e6df] bg-white p-6">
          <div className="flex items-center gap-3 text-[#27634f]">
            <ShieldCheck className="size-7" />
            <div>
              <h2 className="text-[18px] font-semibold text-[#202829]">Pembayaran Escrow Aman</h2>
              <p className="mt-1 text-[12px] text-[#68716e]">Nomor Pesanan: {order.id_pesanan}</p>
            </div>
          </div>

          <div className="mt-8 space-y-2">
            <label className="block text-[13px] font-medium text-[#202829]">Pilih Metode Pembayaran</label>
            {['QRIS / Virtual Account (Midtrans)', 'Transfer Bank BCA / Mandiri (Xendit)', 'GoPay / OVO'].map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMethod(m)}
                className={`flex h-[52px] w-full items-center gap-3 rounded-[8px] border px-4 text-left text-[14px] ${
                  method === m
                    ? 'border-[#27634f] bg-[#eaf2ed] font-semibold text-[#27634f]'
                    : 'border-[#e3e6df] bg-white text-[#202829]'
                }`}
              >
                <CreditCard className="size-5 text-[#6246ea]" />
                {m}
              </button>
            ))}
          </div>

          <button
            disabled={loading}
            onClick={handlePay}
            className="mt-8 h-[46px] w-full rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white disabled:bg-slate-300"
          >
            {loading ? 'Memverifikasi Webhook...' : 'Bayar sekarang  →'}
          </button>
        </section>

        <aside className="h-fit rounded-[10px] border border-[#e3e6df] bg-white p-5">
          <p className="text-[11px] font-semibold text-[#6246ea]">RINGKASAN PESANAN</p>
          <h2 className="mt-3 text-[22px] font-semibold text-[#202829]">{order.paket?.nama_paket}</h2>
          <p className="mt-2 text-[13px] text-[#68716e]">{order.paket?.artist?.nama}</p>
          <div className="my-5 h-px bg-[#e3e6df]" />
          <div className="flex items-end justify-between">
            <span className="text-[13px] text-[#68716e]">Total dana ditahan</span>
            <span className="text-[22px] font-semibold text-[#202829]">
              Rp{Number(order.pembayaran?.jumlah || 0).toLocaleString('id-ID')}
            </span>
          </div>
          <p className="mt-5 rounded-[8px] bg-[#eaf2ed] px-4 py-3 text-[12px] leading-[1.45] text-[#27634f]">
            Dana disimpan aman oleh escrow dan dicairkan setelah kamu mengonfirmasi karya selesai.
          </p>
        </aside>
      </div>
    </div>
  );
}