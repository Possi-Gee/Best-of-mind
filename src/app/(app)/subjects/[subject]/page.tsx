import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubjectById } from '@/lib/subjects';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export default function SubjectDetailsPage({ params }: { params: { subject: string } }) {
  const subject = getSubjectById(params.subject);

  if (!subject) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6 flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/subjects">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to subjects</span>
            </Link>
        </Button>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.colorClass} text-white`}>
            <subject.icon className="h-8 w-8" />
        </div>
        <div>
            <h1 className="font-headline text-3xl font-bold text-foreground">{subject.name}</h1>
            <p className="text-muted-foreground">{subject.description}</p>
        </div>
      </header>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Topics</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="space-y-2">
                {subject.topics.map(topic => (
                    <li key={topic.id}>
                        <Link href={`/quiz/${topic.id}?subject=${subject.id}`} className="block p-4 rounded-lg hover:bg-muted/50 transition-colors">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold text-foreground">{topic.title}</p>
                                    <p className="text-sm text-muted-foreground line-clamp-1">{topic.overview}</p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </CardContent>
      </Card>
    </div>
  );
}
