"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';

const notificationSettings = [
    { id: 'quiz-reminders', label: 'Quiz Reminders', description: 'Get notified about upcoming quizzes.' },
    { id: 'new-content', label: 'New Content', description: 'Get notified when new subjects or topics are added.' },
    { id: 'promotions', label: 'Promotions', description: 'Receive special offers and updates.' },
];

export default function NotificationsPage() {
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6 flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/account">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Account</span>
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground">Manage your notification preferences.</p>
        </div>
      </header>
      
      <Card>
        <CardContent className="p-4">
            <ul className="space-y-4">
                {notificationSettings.map(setting => (
                    <li key={setting.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                        <div className="flex-1">
                            <Label htmlFor={setting.id} className="font-semibold text-foreground">{setting.label}</Label>
                            <p className="text-sm text-muted-foreground">{setting.description}</p>
                        </div>
                        <Switch id={setting.id} />
                    </li>
                ))}
            </ul>
        </CardContent>
      </Card>
    </div>
  );
}
