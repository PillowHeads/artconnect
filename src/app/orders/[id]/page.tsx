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
    <div className="mx-auto w-full max-w-[1280px] pb-20 pt-10">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-mono text-[#68716e]">{order.id_pesanan}</p>
          <h1 className="mt-2 text-[36px] font-semibold leading-[1.45] text-[#202829]">
            {order.paket?.nama_paket}
          </h1>
          <p className="mt-1 text-[13px] text-[#68716e]">
            Status Escrow:{' '}
            <strong className="text-[#27634f]">{order.pembayaran?.status_escrow}</strong>
          </p>
        </div>
        {order.no_antrean && (
          <div className="rounded-[10px] border border-[#e3e6df] bg-[#eaf2ed] px-6 py-4 text-center text-[#27634f]">
            <span className="block text-[12px]">Posisi Antrean</span>
            <strong className="mt-1 block text-[28px]">#{order.no_antrean}</strong>
          </div>
        )}
      </header>

      <section className="mt-8 rounded-[10px] border border-[#e3e6df] bg-white p-6">
        <h2 className="text-[18px] font-semibold text-[#202829]">Tahapan Pengerjaan</h2>
        <div className="mt-5 grid grid-cols-6 gap-2">
          {STAGES.map((stage, idx) => (
            <div
              key={stage}
              className={`h-[52px] rounded-[8px] border pt-3 text-center text-[12px] font-semibold ${
                idx <= currentIndex
                  ? 'border-[#6246ea] bg-[#6246ea] text-white'
                  : 'border-[#e3e6df] bg-[#faf9f6] text-[#68716e]'
              }`}
            >
              {stage.replaceAll('_', ' ')}
            </div>
          ))}
        </div>

        {order.status === 'Menunggu_Konfirmasi' && (
          <div className="mt-6 flex items-center justify-between rounded-[8px] border border-[#b9d0c2] bg-[#eaf2ed] p-4">
            <span className="text-[13px] font-medium text-[#27634f]">
              Seniman telah mengunggah hasil final. Silakan konfirmasi untuk mencairkan dana escrow.
            </span>
            <button
              onClick={handleComplete}
              className="ml-6 h-[46px] shrink-0 rounded-[8px] bg-[#6246ea] px-5 text-[14px] font-semibold text-white"
            >
              Konfirmasi Selesai
            </button>
          </div>
        )}
      </section>

      <section className="mt-8 rounded-[10px] border border-[#e3e6df] bg-white p-6">
        <h2 className="text-[18px] font-semibold text-[#202829]">Riwayat Progres &amp; Pratinjau</h2>
        {order.progres?.length ? (
          <div className="mt-5 space-y-6">
            {order.progres.map((p: any) => (
              <div key={p.id_progres} className="border-l-[3px] border-[#6246ea] pl-5">
                <div className="flex justify-between text-[13px]">
                  <strong className="text-[#202829]">{p.tahap.replaceAll('_', ' ')}</strong>
                  <span className="text-[#68716e]">{new Date(p.dibuat_pada).toLocaleString('id-ID')}</span>
                </div>
                <p className="mt-2 text-[13px] text-[#68716e]">{p.catatan}</p>
                {p.pratinjau && (
                  <div className="relative mt-4 inline-block max-h-[320px] overflow-hidden rounded-[10px] border border-[#e3e6df]">
                    <img src={p.pratinjau} alt="Preview" className="max-h-[320px] object-contain" />
                    {order.status !== 'Selesai' && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="select-none -rotate-12 text-[20px] font-bold tracking-widest text-white/70">
                          ARTCONNECT WATERMARK
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-5 text-[13px] text-[#68716e]">
            Belum ada riwayat progres yang dapat ditampilkan.
          </p>
        )}
      </section>
    </div>
  );
}