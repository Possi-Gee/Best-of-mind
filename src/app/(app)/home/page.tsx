"use client"

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Calculator,
  NotebookText,
  BookMarked,
  ChevronRight,
  Loader2,
  UploadCloud,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { subjects } from '@/lib/subjects';
import { useAuth } from '@/hooks/use-auth';

const quickAccessItems = [
  {
    title: 'Calculator',
    icon: Calculator,
    href: '/calculator',
    color: 'bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400',
  },
  {
    title: 'Subjects',
    icon: BookMarked,
    href: '/subjects',
    color: 'bg-green-100 dark:bg-green-900/30 text-green-500 dark:text-green-400',
  },
  {
    title: 'Notes',
    icon: NotebookText,
    href: '/notes',
    color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 dark:text-yellow-400',
  },
];

const recentTopics = [
  { subjectId: 'math', topicId: 'algebra-1' },
  { subjectId: 'social-studies', topicId: 'world-war-2' },
  { subjectId: 'science', topicId: 'photosynthesis' },
].map(({ subjectId, topicId }) => {
  const subject = subjects.find(s => s.id === subjectId);
  const topic = subject?.topics.find(t => t.id === topicId);
  return { subject, topic };
});

export default function HomePage() {
  const { userProfile, loading } = useAuth();
  
  if (loading || !userProfile) {
    return (
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    )
  }

  const isTutor = userProfile.role === 'tutor';

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-2xl font-bold text-foreground">
            Welcome, {userProfile.name.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            {isTutor ? "Manage your content and help students learn." : "Let's continue your learning adventure."}
          </p>
        </div>
        <Avatar className="bg-muted">
            <AvatarImage src={userProfile.avatar || undefined} alt={userProfile.name} />
            <AvatarFallback>{userProfile.initials}</AvatarFallback>
        </Avatar>
      </header>

      {isTutor ? (
        <Card className="text-center">
            <CardHeader>
                <CardTitle className="font-headline">Tutor Dashboard</CardTitle>
                <CardDescription>Upload and manage learning materials.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <UploadCloud className="h-16 w-16 text-primary" />
                <p>Go to a subject to add new resources for your students.</p>
                <Button asChild>
                    <Link href="/subjects">View Subjects</Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <>
            <section>
                <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                {quickAccessItems.map((item) => (
                    <Link href={item.href} key={item.title}>
                    <Card className="hover:bg-muted/50 transition-colors text-center p-4 h-full flex flex-col justify-center items-center shadow-lg hover:shadow-primary/20">
                        <div className={`p-3 rounded-full ${item.color}`}>
                        <item.icon className="h-6 w-6" />
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">{item.title}</p>
                    </Card>
                    </Link>
                ))}
                </div>
            </section>

            <section>
                <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Recent Topics</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                    {recentTopics.map(({ subject, topic }, index) => {
                        if (!subject || !topic) return null;
                        return (
                        <li key={index} className="flex items-center justify-between">
                            <div>
                            <p className="font-semibold text-foreground">{topic.title}</p>
                            <p className="text-sm text-muted-foreground">{subject.name}</p>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                            <Link href={`/subjects/${subject.id}`}><ChevronRight className="h-5 w-5"/></Link>
                            </Button>
                        </li>
                        );
                    })}
                    </ul>
                </CardContent>
                </Card>
            </section>
        </>
      )}
    </div>
  );
}
