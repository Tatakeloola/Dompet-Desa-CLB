'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect ke login setelah splash screen
    const timer = setTimeout(() => {
      router.push('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-primary-700 to-primary-900 flex flex-col items-center justify-center p-6">
      {/* Logo Container */}
      <div className="flex flex-col items-center animate-fade-in">
        {/* Logo Icon */}
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl border-4 border-white/30">
          <div className="text-6xl">🏠</div>
        </div>

        {/* App Name */}
        <h1 className="text-4xl font-bold text-white mb-2 tracking-wide">
          DOMPET DESA
        </h1>
        
        {/* Subtitle */}
        <p className="text-red-100 text-lg mb-4 text-center font-medium">
          Koperasi Simpan Pinjam Digital
        </p>

        {/* Tagline */}
        <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mt-4">
          <p className="text-white text-sm italic font-light">
            "Bersama Tumbuh, Bersama Sejahtera"
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="mt-12 flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 text-white/60 text-xs text-center">
        <p>Koperasi Desa Merah Putih</p>
        <p className="mt-1">Versi 2.1</p>
      </div>
    </div>
  );
}
