"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LibraryBig, NotebookText, CircleUserRound, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/home', icon: Home, label: 'Home' },
  { href: '/subjects', icon: LibraryBig, label: 'Subjects' },
  { href: '/notes', icon: NotebookText, label: 'Notes' },
  { href: '/account', icon: CircleUserRound, label: 'Account' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 h-16 bg-card/80 backdrop-blur-sm">
        <nav className="mx-auto grid h-full max-w-md grid-cols-4 items-center border-t">
            {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/');
            return (
                <Link 
                    key={item.href} 
                    href={item.href} 
                    className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-primary"
                    aria-current={isActive ? 'page' : undefined}
                >
                <item.icon className={cn('h-6 w-6', isActive && 'text-primary')} />
                <span className={cn('text-xs font-medium', isActive && 'text-primary font-bold')}>
                    {item.label}
                </span>
                </Link>
            );
            })}
        </nav>
    </div>
  );
}
