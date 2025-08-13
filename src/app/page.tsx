"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BrainCircuit } from 'lucide-react';

export default function OnboardingPage() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // This effect ensures the splash screen is only shown on the initial client render.
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background animate-in fade-in duration-300">
        <BrainCircuit className="h-16 w-16 text-primary" />
        <h1 className="mt-4 text-4xl font-headline text-primary">Best of Mind</h1>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <main className="flex w-full flex-1 flex-col items-center justify-center p-4 text-center animate-in fade-in duration-500">
        <div className="absolute top-8 left-8 flex items-center gap-2">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <span className="text-xl font-headline font-bold text-primary">Best of Mind</span>
        </div>
      
        <div className="my-8">
          <Image
            src="https://placehold.co/400x300.png"
            alt="Students learning"
            width={400}
            height={300}
            className="rounded-xl shadow-lg"
            data-ai-hint="students learning illustration"
            priority
          />
        </div>

        <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
          Unlock Your Potential
        </h1>
        <p className="mt-4 max-w-sm text-muted-foreground">
          Your personalized journey to academic excellence starts here. Dive into subjects, take quizzes, and track your progress.
        </p>

        <Button asChild size="lg" className="mt-10 w-full max-w-xs rounded-full font-bold">
          <Link href="/login">Start Learning</Link>
        </Button>
      </main>
    </div>
  );
}
