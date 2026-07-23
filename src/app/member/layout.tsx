import { ReactNode } from 'react';
import BottomNav from '@/components/member/BottomNav';

export default function MemberLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col h-screen bg-white">
      <main className="flex-1 overflow-y-auto pb-20 member-scroll">
        <div className="p-4">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
