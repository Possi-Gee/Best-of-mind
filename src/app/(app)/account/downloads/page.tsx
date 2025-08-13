import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, DownloadCloud, FileText, Video } from 'lucide-react';

const downloadedItems = [
  { icon: FileText, title: 'Algebra Formulas Sheet.pdf', subject: 'Math' },
  { icon: Video, title: 'Crash Course History: WWII', subject: 'Social Studies' },
  { icon: FileText, title: 'Photosynthesis Diagram.pdf', subject: 'Science' },
];

export default function DownloadsPage() {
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
          <h1 className="font-headline text-3xl font-bold text-foreground">Downloads</h1>
          <p className="text-muted-foreground">Access your offline content.</p>
        </div>
      </header>
      
      {downloadedItems.length > 0 ? (
        <Card>
          <CardContent className="p-4">
            <ul className="space-y-3">
              {downloadedItems.map((item, index) => (
                <li key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.subject}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <DownloadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold text-foreground">No Downloads Yet</h2>
            <p className="mt-2 text-muted-foreground">Your downloaded materials will appear here.</p>
        </div>
      )}
    </div>
  );
}
