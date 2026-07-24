import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'DOMPET DESA - Koperasi Merah Putih',
  description: 'Aplikasi simpan pinjam koperasi desa',
  manifest: '/manifest.json',
  themeColor: '#C0392B',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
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
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="h-screen w-full bg-white">
        {children}
      </body>
    </html>
  );
}
