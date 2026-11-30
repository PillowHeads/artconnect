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
            MULAI PERJALANAN KREATIFMU
          </p>
          <h1 className="mt-2 text-[36px] font-semibold leading-[1.45] text-[#202829]">
            Buat akun ArtConnect
          </h1>
          <p className="mt-1 text-[14px] leading-[1.45] text-[#68716e]">
            Sudah punya akun?{' '}
            <Link href="/login" className="font-medium text-[#6246ea]">
              Masuk
            </Link>
          </p>

          {error && (
            <div className="mt-5 rounded-[8px] bg-rose-50 px-4 py-3 text-sm text-rose-600">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="mt-8">
            <p className="text-[13px] font-medium text-[#202829]">Saya ingin…</p>
            <div className="mt-2 grid grid-cols-2 gap-4">
              {([
                ['Client', 'Memesan karya'],
                ['Artist', 'Membuka komisi'],
              ] as const).map(([role, title]) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => setPeran(role)}
                  className={`h-[92px] rounded-[8px] border px-[15px] text-left ${
                    peran === role
                      ? 'border-[#27634f] bg-[#eaf2ed]'
                      : 'border-[#e3e6df] bg-white'
                  }`}
                >
                  <span
                    className={`block text-[15px] font-semibold leading-[1.45] ${
                      peran === role ? 'text-[#27634f]' : 'text-[#202829]'
                    }`}
                  >
                    {peran === role ? '●' : '○'}&nbsp; {title}
                  </span>
                  <span className="mt-4 block text-[12px] leading-[1.45] text-[#68716e]">
                    Daftar sebagai {role}
                  </span>
                </button>
              ))}
            </div>

            <label className="mt-8 block text-[13px] font-medium text-[#202829]">Nama lengkap</label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea]"
              placeholder="Nama Anda"
            />

            <label className="mt-6 block text-[13px] font-medium text-[#202829]">Alamat email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea]"
              placeholder="example@gmail.com"
            />

            <label className="mt-6 block text-[13px] font-medium text-[#202829]">Kata sandi</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-[48px] w-full rounded-[8px] border border-[#e3e6df] bg-white px-[14px] text-[14px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea]"
              placeholder="Minimal 8 karakter"
            />

            <label className="mt-6 flex items-start gap-2 text-[12px] text-[#68716e]">
              <input type="checkbox" defaultChecked className="mt-[1px] size-[13px] accent-[#6246ea]" />
              Saya menyetujui Ketentuan Layanan dan Kebijakan Privasi.
            </label>

            <button
              type="submit"
              className="mt-8 h-[46px] w-full rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
            >
              Buat akun&nbsp;&nbsp; →
            </button>
          </form>

          <p className="mt-8 text-[12px] text-[#68716e]">
            Akun admin tidak tersedia melalui pendaftaran publik.
          </p>
        </div>
      </section>
    </div>
  );
}