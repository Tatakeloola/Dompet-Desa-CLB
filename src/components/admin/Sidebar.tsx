'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  CreditCard, 
  PiggyBank, 
  AlertTriangle, 
  FileBarChart, 
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard', section: 'main' },
  { name: 'Anggota', icon: Users, href: '/admin/anggota', section: 'main' },
  { name: 'Pengajuan Pinjaman', icon: FileText, href: '/admin/pengajuan', section: 'pinjaman' },
  { name: 'Pinjaman Aktif', icon: CreditCard, href: '/admin/pinjaman', section: 'pinjaman' },
  { name: 'Simpanan', icon: PiggyBank, href: '/admin/simpanan', section: 'simpanan' },
  { name: 'Monitoring Tunggakan', icon: AlertTriangle, href: '/admin/tunggakan', section: 'simpanan' },
  { name: 'Laporan', icon: FileBarChart, href: '/admin/laporan', section: 'reports' },
  { name: 'Notifikasi', icon: Bell, href: '/admin/notifikasi', section: 'reports' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  const renderMenuItems = (section: string) => {
    return menuItems
      .filter((item) => item.section === section)
      .map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        
        return (
          <a
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
              isActive
                ? 'bg-white/20 text-white font-semibold'
                : 'text-red-100 hover:bg-white/10 hover:text-white'
            }`}
            title={!isOpen ? item.name : ''}
          >
            <item.icon size={20} />
            {isOpen && <span className="text-sm">{item.name}</span>}
            {isActive && isOpen && (
              <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
            )}
          </a>
        );
      });
  };

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gradient-to-b from-primary-700 to-primary-900 text-white transition-all duration-300 flex flex-col shadow-xl`}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        {isOpen && (
          <div>
            <h2 className="text-lg font-bold">DOMPET DESA</h2>
            <p className="text-xs text-red-200">Panel Admin</p>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hover:bg-white/10 p-2 rounded-lg transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-4 overflow-y-auto">
        {/* Main Section */}
        <div>
          {isOpen && <p className="text-xs text-red-200 px-3 mb-2 font-semibold uppercase tracking-wider">Main</p>}
          {renderMenuItems('main')}
        </div>

        {/* Pinjaman Section */}
        <div>
          {isOpen && <p className="text-xs text-red-200 px-3 mb-2 font-semibold uppercase tracking-wider">Pinjaman</p>}
          {renderMenuItems('pinjaman')}
        </div>

        {/* Simpanan Section */}
        <div>
          {isOpen && <p className="text-xs text-red-200 px-3 mb-2 font-semibold uppercase tracking-wider">Simpanan</p>}
          {renderMenuItems('simpanan')}
        </div>

        {/* Reports Section */}
        <div>
          {isOpen && <p className="text-xs text-red-200 px-3 mb-2 font-semibold uppercase tracking-wider">Lainnya</p>}
          {renderMenuItems('reports')}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          disabled={loading}
          className="w-full flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50 text-red-100 hover:text-white"
          title={!isOpen ? 'Logout' : ''}
        >
          <LogOut size={20} />
          {isOpen && <span className="text-sm">{loading ? 'Keluar...' : 'Keluar'}</span>}
        </button>
      </div>
    </aside>
  );
}
