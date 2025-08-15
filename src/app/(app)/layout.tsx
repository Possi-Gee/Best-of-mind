"use client"

import type { ReactNode } from 'react';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/hooks/use-auth';
import RoleSelection from './role-selection/page';

export default function AppLayout({ children }: { children: ReactNode }) {
  const { userProfile } = useAuth();
  
  // If user is logged in but has no role, show role selection page.
  // The role is determined by checking the display name for (student) or (tutor)
  if (userProfile && !userProfile.role) {
    return <RoleSelection />
  }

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
