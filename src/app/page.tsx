import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#fffffe]">
      <section className="relative h-[599px] overflow-hidden">
        <img
          src="/images/01 · Beranda.png"
          alt=""
          className="absolute inset-0 h-[581px] w-full object-cover blur-[3.5px]"
        />
        <div className="absolute inset-0 h-[599px] bg-gradient-to-t from-[#fff8effa] via-[#fff8ef80] to-[#fff8ef4d]" />
        <div className="relative mx-auto h-full w-full max-w-[1280px]">
          <div className="absolute left-0 top-[54px] w-[660px]">
            <p className="text-[12px] font-semibold tracking-[0.02em] text-[#e45858]">
              RUANG BERTEMU IDE &amp; SENIMAN
            </p>
            <h1 className="mt-3 font-serif text-[66px] leading-[1.45] tracking-[-0.02em] text-[#202829]">
              Idemu,
              <br />
              karya berikutnya.
            </h1>
            <p className="mt-4 max-w-[600px] text-[18px] font-semibold leading-[1.45] text-white drop-shadow-[0_1px_2px_rgba(32,40,41,0.45)]">
              Temukan seniman yang memahami imajinasimu.
              <br />
              Pesan karya kustom dengan brief yang jelas, progres
              <br />
              transparan, dan pembayaran yang terlindungi.
            </p>
            <div className="mt-6 flex gap-4">
              <Link
                href="/explore"
                className="grid h-[46px] w-[228px] place-items-center rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
              >
                Temukan seniman&nbsp;&nbsp; →
              </Link>
              <Link
                href="/register"
                className="grid h-[46px] w-[190px] place-items-center rounded-[8px] border border-[#e3e6df] bg-white text-[14px] font-semibold text-[#202829]"
              >
                Buka komisi saya
              </Link>
            </div>
            <p className="mt-5 text-[10px] font-semibold tracking-[0.08em] text-[#68716e]">
              BRIEF TERARAH&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;PROGRES TERLIHAT&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;DANA AMAN
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] pb-[84px]">
        <p className="pt-[46px] font-serif text-[30px] leading-[1.45] text-[#202829]">
          Dibuat dengan hati. Dipesan dengan tenang.
        </p>

        <div className="mt-[70px] flex items-end justify-between">
          <div>
            <h2 className="text-[34px] font-semibold leading-[1.45] text-[#202829]">
              Jelajahi karya pilihan
            </h2>
            <p className="mt-1 text-[15px] text-[#68716e]">
              Temukan gaya yang terasa seperti kamu.
            </p>
          </div>
          <Link href="/explore" className="mb-2 text-[14px] font-semibold text-[#c94b2d]">
            Lihat semua karya&nbsp;&nbsp; ↗
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-[25px]">
          {[
            {
              image: '/images/Art • Quiet valley.png',
              title: 'Quiet valley',
              artist: 'Minee • Concept art',
            },
            {
              image: '/images/Art • Sunroom.png',
              title: 'Sunroom',
              artist: 'H Studios • Editorial',
            },
            {
              image: '/images/Art • Stardust.png',
              title: 'TownVille',
              artist: 'HepticTown • Ilustrasi kota',
            },
          ].map((work) => (
            <article key={work.title}>
              <img
                src={work.image}
                alt={work.title}
                className="h-[260px] w-full rounded-[16px] object-cover"
              />
              <h3 className="mt-4 text-[19px] font-semibold leading-[1.45] text-[#202829]">
                {work.title}
              </h3>
              <p className="text-[13px] leading-[1.45] text-[#68716e]">{work.artist}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-[74px] font-serif text-[38px] leading-[1.45] text-[#202829]">
          Dari ide menjadi karya, tanpa khawatir.
        </h2>

        <section className="relative mt-8 min-h-[220px] overflow-hidden rounded-[16px] bg-[#e45858]">
          <div className="relative z-10 grid min-h-[220px] grid-cols-1 items-center gap-6 px-6 py-8 lg:grid-cols-[minmax(330px,1fr)_390px_280px] lg:px-10">
            <div className="flex-1 z-10">
              <h3 className="max-w-md font-serif text-[38px] leading-[1.45] text-white">
                Bakatmu layak menemukan
                <br />
                lebih banyak cerita.
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.45] text-[#d9e7dc]">
                Atur komisi, jaga ritme berkarya, dan terima pembayaran dengan aman.
              </p>
            </div>

            <div className="flex items-center justify-center gap-4">
              {[
                ['/images/sample1.png', '-rotate-6'],
                ['/images/sample2.png', 'rotate-3'],
                ['/images/sample3.png', '-rotate-3'],
              ].map(([image, rotation]) => (
                <img
                  key={image}
                  src={image}
                  alt=""
                  className={`w-28 h-40 rounded-xl overflow-hidden shadow-md object-cover ${rotation}`}
                />
              ))}
            </div>

            <div className="z-10 shrink-0 lg:justify-self-end">
              <Link
                href="/register"
                className="grid h-[46px] w-[280px] place-items-center rounded-[8px] bg-[#6246ea] text-[14px] font-semibold text-white"
              >
                Mulai sebagai artist&nbsp;&nbsp; →
              </Link>
            </div>
          </div>
        </section>
      </section>

      <footer className="mx-auto h-[180px] w-full max-w-[1280px] border-t border-transparent pt-[30px]">
        <div className="flex justify-between">
          <div>
            <p className="text-[28px] font-bold leading-[1.45] text-[#202829]">artconnect</p>
            <p className="mt-1 text-[14px] text-[#68716e]">Ruang aman untuk kolaborasi kreatif.</p>
          </div>
          <div className="flex gap-8 pt-2 text-[14px] text-[#68716e]">
            <Link href="/explore">Jelajahi</Link>
            <span>Cara kerja</span>
            <span>Bantuan</span>
            <span>Ketentuan</span>
            <span>Privasi</span>
          </div>
        </div>
        <div className="mt-10 border-t border-[#e3e6df] pt-5 text-[12px] text-[#68716e]">
          © 2026 ArtConnect. Semua hak dilindungi.
        </div>
      </footer>
    </div>
  );
}