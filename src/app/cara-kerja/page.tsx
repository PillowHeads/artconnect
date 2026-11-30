import Link from 'next/link';
import { Search, ShieldCheck, Palette, CheckCircle2, Sparkles, Clock } from 'lucide-react';

export default function CaraKerjaPage() {
  const steps = [
    {
      step: '01',
      title: 'Temukan Seniman & Pilih Paket',
      desc: 'Jelajahi ratusan portofolio ilustrator berdasarkan gaya visual (Anime, Semi-Realis, Pixel Art, 3D, Editorial) dan sesuaikan dengan anggaranmu.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Kirim Brief & Referensi Visual',
      desc: 'Isi detail konsep karakter, pose, kebutuhan khusus, serta tautan referensi visual secara terstruktur agar tidak ada miskomunikasi.',
      icon: Sparkles,
    },
    {
      step: '03',
      title: 'Pembayaran Aman via Escrow',
      desc: 'Dana pembayaran ditahan sementara oleh sistem Escrow ArtConnect—tidak langsung diteruskan ke seniman sebelum karya selesai.',
      icon: ShieldCheck,
    },
    {
      step: '04',
      title: 'Pantau Progres & Revisi Bertahap',
      desc: 'Seniman mengunggah pembaruan dari tahap Sketsa, Lineart, hingga Coloring. Kamu bisa meminta revisi sesuai kuota paket.',
      icon: Palette,
    },
    {
      step: '05',
      title: 'Konfirmasi Hasil & Pencairan Dana',
      desc: 'Setelah ilustrasi akhir sesuai harapan, klik konfirmasi selesai untuk mengunduh file resolusi penuh dan mencairkan dana ke seniman.',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 pt-12">
      {/* Hero Section */}
      <div className="mx-auto max-w-[760px] text-center">
        <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6246ea]">
          TRANSPARAN &amp; TERLINDUNGI ESCROW
        </p>
        <h1 className="mt-3 font-serif text-[42px] leading-[1.3] text-[#202829]">
          Dari ide menjadi karya, tanpa khawatir.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.6] text-[#68716e]">
          ArtConnect merancang alur pemesanan komisi ilustrasi yang terstruktur untuk melindungi
          waktu kreator maupun dana pemesan di setiap tahapan pengerjaan.
        </p>
      </div>

      {/* 5 Langkah Alur Kerja */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-[12px] border border-[#e3e6df] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-[8px] bg-[#f4f1ff] text-[#6246ea]">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-serif text-[22px] font-bold text-[#e3e6df]">
                    {item.step}
                  </span>
                </div>
                <h2 className="mt-5 text-[17px] font-semibold leading-[1.4] text-[#202829]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#68716e]">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Banner Perlindungan Escrow */}
      <div className="mt-16 grid grid-cols-1 items-center gap-8 rounded-[16px] border border-[#e3e6df] bg-white p-8 md:grid-cols-2 md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f4ef] px-3.5 py-1.5 text-[12px] font-semibold text-[#27634f]">
            <ShieldCheck className="size-4" /> Jaminan Sistem Escrow
          </span>
          <h2 className="mt-4 font-serif text-[30px] leading-tight text-[#202829]">
            Kenapa transaksi di ArtConnect jauh lebih aman?
          </h2>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#68716e]">
            Berbeda dari transfer langsung lewat media sosial yang rawan penipuan atau pembatalan
            sepihak, sistem Escrow ArtConnect memastikan kedua belah pihak memiliki kepastian.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-[10px] border border-[#e3e6df] bg-[#faf9f6] p-5">
            <h3 className="text-[15px] font-semibold text-[#202829]">Perlindungan untuk Client</h3>
            <p className="mt-1 text-[13px] text-[#68716e]">
              Dana tidak akan cair sebelum seniman mengirimkan hasil akhir sesuai brief dan kuota
              revisi yang disepakati.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#e3e6df] bg-[#faf9f6] p-5">
            <h3 className="text-[15px] font-semibold text-[#202829]">Kepastian untuk Artist</h3>
            <p className="mt-1 text-[13px] text-[#68716e]">
              Seniman mulai menggambar setelah dana Client terverifikasi masuk ke Escrow, sehingga
              bebas dari risiko klien menghilang saat karya sudah jadi.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Bawah */}
      <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
        <Link
          href="/explore"
          className="inline-flex h-[48px] items-center rounded-[8px] bg-[#6246ea] px-7 text-[14px] font-semibold text-white hover:bg-[#5238d4]"
        >
          Mulai Jelajahi Karya →
        </Link>
        <Link
          href="/untuk-artist"
          className="inline-flex h-[48px] items-center rounded-[8px] border border-[#e3e6df] bg-white px-7 text-[14px] font-semibold text-[#202829] hover:bg-[#faf9f6]"
        >
          Pelajari Fitur Untuk Artist
        </Link>
      </div>
    </div>
  );
}