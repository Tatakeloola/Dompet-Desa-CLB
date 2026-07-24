import { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - DOMPET DESA',
  description: 'Halaman login aplikasi keuangan desa',
};

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      {children}
    </div>
  );
}
