
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, Download, Bell, ShieldCheck, HelpCircle, Info, Trash2, LogOut, User, Pencil } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { user } from '@/lib/user';
import { Button } from '@/components/ui/button';

interface AccountListItem {
  icon: LucideIcon;
  label: string;
  href: string;
  isDestructive?: boolean;
}

const accountListItems: AccountListItem[] = [
    { icon: Download, label: 'Downloads', href: '/account/downloads' },
    { icon: Bell, label: 'Notifications', href: '/account/notifications' },
    { icon: ShieldCheck, label: 'Privacy Policy', href: '/account/privacy' },
    { icon: HelpCircle, label: 'Help & Support', href: '/account/support' },
    { icon: Info, label: 'About Us', href: '/account/about' },
    { icon: Trash2, label: 'Delete Account', href: '/account/delete', isDestructive: true },
    { icon: LogOut, label: 'Logout', href: '/login' },
];

const AccountListItem = ({ item }: { item: AccountListItem }) => (
    <Link href={item.href} className={`flex items-center p-3 rounded-lg -mx-3 transition-colors ${item.isDestructive ? 'text-destructive hover:bg-destructive/10' : 'hover:bg-muted/50'}`}>
        <item.icon className="h-5 w-5 mr-4"/>
        <span className="flex-1 font-medium">{item.label}</span>
        {!item.isDestructive && <ChevronRight className="h-5 w-5 text-muted-foreground" />}
    </Link>
)


export default function AccountPage() {
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="font-headline text-3xl font-bold text-foreground">My Account</h1>
        <p className="text-muted-foreground">Manage your profile and settings.</p>
      </header>
      
      <Card className="mb-6">
        <CardContent className="p-6 flex items-center gap-4">
            <Avatar className="h-16 w-16 bg-muted">
                <AvatarImage src={user.avatar || undefined} alt={user.name} />
                <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
                <p className="text-lg font-bold text-foreground">{user.name}</p>
                <p className="text-muted-foreground">{user.email}</p>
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
                    <li><AccountListItem item={accountListItems[0]} /></li>
                    <li><AccountListItem item={accountListItems[1]} /></li>
                    <Separator className="my-2" />
                    <li><AccountListItem item={accountListItems[2]} /></li>
                    <li><AccountListItem item={accountListItems[3]} /></li>
                    <li><AccountListItem item={accountListItems[4]} /></li>
                    <Separator className="my-2" />
                    <li><AccountListItem item={accountListItems[5]} /></li>
                    <li><AccountListItem item={accountListItems[6]} /></li>
                </ul>
            </nav>
        </CardContent>
      </Card>
    </div>
  );
}
