'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function ExplorePage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [gaya, setGaya] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyOpenSlot, setOnlyOpenSlot] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (gaya) params.set('gaya', gaya);

    fetch(`/api/catalog?${params.toString()}`)
      .then((r) => r.json())
      .then(setPackages);
  }, [search, gaya]);

  const filteredPackages = packages.filter((pkg) => {
    const harga = Number(pkg.harga);
    if (minPrice && harga < Number(minPrice)) return false;
    if (maxPrice && harga > Number(maxPrice)) return false;

    if (onlyOpenSlot && (pkg.artist?.max_slot ?? 1) <= 0) return false;

    if (selectedTypes.length > 0) {
      const namaNormalized = pkg.nama_paket.toLowerCase().replace('-', ' ');
      const cocokJenis = selectedTypes.some((t) =>
        namaNormalized.includes(t.toLowerCase().replace('-', ' '))
      );
      if (!cocokJenis) return false;
    }

    return true;
  });

  const handleToggleType = (kind: string, checked: boolean) => {
    setSelectedTypes((prev) =>
      checked ? [...prev, kind] : prev.filter((item) => item !== kind)
    );
  };

  const handleReset = () => {
    setSearch('');
    setGaya('');
    setMinPrice('');
    setMaxPrice('');
    setOnlyOpenSlot(true);
    setSelectedTypes([]);
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] pb-16 pt-[33px]">
      <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6246ea]">
        TEMUKAN KOLABORATOR KREATIFMU
      </p>
      <h1 className="mt-2 font-serif text-[42px] leading-[1.45] text-[#202829]">
        Gaya unik. Kemungkinan tak terbatas.
      </h1>

      <div className="relative mt-4 h-[56px]">
        <Search className="absolute left-[18px] top-[16px] size-6 text-[#68716e]" />
        <input
          type="text"
          placeholder="Cari artist, karya, atau gaya ilustrasi…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-[56px] w-full rounded-[8px] border border-[#e3e6df] bg-white pl-[56px] pr-5 text-[14px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea]"
        />
      </div>

      <div className="mt-6 flex gap-[16px]">
        {['', 'Anime', 'Semi-Realis', 'Pixel Art', '3D', 'Editorial'].map((style) => (
          <button
            key={style}
            onClick={() => setGaya(style)}
            className={`h-[28px] w-[146px] rounded-[6px] text-[12px] font-medium ${
              gaya === style
                ? 'bg-[#202829] text-white'
                : 'border border-[#e3e6df] bg-white text-[#68716e]'
            }`}
          >
            {style || 'Semua gaya'}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-[240px_1fr] gap-8">
        <aside className="h-fit rounded-[10px] border border-[#e3e6df] bg-white px-5 py-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-[#202829]">Filter pencarian</h2>
            <button type="button" onClick={handleReset} className="text-[12px] text-[#c94b2d] hover:underline">
              Reset
            </button>
          </div>

          <div className="mt-4 h-px bg-[#e3e6df]" />
          <p className="mt-5 text-[14px] font-semibold text-[#202829]">Anggaran</p>

          <label className="mt-4 block text-[12px] text-[#68716e]">Mulai dari</label>
          <input
            type="number"
            placeholder="100000"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="mt-2 h-[44px] w-full rounded-[8px] border border-[#e3e6df] px-3 text-[13px] text-[#202829] outline-none focus:border-[#6246ea]"
          />

          <label className="mt-5 block text-[12px] text-[#68716e]">Sampai dengan</label>
          <input
            type="number"
            placeholder="1000000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="mt-2 h-[44px] w-full rounded-[8px] border border-[#e3e6df] px-3 text-[13px] text-[#202829] outline-none focus:border-[#6246ea]"
          />

          <div className="mt-7 h-px bg-[#e3e6df]" />
          <p className="mt-5 text-[14px] font-semibold text-[#202829]">Ketersediaan</p>
          <label className="mt-4 flex cursor-pointer items-center gap-2 text-[12px] text-[#68716e]">
            <input
              type="checkbox"
              checked={onlyOpenSlot}
              onChange={(e) => setOnlyOpenSlot(e.target.checked)}
              className="size-[13px] accent-[#6246ea]"
            />
            Slot komisi terbuka
          </label>
          <label className="mt-4 flex cursor-pointer items-center gap-2 text-[12px] text-[#68716e]">
            <input
              type="checkbox"
              checked={!onlyOpenSlot}
              onChange={(e) => setOnlyOpenSlot(!e.target.checked)}
              className="size-[13px] accent-[#6246ea]"
            />
            Semua artist
          </label>

          <div className="mt-6 h-px bg-[#e3e6df]" />
          <p className="mt-5 text-[14px] font-semibold text-[#202829]">Jenis karya</p>
          {['Headshot', 'Half-body', 'Full-body'].map((kind) => (
            <label key={kind} className="mt-3 flex cursor-pointer items-center gap-2 text-[12px] text-[#68716e]">
              <input
                type="checkbox"
                checked={selectedTypes.includes(kind)}
                onChange={(e) => handleToggleType(kind, e.target.checked)}
                className="size-[13px] accent-[#6246ea]"
              />
              {kind}
            </label>
          ))}
        </aside>

        <section>
          <div className="flex h-[29px] items-center justify-between">
            <h2 className="text-[20px] font-semibold text-[#202829]">Karya untuk inspirasimu</h2>
            <button type="button" className="text-[12px] text-[#68716e]">
              Urutkan: Rekomendasi&nbsp;&nbsp; ↓
            </button>
          </div>

          {filteredPackages.length === 0 ? (
            <div className="mt-6 rounded-[10px] border border-[#e3e6df] bg-white p-12 text-center text-[14px] text-[#68716e]">
              Hasil tidak ditemukan. Coba ubah kata kunci atau filter pencarian.
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => (
                <Link
                  key={pkg.id_paket}
                  href={`/artist/${pkg.artist.id_pengguna}`}
                  className="h-[330px] overflow-hidden rounded-[10px] border border-[#e3e6df] bg-white"
                >
                  <div className="relative h-[218px] bg-[#e3e6df]">
                    {pkg.artist.portofolio?.[0]?.gambar_url ? (
                      <img
                        src={pkg.artist.portofolio[0].gambar_url}
                        alt={pkg.nama_paket}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src="/images/Artwork.png"
                        alt={pkg.nama_paket}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute left-[14px] top-[14px] rounded-[6px] bg-white/95 px-[10px] py-[5px] text-[11px] font-semibold text-[#27634f]">
                      Slot tersedia
                    </span>
                  </div>
                  <div className="px-4 pt-3">
                    <h3 className="truncate text-[15px] font-semibold leading-[1.45] text-[#202829]">
                      {pkg.nama_paket}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#68716e]">
                      {pkg.artist.nama}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-[#202829]">
                        Rp{Number(pkg.harga).toLocaleString('id-ID')}
                      </span>
                      <span className="text-[12px] text-[#c94b2d]">★ 4,9</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {filteredPackages.length > 0 && (
            <div className="mt-10 flex items-center justify-between border-t border-[#e3e6df] pt-5">
              <p className="text-[12px] text-[#68716e]">
                Menampilkan {filteredPackages.length} karya • Halaman 1
              </p>
              <button type="button" className="h-[46px] w-[170px] rounded-[8px] border border-[#e3e6df] bg-white text-[13px] font-semibold text-[#202829]">
                Berikutnya →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}