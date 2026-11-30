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
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-10">
      <h1 className="text-2xl font-bold mb-2">Masuk ke ArtConnect</h1>
      <p className="text-sm text-slate-500 mb-6">Kelola komisi dan pantau antrean karya Anda.</p>

      {error && <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">E-mail</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
            placeholder="client@artconnect.id"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Kata Sandi</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700"
        >
          Masuk
        </button>
      </form>

      <p className="text-sm text-center text-slate-500 mt-6">
        Belum punya akun? <Link href="/register" className="text-emerald-600 font-medium">Daftar sekarang</Link>
      </p>
    </div>
  );
}