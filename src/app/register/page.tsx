'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [peran, setPeran] = useState<'Client' | 'Artist'>('Client');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, email, password, peran }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    router.push('/login');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-10">
      <h1 className="text-2xl font-bold mb-2">Daftar Akun Baru</h1>
      <p className="text-sm text-slate-500 mb-6">Pilih peran Anda untuk memulai di ArtConnect.</p>

      {error && <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {(['Client', 'Artist'] as const).map((role) => (
            <button
              type="button"
              key={role}
              onClick={() => setPeran(role)}
              className={`py-2.5 rounded-lg border text-sm font-medium ${
                peran === role
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Daftar sebagai {role}
            </button>
          ))}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nama Tampilan</label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">E-mail</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2"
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
          />
        </div>
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700"
        >
          Buat Akun
        </button>
      </form>

      <p className="text-sm text-center text-slate-500 mt-6">
        Sudah punya akun? <Link href="/login" className="text-emerald-600 font-medium">Masuk</Link>
      </p>
    </div>
  );
}