import type { ReactNode } from 'react';
import BottomNav from '@/components/BottomNav';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-4xl pb-24">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
