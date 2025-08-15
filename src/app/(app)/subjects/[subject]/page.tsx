
"use client"

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { getSubjectById, type Topic } from '@/lib/subjects';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Download } from 'lucide-react';

export default function SubjectDetailsPage() {
  const params = useParams();
  const subjectId = Array.isArray(params.subject) ? params.subject[0] : params.subject;
  const subject = getSubjectById(subjectId);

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
              <CardTitle className="font-headline">Topics & Resources</CardTitle>
              <CardDescription>Explore the topics and download helpful materials.</CardDescription>
          </CardHeader>
          <CardContent>
              <ul className="space-y-4">
                  {subject.topics.map(topic => (
                      <li key={topic.id} className="p-4 rounded-lg border bg-muted/20">
                          <h3 className="font-bold text-lg text-foreground mb-2">{topic.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{topic.overview}</p>
                          <div className="prose prose-sm dark:prose-invert max-w-none mb-4">
                            <p className="whitespace-pre-wrap">{topic.notes}</p>
                          </div>

                          {topic.resources.length > 0 && (
                            <div>
                               <h4 className="font-semibold text-sm mb-2">Downloads</h4>
                               <div className="flex flex-col gap-2">
                                {topic.resources.map(resource => (
                                    <Button variant="outline" asChild key={resource.name} className="justify-start">
                                        <Link href={resource.url} target="_blank">
                                            <Download className="mr-2 h-4 w-4" />
                                            {resource.name}
                                        </Link>
                                    </Button>
                                ))}
                               </div>
                            </div>
                          )}
                      </li>
                  ))}
              </ul>
          </CardContent>
      </Card>
    </div>
  );
}
