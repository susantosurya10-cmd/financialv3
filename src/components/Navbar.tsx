import React, { useEffect } from 'react';
import {
  Menu,
  X,
  Plus,
  Wallet,
  BarChart3,
  ReceiptText,
  Tag,
  Database,
  Smartphone,
} from 'lucide-react';

export type ActiveTab = 'dashboard' | 'transactions' | 'categories' | 'backup';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAddModal: () => void;
  onOpenSyncModal: () => void;
  currentBookId: string;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const NAV_ITEMS: Array<{
  id: ActiveTab;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dashboard',
    label: 'Rekap Keuangan',
    description: 'Ringkasan, diagram lingkaran & arus kas',
    icon: BarChart3,
  },
  {
    id: 'transactions',
    label: 'Catatan Harian',
    description: 'Daftar transaksi masuk & keluar',
    icon: ReceiptText,
  },
  {
    id: 'categories',
    label: 'Custom Kategori',
    description: 'Atur pos belanja & sumber dana',
    icon: Tag,
  },
  {
    id: 'backup',
    label: 'Cadangan Data',
    description: 'Ekspor & impor file JSON aman',
    icon: Database,
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  onOpenSyncModal,
  currentBookId,
  isDrawerOpen,
  setIsDrawerOpen,
}) => {
  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  const handleSelectNav = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16">
            {/* Left: Hamburger Button + Brand Wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={isDrawerOpen}
                className="p-2 -ml-1.5 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center gap-2.5 text-left cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                  <Wallet className="w-4 h-4" />
                </div>
                <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors whitespace-nowrap">
                  BukuKas <span className="text-emerald-600">Rupiah</span>
                </span>
              </button>
            </div>

            {/* Right: Active Tab Title (Desktop subtle indicator) & Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenSyncModal}
                title="Hubungkan ke HP atau Laptop lain"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Buka di HP</span>
              </button>

              <button
                type="button"
                onClick={onOpenAddModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 active:bg-emerald-800 transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Catat Transaksi</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Sidebar Drawer Backdrop */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200"
          onClick={() => setIsDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Sidebar Drawer Panel */}
      <aside
        aria-label="Menu utama"
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 bg-white border-r border-slate-200 shadow-2xl flex flex-col transform transition-transform duration-200 ease-out ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900">
              BukuKas <span className="text-emerald-600">Rupiah</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Tutup menu"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <p className="px-3 pb-1 text-xs font-semibold text-slate-400">
            Menu Utama
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`w-full flex items-start gap-3 px-3.5 py-3 rounded-xl text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200/70'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div
                  className={`p-2 rounded-lg shrink-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-sm font-semibold leading-tight ${
                      isActive ? 'text-emerald-900' : 'text-slate-800'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {item.description}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Drawer Footer: Active Sync Book & Multi-Device Shortcut */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 space-y-3 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Buku Kas Aktif</span>
            <span className="font-mono font-semibold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
              {currentBookId}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsDrawerOpen(false);
              onOpenSyncModal();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer shadow-2xs"
          >
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <span>Sinkronisasi Antar Perangkat</span>
          </button>
        </div>
      </aside>
    </>
  );
};
