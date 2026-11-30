'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetch('/api/orders', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Gagal memuat daftar pesanan.');
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [router]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Menunggu_Pembayaran':
        return 'bg-[#fdf2f0] text-[#c94b2d] border-[#f5c2b8]';
      case 'Selesai':
        return 'bg-[#e6f4ef] text-[#27634f] border-[#bfe3d6]';
      default:
        return 'bg-[#f4f1ff] text-[#6246ea] border-[#d9d0ff]';
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center text-[14px] text-[#68716e]">
        Memuat daftar pesanan komisi...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6246ea]">
            RIWAYAT &amp; ANTREAN KOMISI
          </p>
          <h1 className="mt-1 font-serif text-[34px] text-[#202829]">Pesanan Saya</h1>
          <p className="mt-1 text-[13px] text-[#68716e]">
            Pantau status pembayaran escrow, tahapan progres ilustrasi, dan konfirmasi hasil akhir.
          </p>
        </div>

        <Link
          href="/explore"
          className="inline-flex h-[44px] items-center rounded-[8px] bg-[#6246ea] px-5 text-[13px] font-semibold text-white hover:bg-[#5238d4]"
        >
          + Buat Komisi Baru
        </Link>
      </div>

      {error && (
        <div className="mt-6 rounded-[8px] border border-[#f5c2b8] bg-[#fdf2f0] p-4 text-[13px] text-[#c94b2d]">
          {error}
        </div>
      )}

      {!error && orders.length === 0 ? (
        <div className="mt-8 rounded-[12px] border border-[#e3e6df] bg-white p-14 text-center">
          <h2 className="text-[18px] font-semibold text-[#202829]">Belum ada pesanan komisi</h2>
          <p className="mx-auto mt-2 max-w-md text-[13px] text-[#68716e]">
            Kamu belum memesan karya ilustrasi apa pun. Jelajahi katalog seniman dan pilih paket komisi pertamamu.
          </p>
          <Link
            href="/explore"
            className="mt-6 inline-flex h-[44px] items-center rounded-[8px] bg-[#6246ea] px-6 text-[13px] font-semibold text-white hover:bg-[#5238d4]"
          >
            Jelajahi Karya →
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => {
            const belumBayar =
              order.status_pesanan === 'Menunggu_Pembayaran' ||
              order.pembayaran?.status_pembayaran === 'Menunggu';

            return (
              <div
                key={order.id_pesanan}
                className="flex flex-col justify-between gap-6 rounded-[12px] border border-[#e3e6df] bg-white p-6 md:flex-row md:items-center"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${getStatusBadge(
                        order.status_pesanan
                      )}`}
                    >
                      {order.status_pesanan?.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[12px] text-[#68716e]">
                      ID Pesanan: #{String(order.id_pesanan).slice(0, 8)}
                    </span>
                  </div>

                  <h2 className="text-[20px] font-semibold text-[#202829]">
                    {order.paket?.nama_paket || 'Paket Komisi Ilustrasi'}
                  </h2>

                  <p className="text-[13px] text-[#68716e]">
                    Seniman:{' '}
                    <span className="font-medium text-[#202829]">
                      {order.paket?.artist?.nama || 'Artist ArtConnect'}
                    </span>
                    {order.brief?.deskripsi && (
                      <>
                        {' '}
                        • Konsep: <span className="italic">"{order.brief.deskripsi}"</span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 md:items-end">
                  <p className="text-[22px] font-semibold text-[#202829]">
                    Rp{Number(order.total_harga || order.paket?.harga || 0).toLocaleString('id-ID')}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {belumBayar ? (
                      <Link
                        href={`/checkout/${order.id_pesanan}`}
                        className="inline-flex h-[42px] items-center rounded-[8px] bg-[#6246ea] px-5 text-[13px] font-semibold text-white hover:bg-[#5238d4]"
                      >
                        Bayar Escrow Sekarang →
                      </Link>
                    ) : (
                      <Link
                        href={`/orders/${order.id_pesanan}`}
                        className="inline-flex h-[42px] items-center rounded-[8px] border border-[#6246ea] bg-[#f4f1ff] px-5 text-[13px] font-semibold text-[#6246ea] hover:bg-[#ebe5ff]"
                      >
                        Pantau Progres →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}