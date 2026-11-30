'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Palette, LogOut } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<{ nama: string; peran: string } | null>(null);
  const router = useRouter();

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
    }, []); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-emerald-700">
          <Palette className="w-6 h-6" />
          <span>ArtConnect</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/explore" className="hover:text-emerald-600">Jelajahi Karya</Link>

          {!user ? (
            <>
              <Link href="/login" className="hover:text-emerald-600">Masuk</Link>
              <Link
                href="/register"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
              >
                Daftar
              </Link>
            </>
          ) : (
            <>
              {user.peran === 'Client' && (
                <Link href="/orders" className="hover:text-emerald-600">Pesanan Saya</Link>
              )}
              {user.peran === 'Artist' && (
                <Link href="/dashboard/artist" className="hover:text-emerald-600">Dashboard Artist</Link>
              )}
              {user.peran === 'Admin' && (
                <Link href="/dashboard/admin" className="hover:text-emerald-600">Dashboard Admin</Link>
              )}
              <span className="text-xs bg-slate-100 px-3 py-1.5 rounded-full text-slate-600">
                {user.nama} ({user.peran})
              </span>
              <button
                onClick={handleLogout}
                className="text-rose-600 hover:text-rose-700 flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}