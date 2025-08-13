import Link from 'next/link';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects } from '@/lib/subjects';

export default function SubjectsPage() {
  return (
    <div className="p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="font-headline text-3xl font-bold text-foreground">Subjects</h1>
        <p className="text-muted-foreground">Choose a subject to begin your journey.</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {subjects.map((subject) => (
          <Link href={`/subjects/${subject.id}`} key={subject.id}>
            <Card className="shadow-lg hover:scale-105 transition-transform duration-300 bg-card">
              <CardHeader>
                <div className={`flex items-center gap-4 text-foreground`}>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.colorClass} text-foreground`}>
                    <subject.icon className="h-10 w-10" />
                  </div>
                  <div>
                    <CardTitle className="font-headline text-2xl text-foreground">
                      {subject.name}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {subject.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
