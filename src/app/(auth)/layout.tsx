import { ReactNode } from 'react';

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-lightBg via-white to-primary-50 px-4 py-8">
      {children}
    </div>
  );
}
