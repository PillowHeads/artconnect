'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Home,
  Clock,
  Search,
  Users,
  ShieldCheck,
  Palette,
  AlertTriangle,
  Sliders,
  Sparkles,
  X,
  HelpCircle,
  Send,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Ban,
  Eye,
} from 'lucide-react';

type AdminSection = 'home' | 'users' | 'escrow' | 'packages' | 'disputes' | 'settings';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [adminUser, setAdminUser] = useState<{ nama: string; peran: string } | null>(null);
  const [activeNav, setActiveNav] = useState<AdminSection>('home');
  const [activeSubLabel, setActiveSubLabel] = useState<string>('Ringkasan Utama');
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    recent: false,
    users: false,
    escrow: false,
    packages: false,
    disputes: false,
    settings: false,
  });
  const [recentHistory, setRecentHistory] = useState<
    { id: AdminSection; label: string }[]
  >([
    { id: 'escrow', label: 'Audit Dana Escrow' },
    { id: 'users', label: 'Verifikasi Artist' },
  ]);

  const [sidebarSearch, setSidebarSearch] = useState('');
  const [showHelpDrawer, setShowHelpDrawer] = useState(true);
  const [helpTab, setHelpTab] = useState<'assistant' | 'resources'>('assistant');
  const [assistantInput, setAssistantInput] = useState('');
  const [assistantReply, setAssistantReply] = useState<string | null>(null);
  const [actionToast, setActionToast] = useState('');

  // Platform data states
  const [orders, setOrders] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Interactive platform settings state
  const [platformFee, setPlatformFee] = useState('5');
  const [defaultMaxSlot, setDefaultMaxSlot] = useState('3');
  const [strictAntiAi, setStrictAntiAi] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (!token || !savedUser) {
      router.push('/login');
      return;
    }

    try {
      const parsed = JSON.parse(savedUser);
      if (parsed.peran !== 'Admin') {
        router.push('/');
        return;
      }
      setAdminUser(parsed);
    } catch {
      router.push('/login');
      return;
    }

    Promise.all([
      fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
      fetch('/api/catalog')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ])
      .then(([ordersData, catalogData]) => {
        setOrders(Array.isArray(ordersData) ? ordersData : []);
        setPackages(Array.isArray(catalogData) ? catalogData : []);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const triggerToast = (msg: string) => {
    setActionToast(msg);
    setTimeout(() => setActionToast(''), 3000);
  };

  const selectMenu = (id: AdminSection, label: string, toggleDropdown = false) => {
    setActiveNav(id);
    setActiveSubLabel(label);

    if (toggleDropdown) {
      setExpandedMenus((prev) => ({ ...prev, [id]: !prev[id] }));
    }

    if (id !== 'home') {
      setRecentHistory((prev) => {
        const filtered = prev.filter((item) => item.label !== label);
        return [{ id, label }, ...filtered].slice(0, 4);
      });
    }
  };

  const navItems: {
    id: AdminSection;
    label: string;
    icon: any;
    subItems: string[];
  }[] = [
    {
      id: 'users',
      label: 'Pengguna & Artist',
      icon: Users,
      subItems: ['Semua Pengguna', 'Verifikasi Artist', 'Manajemen Slot'],
    },
    {
      id: 'escrow',
      label: 'Escrow & Transaksi',
      icon: ShieldCheck,
      subItems: ['Dana Tertahan', 'Riwayat Pencairan', 'Menunggu Verifikasi'],
    },
    {
      id: 'packages',
      label: 'Katalog & Paket',
      icon: Palette,
      subItems: ['Semua Paket Komisi', 'Moderasi Karya AI'],
    },
    {
      id: 'disputes',
      label: 'Sengketa & Laporan',
      icon: AlertTriangle,
      subItems: ['Laporan Aktif (0)', 'Arsip Mediasi'],
    },
    {
      id: 'settings',
      label: 'Aturan Platform',
      icon: Sliders,
      subItems: ['Biaya & Komisi', 'Kebijakan Hak Cipta'],
    },
  ];

  const filteredNav = navItems.filter(
    (item) =>
      item.label.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      item.subItems.some((sub) => sub.toLowerCase().includes(sidebarSearch.toLowerCase()))
  );

  // Extract unique artists from packages for the Users management view
  const uniqueArtists = Array.from(
    new Map(
      packages
        .filter((p) => p.artist)
        .map((p) => [p.artist.id_pengguna, p.artist])
    ).values()
  );

  const totalEscrowHeld = orders
    .filter((o) => o.status_pesanan !== 'Selesai' && o.status_pesanan !== 'Dibatalkan')
    .reduce((sum, o) => sum + Number(o.total_harga || o.paket?.harga || 0), 0);

  const completedOrders = orders.filter((o) => o.status_pesanan === 'Selesai').length;
  const activeOrders = orders.filter((o) => o.status_pesanan !== 'Selesai').length;

  const quickPrompts = [
    'Bagaimana cara mencairkan dana escrow manual?',
    'Cara verifikasi akun Artist baru di ArtConnect?',
    'Langkah mediasi jika Client mengajukan komplain revisi?',
    'Bagaimana mengatur batas slot antrean default?',
  ];

  const handleAskAssistant = (question: string) => {
    const q = question.trim();
    if (!q) return;
    setAssistantInput('');

    if (q.toLowerCase().includes('escrow')) {
      setAssistantReply(
        'Dana escrow otomatis dilepaskan ke saldo Artist setelah Client menekan tombol "Konfirmasi Selesai" pada halaman /orders/[id]. Admin dapat memantau seluruh dana tertahan pada menu Escrow & Transaksi.'
      );
    } else if (q.toLowerCase().includes('artist') || q.toLowerCase().includes('verifikasi')) {
      setAssistantReply(
        'Buka menu "Pengguna & Artist" di sidebar kiri untuk meninjau daftar kreator terdaftar, mengecek kepatuhan anti-AI art, dan memantau batas slot aktif.'
      );
    } else if (q.toLowerCase().includes('sengketa') || q.toLowerCase().includes('revisi')) {
      setAssistantReply(
        'Periksa riwayat unggahan tahap Sketsa hingga Final serta brief awal Client di tab "Sengketa & Laporan". Admin dapat memutuskan refund atau pencairan parsial.'
      );
    } else {
      setAssistantReply(
        `Ringkasan saat ini: terdapat ${activeOrders} pesanan aktif dengan total dana ditahan Rp${totalEscrowHeld.toLocaleString('id-ID')} dan ${packages.length} paket komisi aktif.`
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-82px)] items-center justify-center text-[14px] text-[#68716e]">
        Memuat Admin Center ArtConnect...
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-82px)] w-full flex-col border-t border-[#e3e6df] bg-[#faf9f6] text-[#202829] lg:flex-row">
      {/* 1. LEFT INTERACTIVE SIDEBAR RAIL */}
      <aside className="flex w-full shrink-0 flex-col border-r border-[#e3e6df] bg-white lg:w-[250px]">
        <div className="p-3">
          {/* Home Button */}
          <button
            type="button"
            onClick={() => selectMenu('home', 'Ringkasan Utama', false)}
            className={`flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-[13px] font-semibold transition ${
              activeNav === 'home'
                ? 'bg-[#e6f4ef] text-[#27634f]'
                : 'text-[#202829] hover:bg-[#faf9f6]'
            }`}
          >
            <Home className="size-4" />
            <span>Home</span>
          </button>

          {/* Baru Dilihat (Collapsible Recent History) */}
          <div className="mt-1">
            <button
              type="button"
              onClick={() =>
                setExpandedMenus((prev) => ({ ...prev, recent: !prev.recent }))
              }
              className="flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-[13px] text-[#68716e] transition hover:bg-[#faf9f6] hover:text-[#202829]"
            >
              <span className="flex items-center gap-3">
                <Clock className="size-4" />
                <span>Baru dilihat</span>
              </span>
              <ChevronDown
                className={`size-3.5 transition-transform ${
                  expandedMenus.recent ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedMenus.recent && (
              <div className="mt-1 space-y-1 pl-9 pr-2">
                {recentHistory.map((item, idx) => (
                  <button
                    key={`${item.label}-${idx}`}
                    type="button"
                    onClick={() => selectMenu(item.id, item.label, false)}
                    className="block w-full truncate rounded px-2 py-1.5 text-left text-[12px] text-[#68716e] hover:bg-[#faf9f6] hover:text-[#6246ea]"
                  >
                    • {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Admin Center */}
          <div className="relative mt-3">
            <Search className="absolute left-3 top-2.5 size-3.5 text-[#68716e]" />
            <input
              type="text"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder="Cari menu admin..."
              className="h-[34px] w-full rounded-[6px] border border-[#e3e6df] bg-[#faf9f6] pl-8 pr-3 text-[12px] text-[#202829] outline-none placeholder:text-[#68716e] focus:border-[#6246ea] focus:bg-white"
            />
          </div>
        </div>

        {/* Accordion Menu List */}
        <nav className="flex-1 space-y-1 px-3 py-2">
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            const isExpanded = expandedMenus[item.id];

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => selectMenu(item.id, item.label, true)}
                  className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-[13px] transition ${
                    isActive
                      ? 'bg-[#f4f1ff] font-semibold text-[#6246ea]'
                      : 'text-[#202829] hover:bg-[#faf9f6]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`size-4 ${isActive ? 'text-[#6246ea]' : 'text-[#68716e]'}`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <ChevronDown
                    className={`size-3.5 transition-transform ${
                      isExpanded ? 'rotate-180 text-[#6246ea]' : 'text-[#68716e]'
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="mt-1 space-y-0.5 border-l border-[#e3e6df] ml-5 pl-3">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => selectMenu(item.id, sub, false)}
                        className={`block w-full rounded-[6px] px-2.5 py-1.5 text-left text-[12px] transition ${
                          activeSubLabel === sub && isActive
                            ? 'bg-[#faf9f6] font-semibold text-[#6246ea]'
                            : 'text-[#68716e] hover:bg-[#faf9f6] hover:text-[#202829]'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="border-t border-[#e3e6df] p-4 text-[11px] text-[#68716e]">
          Masuk sebagai{' '}
          <span className="font-semibold text-[#202829]">{adminUser?.nama || 'Admin'}</span>
        </div>
      </aside>

      {/* 2. MAIN CENTER WORKSPACE */}
      <main className="flex-1 overflow-y-auto px-4 py-5 lg:px-8 lg:py-7">
        {/* Sub-header breadcrumb bar */}
        <div className="mb-6 flex items-center justify-between border-b border-[#e3e6df] pb-3">
          <div className="flex items-center gap-2 text-[12px] text-[#68716e]">
            <button
              type="button"
              onClick={() => selectMenu('home', 'Ringkasan Utama', false)}
              className="hover:text-[#6246ea]"
            >
              artconnect.id
            </button>
            <ChevronRight className="size-3.5" />
            <span className="font-medium text-[#202829]">{activeSubLabel}</span>
          </div>

          {!showHelpDrawer && (
            <button
              type="button"
              onClick={() => setShowHelpDrawer(true)}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#e3e6df] bg-white px-3 py-1.5 text-[12px] font-medium text-[#202829] hover:bg-[#faf9f6]"
            >
              <HelpCircle className="size-3.5 text-[#6246ea]" /> Buka Asisten Admin
            </button>
          )}
        </div>

        {actionToast && (
          <div className="mb-5 flex items-center justify-between rounded-[8px] border border-[#bfe3d6] bg-[#e6f4ef] px-4 py-3 text-[13px] font-medium text-[#27634f]">
            <span>✓ {actionToast}</span>
            <button type="button" onClick={() => setActionToast('')}>
              <X className="size-4" />
            </button>
          </div>
        )}

        {/* VIEW 1: HOME OVERVIEW */}
        {activeNav === 'home' && (
          <>
            <div>
              <h1 className="text-[28px] font-semibold text-[#202829]">Admin Center</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Pusat kendali untuk mengelola pengguna, moderasi karya, dana escrow, dan aturan platform ArtConnect.
              </p>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[10px] border border-[#e3e6df] bg-white p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center rounded-[8px] bg-[#f4f1ff] text-[#6246ea]">
                  <ShieldCheck className="size-7" />
                </div>
                <div>
                  <h2 className="text-[14px] font-semibold text-[#202829]">
                    Panduan Moderasi &amp; Keamanan Escrow
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[#68716e]">
                    Tinjau transaksi tertahan, pantau kepatuhan portofolio seniman, dan kelola penyelesaian komisi.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => selectMenu('escrow', 'Dana Tertahan', true)}
                className="shrink-0 rounded-[6px] bg-[#6246ea] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#5238d4]"
              >
                Lihat Audit Escrow
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-[10px] border border-[#e3e6df] bg-white p-5">
                <p className="text-[13px] font-semibold text-[#6246ea]">Ringkasan Dana Escrow</p>
                <div className="mt-4">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#68716e]">Dana escrow aktif ditahan</span>
                    <span className="font-semibold text-[#202829]">
                      Rp{totalEscrowHeld.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e3e6df]">
                    <div
                      className="h-full rounded-full bg-[#6246ea]"
                      style={{ width: orders.length > 0 ? '65%' : '15%' }}
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#68716e]">Pesanan selesai &amp; dicairkan</span>
                    <span className="font-semibold text-[#27634f]">
                      {completedOrders} dari {orders.length} pesanan
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#e3e6df]">
                    <div
                      className="h-full rounded-full bg-[#27634f]"
                      style={{
                        width:
                          orders.length > 0
                            ? `${Math.round((completedOrders / orders.length) * 100)}%`
                            : '10%',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-[10px] border border-[#e3e6df] bg-white p-5">
                <p className="text-[13px] font-semibold text-[#6246ea]">
                  Aktivitas Platform (7 hari terakhir)
                </p>
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-[11px] text-[#68716e]">Total pesanan komisi tercatat</p>
                    <p className="text-[15px] font-bold text-[#202829]">{orders.length} transaksi</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#68716e]">Paket komisi aktif di katalog</p>
                    <p className="text-[15px] font-bold text-[#202829]">{packages.length} paket</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#68716e]">Laporan sengketa terbuka</p>
                    <p className="text-[15px] font-bold text-[#27634f]">0 kasus</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {navItems.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="flex flex-col justify-between rounded-[10px] border border-[#e3e6df] bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#202829]">
                        <Icon className="size-4 text-[#202829]" />
                        <span>{card.label}</span>
                      </div>
                      <p className="mt-2 text-[12px] leading-[1.6] text-[#68716e]">
                        Kelola {card.subItems.join(', ').toLowerCase()} pada ekosistem ArtConnect.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectMenu(card.id, card.label, true)}
                      className="mt-4 w-fit text-[12px] font-semibold text-[#6246ea] hover:underline"
                    >
                      Buka {card.label} →
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* VIEW 2: PENGGUNA & ARTIST */}
        {activeNav === 'users' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-[26px] font-semibold text-[#202829]">{activeSubLabel}</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Kelola akun kreator terdaftar, status verifikasi portofolio, dan kapasitas slot komisi.
              </p>
            </div>

            <div className="rounded-[10px] border border-[#e3e6df] bg-white p-6">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-[#e3e6df] text-[11px] uppercase text-[#68716e]">
                  <tr>
                    <th className="py-3">Nama Artist</th>
                    <th className="py-3">Spesialisasi</th>
                    <th className="py-3">Kapasitas Slot</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3e6df]">
                  {uniqueArtists.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-[#68716e]">
                        Belum ada data artist terdaftar.
                      </td>
                    </tr>
                  ) : (
                    uniqueArtists.map((artist: any) => (
                      <tr key={artist.id_pengguna}>
                        <td className="py-3.5 font-semibold text-[#202829]">{artist.nama}</td>
                        <td className="py-3.5 text-[#68716e]">
                          {artist.gaya_visual || 'Ilustrasi Karakter'}
                        </td>
                        <td className="py-3.5 text-[#202829]">
                          Maksimal {artist.max_slot || 3} slot
                        </td>
                        <td className="py-3.5">
                          <span className="rounded-full bg-[#e6f4ef] px-2.5 py-1 text-[11px] font-semibold text-[#27634f]">
                            Terverifikasi
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => router.push(`/artist/${artist.id_pengguna}`)}
                            className="inline-flex items-center gap-1 rounded-[6px] border border-[#e3e6df] px-3 py-1.5 text-[12px] font-medium text-[#202829] hover:bg-[#faf9f6]"
                          >
                            <Eye className="size-3.5" /> Lihat Profil
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 3: ESCROW & TRANSAKSI */}
        {activeNav === 'escrow' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-[26px] font-semibold text-[#202829]">{activeSubLabel}</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Pantau seluruh dana pembayaran komisi yang ditahan sistem Escrow hingga karya selesai.
              </p>
            </div>

            <div className="rounded-[10px] border border-[#e3e6df] bg-white p-6">
              {orders.length === 0 ? (
                <p className="text-[13px] text-[#68716e]">
                  Belum ada transaksi pesanan komisi tercatat di database.
                </p>
              ) : (
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-[#e3e6df] text-[11px] uppercase text-[#68716e]">
                    <tr>
                      <th className="py-3">ID Pesanan</th>
                      <th className="py-3">Paket Komisi</th>
                      <th className="py-3">Nominal Escrow</th>
                      <th className="py-3">Status Pesanan</th>
                      <th className="py-3 text-right">Kontrol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3e6df]">
                    {orders.map((ord) => (
                      <tr key={ord.id_pesanan}>
                        <td className="py-3.5 font-mono text-[12px] text-[#68716e]">
                          #{String(ord.id_pesanan).slice(0, 8)}
                        </td>
                        <td className="py-3.5 font-medium text-[#202829]">
                          {ord.paket?.nama_paket || 'Paket Komisi'}
                        </td>
                        <td className="py-3.5 font-semibold text-[#202829]">
                          Rp{Number(ord.total_harga || ord.paket?.harga || 0).toLocaleString('id-ID')}
                        </td>
                        <td className="py-3.5">
                          <span className="rounded-full bg-[#f4f1ff] px-2.5 py-1 text-[11px] font-semibold text-[#6246ea]">
                            {ord.status_pesanan?.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              triggerToast(
                                `Status escrow pesanan #${String(ord.id_pesanan).slice(0, 8)} terverifikasi aman.`
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-[6px] bg-[#e6f4ef] px-3 py-1.5 text-[12px] font-semibold text-[#27634f] hover:bg-[#d5ece3]"
                          >
                            <CheckCircle2 className="size-3.5" /> Audit Valid
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* VIEW 4: KATALOG & PAKET */}
        {activeNav === 'packages' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-[26px] font-semibold text-[#202829]">{activeSubLabel}</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Moderasi daftar paket komisi yang tayang di halaman Jelajahi ArtConnect.
              </p>
            </div>

            <div className="rounded-[10px] border border-[#e3e6df] bg-white p-6">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-[#e3e6df] text-[11px] uppercase text-[#68716e]">
                  <tr>
                    <th className="py-3">Nama Paket</th>
                    <th className="py-3">Seniman</th>
                    <th className="py-3">Harga</th>
                    <th className="py-3">Estimasi</th>
                    <th className="py-3 text-right">Moderasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3e6df]">
                  {packages.map((pkg) => (
                    <tr key={pkg.id_paket}>
                      <td className="py-3.5 font-semibold text-[#202829]">{pkg.nama_paket}</td>
                      <td className="py-3.5 text-[#68716e]">{pkg.artist?.nama || '-'}</td>
                      <td className="py-3.5 font-semibold text-[#202829]">
                        Rp{Number(pkg.harga).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 text-[#68716e]">{pkg.estimasi_hari} hari</td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            triggerToast(`Paket "${pkg.nama_paket}" lolos pemeriksaan anti-AI.`)
                          }
                          className="inline-flex items-center gap-1 rounded-[6px] border border-[#e3e6df] px-3 py-1.5 text-[12px] font-medium text-[#202829] hover:bg-[#faf9f6]"
                        >
                          <CheckCircle2 className="size-3.5 text-[#27634f]" /> Setujui Tayang
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 5: SENGKETA & LAPORAN */}
        {activeNav === 'disputes' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-[26px] font-semibold text-[#202829]">{activeSubLabel}</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Pusat resolusi jika terjadi perselisihan revisi atau keterlambatan pengerjaan komisi.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#e3e6df] bg-white p-12 text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-[#e6f4ef] text-[#27634f]">
                <CheckCircle2 className="size-6" />
              </div>
              <h2 className="mt-4 text-[18px] font-semibold text-[#202829]">
                Tidak ada sengketa aktif
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-[13px] text-[#68716e]">
                Seluruh pesanan komisi berjalan sesuai tahapan brief dan jadwal yang disepakati antara Client dan Artist.
              </p>
            </div>
          </div>
        )}

        {/* VIEW 6: ATURAN PLATFORM */}
        {activeNav === 'settings' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-[26px] font-semibold text-[#202829]">{activeSubLabel}</h1>
              <p className="mt-1 text-[13px] text-[#68716e]">
                Atur kebijakan biaya layanan escrow, batas antrean default, dan standar orisinalitas karya.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerToast('Pengaturan kebijakan platform ArtConnect berhasil disimpan.');
              }}
              className="max-w-[640px] space-y-5 rounded-[12px] border border-[#e3e6df] bg-white p-6"
            >
              <div>
                <label className="block text-[13px] font-semibold text-[#202829]">
                  Biaya Layanan Escrow Platform (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={platformFee}
                  onChange={(e) => setPlatformFee(e.target.value)}
                  className="mt-2 h-[42px] w-full rounded-[8px] border border-[#e3e6df] px-3.5 text-[14px] outline-none focus:border-[#6246ea]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#202829]">
                  Batas Maksimal Slot Antrean Default per Artist
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={defaultMaxSlot}
                  onChange={(e) => setDefaultMaxSlot(e.target.value)}
                  className="mt-2 h-[42px] w-full rounded-[8px] border border-[#e3e6df] px-3.5 text-[14px] outline-none focus:border-[#6246ea]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-[8px] border border-[#e3e6df] bg-[#faf9f6] p-4">
                <input
                  type="checkbox"
                  checked={strictAntiAi}
                  onChange={(e) => setStrictAntiAi(e.target.checked)}
                  className="size-4 accent-[#6246ea]"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[#202829]">
                    Wajibkan Kebijakan Anti-AI Art
                  </p>
                  <p className="text-[12px] text-[#68716e]">
                    Melarang penggunaan gambar hasil generasi AI sebagai portofolio maupun hasil akhir komisi.
                  </p>
                </div>
              </label>

              <button
                type="submit"
                className="h-[44px] rounded-[8px] bg-[#6246ea] px-6 text-[13px] font-semibold text-white hover:bg-[#5238d4]"
              >
                Simpan Aturan Platform
              </button>
            </form>
          </div>
        )}
      </main>

      {/* 3. RIGHT COLLAPSIBLE HELP / ADMIN ASSISTANT DRAWER */}
      {showHelpDrawer && (
        <aside className="hidden w-[320px] shrink-0 flex-col border-l border-[#e3e6df] bg-white xl:flex">
          <div className="flex items-center justify-between px-5 pt-5">
            <h2 className="text-[16px] font-semibold text-[#202829]">Help &amp; Assistant</h2>
            <button
              type="button"
              onClick={() => setShowHelpDrawer(false)}
              className="rounded p-1 text-[#68716e] hover:bg-[#faf9f6] hover:text-[#202829]"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-4 flex border-b border-[#e3e6df] px-5 text-[13px]">
            <button
              type="button"
              onClick={() => setHelpTab('assistant')}
              className={`flex items-center gap-1.5 pb-2.5 pr-4 font-semibold ${
                helpTab === 'assistant'
                  ? 'border-b-2 border-[#6246ea] text-[#202829]'
                  : 'text-[#68716e]'
              }`}
            >
              <span>Admin assistant</span>
              <span className="rounded bg-[#6246ea] px-1.5 py-0.5 text-[10px] text-white">
                Beta
              </span>
            </button>
            <button
              type="button"
              onClick={() => setHelpTab('resources')}
              className={`pb-2.5 pl-4 font-semibold ${
                helpTab === 'resources'
                  ? 'border-b-2 border-[#6246ea] text-[#202829]'
                  : 'text-[#68716e]'
              }`}
            >
              Panduan SOP
            </button>
          </div>

          {helpTab === 'assistant' ? (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="rounded-[8px] border border-[#e3e6df] bg-[#faf9f6] p-3 text-[11px] leading-[1.5] text-[#68716e]">
                  Asisten Admin membantu memeriksa status escrow, aturan moderasi karya, dan alur penyelesaian sengketa.
                </div>

                <div className="my-7 flex flex-col items-center text-center">
                  <div className="grid size-12 place-items-center rounded-full bg-[#f4f1ff] text-[#6246ea]">
                    <Sparkles className="size-6" />
                  </div>
                  <p className="mt-3 text-[15px] font-semibold text-[#202829]">
                    Apa yang ingin kamu kelola hari ini?
                  </p>
                </div>

                {assistantReply && (
                  <div className="mb-4 rounded-[8px] border border-[#d9d0ff] bg-[#f4f1ff] p-3.5 text-[12px] leading-[1.6] text-[#202829]">
                    {assistantReply}
                  </div>
                )}

                <div className="space-y-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleAskAssistant(prompt)}
                      className="flex w-full items-start gap-2 rounded-[8px] border border-[#e3e6df] bg-white px-3 py-2 text-left text-[12px] text-[#202829] transition hover:border-[#6246ea] hover:bg-[#faf9f6]"
                    >
                      <Sparkles className="mt-0.5 size-3.5 shrink-0 text-[#6246ea]" />
                      <span>{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAssistant(assistantInput);
                }}
                className="mt-4 flex items-center gap-2 rounded-[8px] border border-[#e3e6df] bg-white px-3 py-2 focus-within:border-[#6246ea]"
              >
                <input
                  type="text"
                  value={assistantInput}
                  onChange={(e) => setAssistantInput(e.target.value)}
                  placeholder="Tanyakan panduan admin..."
                  className="w-full text-[12px] text-[#202829] outline-none placeholder:text-[#68716e]"
                />
                <button
                  type="submit"
                  className="rounded p-1 text-[#6246ea] hover:bg-[#f4f1ff]"
                >
                  <Send className="size-3.5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-3 p-5 text-[12px]">
              <div className="rounded-[8px] border border-[#e3e6df] p-3.5">
                <p className="font-semibold text-[#202829]">1. Verifikasi Portofolio</p>
                <p className="mt-1 text-[#68716e]">
                  Pastikan karya yang diunggah Artist merupakan ilustrasi orisinal dan bukan hasil generasi AI.
                </p>
              </div>
              <div className="rounded-[8px] border border-[#e3e6df] p-3.5">
                <p className="font-semibold text-[#202829]">2. Pelepasan Dana Escrow</p>
                <p className="mt-1 text-[#68716e]">
                  Dana hanya dilepaskan setelah status pesanan berubah menjadi Selesai oleh Client.
                </p>
              </div>
              <div className="rounded-[8px] border border-[#e3e6df] p-3.5">
                <p className="font-semibold text-[#202829]">3. Batas Slot Antrean</p>
                <p className="mt-1 text-[#68716e]">
                  Setiap Artist memiliki batas maksimal slot aktif untuk mencegah keterlambatan pengiriman.
                </p>
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}