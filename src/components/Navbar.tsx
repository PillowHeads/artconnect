'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<{ nama: string; peran: string } | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('user');
      if (saved && saved !== 'undefined') {
        setUser(JSON.parse(saved));
      }
    } catch {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 h-[82px] border-b border-[#e3e6df]/60 bg-[#fffffe]" data-node-id="25:24">
      <div className="relative mx-auto h-[82px] w-full max-w-[1440px]">
        <Link
          href="/"
          className="absolute left-[20px] top-[6px] flex h-[84px] w-[275px] items-center"
        >
          <img
            src="/images/artconnect-logo.png"
            alt="ArtConnect Logo"
            className="h-[84px] w-[73px] object-contain"
          />
          <span className="ml-[2px] text-[27px] font-bold leading-[1.45] text-[#202829]">
            ArtConnect
          </span>
        </Link>

        <Link
          href="/explore"
          className={`absolute left-[527px] top-[30px] w-[85px] text-center text-[16px] leading-[1.45] transition ${
            pathname === '/explore'
              ? 'font-semibold text-[#6246ea]'
              : 'text-[#202829] hover:text-[#6246ea]'
          }`}
        >
          Jelajahi
          {pathname === '/explore' && (
            <span className="absolute left-[12px] top-[22.5px] h-[3px] w-[61.5px] bg-[#6246ea]" />
          )}
        </Link>

<Link
          href="/cara-kerja"
          className={`absolute left-[634px] top-[31px] w-[100px] text-center text-[16px] leading-[1.45] transition ${
            pathname === '/cara-kerja'
              ? 'font-semibold text-[#6246ea]'
              : 'text-[#202829] hover:text-[#6246ea]'
          }`}
        >
          Cara kerja
          {pathname === '/cara-kerja' && (
            <span className="absolute left-[19px] top-[21.5px] h-[3px] w-[61.5px] bg-[#6246ea]" />
          )}
        </Link>

<Link
          href="/untuk-artist"
          className={`absolute left-[747px] top-[31px] w-[110px] text-center text-[16px] leading-[1.45] transition ${
            pathname === '/untuk-artist'
              ? 'font-semibold text-[#6246ea]'
              : 'text-[#202829] hover:text-[#6246ea]'
          }`}
        >
          Untuk artist
          {pathname === '/untuk-artist' && (
            <span className="absolute left-[24px] top-[21.5px] h-[3px] w-[61.5px] bg-[#6246ea]" />
          )}
        </Link>

        {!user ? (
          <>
            <Link
              href="/login"
              title="Pesanan & Checkout Saya"
              className="absolute left-[1022px] top-[28px]"
            >
              <img
                src="/images/navbar-cart.svg"
                alt="Keranjang Pesanan"
                className="h-[24px] w-[24px]"
              />
            </Link>
            <Link
              href="/login"
              className="absolute left-[1080px] top-[17px] grid h-[46px] w-[100px] place-items-center rounded-[8px] border border-[#e3e6df] bg-white text-[14px] font-semibold text-[#202829] hover:bg-[#faf9f6]"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="absolute left-[1196px] top-[17px] grid h-[46px] w-[164px] place-items-center rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white hover:bg-[#5238d4]"
            >
              Daftar
            </Link>
          </>
        ) : (
          <div className="absolute right-[40px] top-[17px] flex h-[46px] items-center gap-5">
            <Link
              href="/orders"
              title="Pesanan & Checkout Saya"
              className="flex items-center gap-2 text-[14px] font-semibold text-[#202829] hover:text-[#6246ea]"
            >
              <img
                src="/images/navbar-cart.svg"
                alt="Keranjang Pesanan"
                className="h-[22px] w-[22px]"
              />
              {user.peran === 'Client' && <span>Pesanan Saya</span>}
            </Link>

            {user.peran === 'Artist' && (
              <Link href="/dashboard/artist" className="text-[14px] font-semibold text-[#202829] hover:text-[#6246ea]">
                Dashboard Artist
              </Link>
            )}
            {user.peran === 'Admin' && (
              <Link href="/dashboard/admin" className="text-[14px] font-semibold text-[#202829] hover:text-[#6246ea]">
                Dashboard Admin
              </Link>
            )}

            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
              {user.nama} ({user.peran})
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1 text-[13px] font-medium text-rose-600 hover:text-rose-700"
            >
              <LogOut className="h-4 w-4" /> Keluar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}