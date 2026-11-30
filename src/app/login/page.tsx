'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    if (data.user.peran === 'Artist') window.location.href = '/dashboard/artist';
    else if (data.user.peran === 'Admin') window.location.href = '/dashboard/admin';
    else window.location.href = '/explore';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-80px)] w-full bg-[#faf9f6]">
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#2b302e] p-12 text-white">
        <img
          src="/images/sample3.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b302e]/70 via-[#2b302e]/30 to-[#2b302e]/75" />
        <div className="relative z-10 flex items-center gap-3">
          <img src="/images/artconnect-logo.png" alt="" className="size-10 object-contain" />
          <span className="text-[22px] font-semibold">ArtConnect</span>
        </div>
        <div className="relative z-10 max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#d9cfff]">
            RUANG BERTEMU IDE &amp; SENIMAN
          </p>
          <h2 className="mt-4 font-serif text-[42px] leading-[1.3]">
            Setiap ide punya cerita untuk diwujudkan.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-white/80">
            Temukan seniman yang tepat dan wujudkan karya kustom dengan proses yang aman dan transparan.
          </p>
        </div>
        <p className="relative z-10 text-[12px] text-white/70">
          Transaksi terlindungi. Proses transparan. Kreativitas tanpa batas.
        </p>
      </aside>

      <section className="flex items-center justify-center bg-[#faf9f6] px-8 py-12">
        <div className="w-full max-w-[500px]">
          <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6246ea]">
            SELAMAT DATANG KEMBALI
          </p>
          <h1 className="mt-2 text-[36px] font-semibold leading-[1.45] text-[#202829]">
            Masuk ke ArtConnect
          </h1>
          <p className="mt-1 text-[14px] leading-[1.45] text-[#68716e]">
            Belum punya akun?{' '}
            <Link href="/register" className="font-medium text-[#6246ea]">
              Daftar sekarang
            </Link>
          </p>

          {error && (
            <div className="mt-5 rounded-[8px] bg-rose-50 px-4 py-3 text-sm text-rose-600">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-8">
            <label className="block text-[13px] font-medium text-[#202829]">Alamat email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea]"
              placeholder="Example@email.com"
            />

            <label className="mt-8 block text-[13px] font-medium text-[#202829]">Kata sandi</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] text-[#202829] outline-none focus:border-[#6246ea]"
              placeholder="••••••••••••"
            />

            <div className="mt-8 flex items-center justify-between text-[13px]">
              <label className="flex items-center gap-2 text-[#68716e]">
                <input type="checkbox" defaultChecked className="size-[13px] accent-[#6246ea]" />
                Ingat saya
              </label>
              <button type="button" className="font-medium text-[#6246ea]">
                Lupa kata sandi?
              </button>
            </div>

            <button
              type="submit"
              className="mt-8 h-[46px] w-full rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
            >
              Masuk&nbsp;&nbsp; →
            </button>
          </form>

          <div className="mt-10 min-h-[100px] rounded-[8px] bg-[#eaf2ed] px-5 py-4 text-[#27634f]">
            <p className="text-[14px] font-semibold leading-[1.45]">
              Satu pintu, ruang kerjamu sendiri.
            </p>
            <p className="mt-2 text-[13px] leading-[1.45]">
              Kamu akan diarahkan ke dashboard sesuai peran akunmu: Client, Artist, atau Admin.
            </p>
          </div>

          <p className="mt-10 text-[12px] text-[#68716e]">
            Transaksi terlindungi. Proses transparan. Kreativitas tanpa batas.
          </p>
        </div>
      </section>
    </div>
  );
}