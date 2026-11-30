import Link from 'next/link';
import { ShieldCheck, Clock, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-12 py-6">
      <section className="bg-gradient-to-br from-emerald-700 to-teal-800 text-white rounded-3xl p-10 md:p-16">
        <div className="max-w-2xl space-y-6">
          <span className="inline-block bg-white/15 px-3 py-1 rounded-full text-xs font-medium">
            Platform E-Commerce Art Commission Terpusat
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Wujudkan Karya Visual Kustom Tanpa Ribet DM.
          </h1>
          <p className="text-emerald-100 text-lg">
            Transaksi aman dengan sistem Escrow, brief terstruktur, dan pelacakan antrean progresif secara real-time.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/explore"
              className="bg-white text-emerald-800 font-semibold px-6 py-3 rounded-xl hover:bg-emerald-50"
            >
              Jelajahi Seniman
            </Link>
            <Link
              href="/register"
              className="border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10"
            >
              Buka Komisi Sekarang
            </Link>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-600" />
          <h3 className="font-bold text-lg">Pembayaran Escrow Aman</h3>
          <p className="text-sm text-slate-600">
            Dana ditahan sistem dan hanya dicairkan ke Artist setelah Anda mengonfirmasi karya selesai.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
          <Clock className="w-8 h-8 text-emerald-600" />
          <h3 className="font-bold text-lg">Antrean Progresif Transparan</h3>
          <p className="text-sm text-slate-600">
            Pantau nomor urut antrean dan pratinjau tahap Sketsa, Pewarnaan, hingga Finalisasi.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
          <Sparkles className="w-8 h-8 text-emerald-600" />
          <h3 className="font-bold text-lg">Formulir Brief Terstandar</h3>
          <p className="text-sm text-slate-600">
            Kirim deskripsi konsep, referensi gambar, dan kebutuhan khusus dalam satu formulir rapi.
          </p>
        </div>
      </section>
    </div>
  );
}