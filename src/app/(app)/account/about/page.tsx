import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, BrainCircuit } from 'lucide-react';

export default function AboutUsPage() {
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
          <h1 className="font-headline text-3xl font-bold text-foreground">About Us</h1>
          <p className="text-muted-foreground">Our mission to make learning accessible.</p>
        </div>
      </header>
      
      <Card>
        <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="mb-4">
                <BrainCircuit className="h-16 w-16 text-primary" />
            </div>
            <h2 className="font-headline text-2xl font-bold text-primary">Best of Mind</h2>
            <p className="text-muted-foreground mt-2">Version 1.0.0</p>
            
            <Image
                src="https://placehold.co/400x200.png"
                alt="Happy students"
                width={400}
                height={200}
                className="rounded-lg my-6 shadow-md"
                data-ai-hint="happy students learning"
            />
            
            <div className="prose dark:prose-invert max-w-none">
                <p>Best of Mind is a modern, minimalistic mobile learning app designed for high school students. Our goal is to provide a personalized and engaging platform to help students excel in their studies.</p>
                <p>We believe in the power of technology to transform education. By leveraging AI for dynamic quiz generation and providing intuitive tools for note-taking and progress tracking, we aim to make learning more effective and enjoyable.</p>
                <p>Thank you for being part of our community!</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
