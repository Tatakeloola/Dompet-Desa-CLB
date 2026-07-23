'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LogOut, Home, Wallet, Users, Settings } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const navItems = [
  { name: 'Home', icon: Home, href: '/member/dashboard' },
  { name: 'Transaksi', icon: Wallet, href: '/member/transactions' },
  { name: 'Anggota', icon: Users, href: '/member/members' },
  { name: 'Profil', icon: Settings, href: '/member/profile' },
];

export default function BottomNav() {
  const router = useRouter();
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
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 md:hidden">
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-red-700 transition-colors"
          title={item.name}
        >
          <item.icon size={24} />
          <span className="text-xs mt-1">{item.name}</span>
        </a>
      ))}
      <button
        onClick={handleLogout}
        disabled={loading}
        className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-red-700 transition-colors disabled:opacity-50"
        title="Logout"
      >
        <LogOut size={24} />
        <span className="text-xs mt-1">Keluar</span>
      </button>
    </nav>
  );
}
