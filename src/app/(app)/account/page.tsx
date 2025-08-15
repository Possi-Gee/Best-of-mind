
"use client"

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, Download, Bell, ShieldCheck, HelpCircle, Info, Trash2, LogOut, User, Pencil, Loader2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import React from 'react';

interface AccountListItem {
  icon: LucideIcon;
  label: string;
  href?: string;
  onClick?: () => void;
  isDestructive?: boolean;
}

const AccountListItem = ({ item }: { item: AccountListItem }) => {
    const content = (
        <div className={`flex items-center p-3 rounded-lg -mx-3 transition-colors ${item.isDestructive ? 'text-destructive hover:bg-destructive/10' : 'hover:bg-muted/50'}`}>
            <item.icon className="h-5 w-5 mr-4"/>
            <span className="flex-1 font-medium">{item.label}</span>
            {!item.isDestructive && <ChevronRight className="h-5 w-5 text-muted-foreground" />}
        </div>
    );

    if (item.href) {
        return <Link href={item.href}>{content}</Link>;
    }

    return <button onClick={item.onClick} className="w-full text-left">{content}</button>
}

export default function AccountPage() {
  const { userProfile, loading, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
      await signOut();
  }
  
  const accountListItems: AccountListItem[] = [
      { icon: Download, label: 'Downloads', href: '/account/downloads' },
      { icon: Bell, label: 'Notifications', href: '/account/notifications' },
      { icon: ShieldCheck, label: 'Privacy Policy', href: '/account/privacy' },
      { icon: HelpCircle, label: 'Help & Support', href: '/account/support' },
      { icon: Info, label: 'About Us', href: '/account/about' },
      { icon: Trash2, label: 'Delete Account', href: '/account/delete', isDestructive: true },
      { icon: LogOut, label: 'Logout', onClick: handleLogout },
  ];
  
  if (loading || !userProfile) {
    return (
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="font-headline text-3xl font-bold text-foreground">My Account</h1>
        <p className="text-muted-foreground">Manage your profile and settings.</p>
      </header>
      
      <Card className="mb-6">
        <CardContent className="p-6 flex items-center gap-4">
            <Avatar className="h-16 w-16 bg-muted">
                <AvatarImage src={userProfile.avatar || undefined} alt={userProfile.name} />
                <AvatarFallback>{userProfile.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
                <p className="text-lg font-bold text-foreground">{userProfile.name}</p>
                <p className="text-muted-foreground">{userProfile.email}</p>
                 <p className="text-sm text-primary font-semibold capitalize mt-1">{userProfile.role}</p>
            </div>
            <Button variant="ghost" size="icon" asChild>
                <Link href="/account/edit">
                    <Pencil className="h-5 w-5" />
                    <span className="sr-only">Edit Profile</span>
                </Link>
            </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-3">
            <nav>
                <ul>
                    {accountListItems.map((item, index) => (
                        <React.Fragment key={item.label}>
                            <li><AccountListItem item={item} /></li>
                            {(index === 1 || index === 4) && <Separator className="my-2" />}
                        </React.Fragment>
                    ))}
                </ul>
            </nav>
        </CardContent>
      </Card>
    </div>
  );
}
