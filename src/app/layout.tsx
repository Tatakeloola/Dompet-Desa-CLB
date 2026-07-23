import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'DOMPET DESA - Koperasi Merah Putih',
  description: 'Aplikasi simpan pinjam koperasi desa',
  manifest: '/manifest.json',
  themeColor: '#C0392B',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <meta name="theme-color" content="#C0392B" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body className="h-screen w-full bg-white">
        {children}
      </body>
    </html>
  );
}
