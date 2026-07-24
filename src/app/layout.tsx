import type { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'DOMPET DESA - Koperasi Merah Putih',
  description: 'Aplikasi simpan pinjam koperasi desa',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#C0392B',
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
