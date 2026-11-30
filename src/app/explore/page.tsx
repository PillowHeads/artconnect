'use client';

import { useEffect, useState } from 'react';P
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function ExplorePage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [gaya, setGaya] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (gaya) params.set('gaya', gaya);

    fetch(`/api/catalog?${params.toString()}`)
      .then((r) => r.json())
      .then(setPackages);
  }, [search, gaya]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Jelajahi Paket Komisi</h1>
        <p className="text-sm text-slate-500">Temukan ilustrator berdasarkan gaya visual dan anggaran Anda.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama paket atau seniman..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl"
          />
        </div>
        <div className="flex gap-2">
          {['', 'Anime', 'Semi-Realis', 'Pixel Art'].map((style) => (
            <button
              key={style}
              onClick={() => setGaya(style)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                gaya === style
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {style || 'Semua Gaya'}
            </button>
          ))}
        </div>
      </div>

      {packages.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-500">
          Hasil tidak ditemukan. Coba ubah kata kunci atau filter gaya visual.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id_paket} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 text-sm">
                {pkg.artist.portofolio?.[0]?.gambar_url ? (
                  <img
                    src={pkg.artist.portofolio[0].gambar_url}
                    alt={pkg.nama_paket}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  'Pratinjau Karya'
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {pkg.artist.nama}
                  </span>
                  <h3 className="font-bold text-lg mt-2">{pkg.nama_paket}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Estimasi {pkg.estimasi_hari} hari • Maks {pkg.maks_revisi}x revisi
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Mulai dari</span>
                    <span className="font-bold text-emerald-700">
                      Rp{Number(pkg.harga).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <Link
                    href={`/artist/${pkg.artist.id_pengguna}`}
                    className="bg-emerald-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-emerald-700"
                  >
                    Lihat & Pesan
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}