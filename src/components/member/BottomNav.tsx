'use client';

import { usePathname } from 'next/navigation';
import { Home, Wallet, CreditCard, Bell, User } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Home, href: '/member/dashboard' },
  { name: 'Pinjaman', icon: CreditCard, href: '/member/pinjaman' },
  { name: 'Bayar', icon: Wallet, href: '/member/cicilan/bayar', isPrimary: true },
  { name: 'Simpanan', icon: Wallet, href: '/member/simpanan' },
  { name: 'Profil', icon: User, href: '/member/profil' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/member/dashboard' && pathname.startsWith(item.href.split('/')[0]));
          
          if (item.isPrimary) {
            return (
              <a
                key={item.name}
                href={item.href}
                className="flex flex-col items-center justify-center -mt-6"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-700 to-primary-900 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                  <item.icon size={24} className="text-white" />
                </div>
                <span className="text-xs font-medium text-primary-700 mt-1">{item.name}</span>
              </a>
            );
          }

          return (
            <a
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive ? 'text-primary-700' : 'text-gray-500 hover:text-primary-600'
              }`}
            >
              <item.icon size={22} className={isActive ? 'fill-primary-100' : ''} />
              <span className="text-xs mt-1 font-medium">{item.name}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
