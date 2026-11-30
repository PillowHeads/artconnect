import Link from 'next/link';
import { CalendarCheck, Wallet, Layers, SlidersHorizontal, ArrowRight } from 'lucide-react';

export default function UntukArtistPage() {
  const benefits = [
    {
      title: 'Kendali Penuh atas Slot Antrean',
      desc: 'Atur batas maksimal antrean aktif (misalnya 3 slot per minggu). Saat slot penuh, pemesanan baru otomatis dijeda agar ritme berkaryamu tetap sehat.',
      icon: CalendarCheck,
    },
    {
      title: 'Paket Komisi & Aturan Jelas',
      desc: 'Tentukan harga, estimasi hari pengerjaan, batas maksimal revisi, serta ketentuan penggunaan (Personal/Commercial) sejak awal.',
      icon: SlidersHorizontal,
    },
    {
      title: 'Pembayaran Terjamin Sebelum Sketsa',
      desc: 'Setiap pesanan masuk sudah diamankan oleh sistem Escrow. Fokus saja berkarya tanpa perlu khawatir klien kabur setelah revisi.',
      icon: Wallet,
    },
    {
      title: 'Pelacakan Progres Terstruktur',
      desc: 'Unggah pembaruan bertahap (Sketsa, Lineart, Base Color, Final) dalam satu dasbor rapi tanpa chat yang tercecer di banyak aplikasi.',
      icon: Layers,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 pt-12">
      {/* Banner Utama Coral/Merah khas ArtConnect */}
      <div className="flex flex-col items-start justify-between gap-8 rounded-[16px] bg-[#e25753] p-8 text-white md:flex-row md:items-center md:p-14">
        <div className="max-w-[620px]">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-white/90">
            KHUSUS ILUSTRATOR &amp; KREATOR VISUAL
          </p>
          <h1 className="mt-3 font-serif text-[38px] leading-[1.25] md:text-[46px]">
            Bakatmu layak menemukan lebih banyak cerita.
          </h1>
          <p className="mt-4 text-[15px] leading-[1.6] text-white/90">
            Atur komisi, jaga ritme berkarya dengan manajemen slot otomatis, dan terima
            pembayaran dengan aman lewat sistem escrow ArtConnect.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="inline-flex h-[48px] items-center gap-2 rounded-[8px] bg-[#6246ea] px-6 text-[14px] font-semibold text-white shadow-sm hover:bg-[#5238d4]"
            >
              Mulai sebagai artist <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-[48px] items-center rounded-[8px] bg-white/15 px-6 text-[14px] font-semibold text-white backdrop-blur-sm hover:bg-white/25"
            >
              Masuk ke Dashboard Artist
            </Link>
          </div>
        </div>

        {/* Kartu Ringkasan Simulasi Penghasilan / Slot */}
        <div className="w-full max-w-[360px] rounded-[12px] bg-white p-6 text-[#202829] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#6246ea]">DASHBOARD KREATOR</span>
            <span className="rounded-full bg-[#e6f4ef] px-3 py-1 text-[11px] font-semibold text-[#27634f]">
              Slot Terbuka (2/3)
            </span>
          </div>
          <p className="mt-4 text-[13px] text-[#68716e]">Dana Escrow Tertahan (Aktif)</p>
          <p className="mt-1 text-[30px] font-bold text-[#202829]">Rp1.050.000</p>
          <div className="my-4 h-px bg-[#e3e6df]" />
          <div className="space-y-2.5 text-[12px]">
            <div className="flex justify-between">
              <span className="text-[#68716e]">• Full Body Character</span>
              <span className="font-semibold text-[#6246ea]">Tahap Coloring</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#68716e]">• Anime Headshot / Avatar</span>
              <span className="font-semibold text-[#27634f]">Siap Dicairkan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Keunggulan untuk Artist */}
      <div className="mt-16">
        <div className="max-w-[600px]">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6246ea]">
            DIRANCANG UNTUK KREATOR
          </p>
          <h2 className="mt-2 font-serif text-[32px] text-[#202829]">
            Fokus menggambar, biarkan sistem mengatur alurnya.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[12px] border border-[#e3e6df] bg-white p-7"
              >
                <span className="grid size-11 place-items-center rounded-[10px] bg-[#f4f1ff] text-[#6246ea]">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-[19px] font-semibold text-[#202829]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#68716e]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}