'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LogOut, Settings, Home, Wallet, Users } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const menuItems = [
  { name: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { name: 'Anggota', icon: Users, href: '/admin/members' },
  { name: 'Transaksi', icon: Wallet, href: '/admin/transactions' },
  { name: 'Pengaturan', icon: Settings, href: '/admin/settings' },
];

export default function Sidebar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const handleLogout = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-red-700 text-white transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-red-600 flex items-center justify-between">
        {isOpen && (
          <div>
            <h2 className="text-xl font-bold">DOMPET DESA</h2>
            <p className="text-xs text-red-100">Admin</p>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hover:bg-red-600 p-2 rounded"
        >
          {isOpen ? '←' : '→'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 p-3 hover:bg-red-600 rounded-lg transition-colors"
            title={!isOpen ? item.name : ''}
          >
            <item.icon size={20} />
            {isOpen && <span>{item.name}</span>}
          </a>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-red-600">
        <button
          onClick={handleLogout}
          disabled={loading}
          className="w-full flex items-center gap-3 p-3 hover:bg-red-600 rounded-lg transition-colors disabled:opacity-50"
          title={!isOpen ? 'Logout' : ''}
        >
          <LogOut size={20} />
          {isOpen && <span>{loading ? 'Logout...' : 'Logout'}</span>}
        </button>
      </div>
    </aside>
  );
}
