"use client";

import { useState } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { getTopicById, getSubjectById } from '@/lib/subjects';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const quizQuestions = [
  {
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"],
    answer: "Mitochondrion",
  },
  {
    question: "What is the value of Pi (to 2 decimal places)?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    answer: "3.14",
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare",
  }
];

export default function QuizPage() {
    const searchParams = useSearchParams();
    const params = useParams();
    const subjectId = searchParams.get('subject') || '';
    const subject = getSubjectById(subjectId);
    const topic = getTopicById(subjectId, params.id as string);
    const router = useRouter();

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);

    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    const handleCheckAnswer = () => {
        if (!selectedAnswer) return;
        const correct = selectedAnswer === currentQuestion.answer;
        setIsCorrect(correct);
        if (correct) {
            setScore(prev => prev + 1);
        }
    };

    const handleNextQuestion = () => {
        setIsCorrect(null);
        setSelectedAnswer(null);
        if (currentQuestionIndex < quizQuestions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            // End of quiz - maybe show a results page
        }
    };
    
    if (!topic || !subject) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <h1 className="text-2xl font-bold">Topic not found</h1>
                <p className="text-muted-foreground">This quiz doesn't exist. Go back to find more topics.</p>
                <Button asChild className="mt-4"><Link href="/subjects">Back to Subjects</Link></Button>
            </div>
        )
    }

  if (currentQuestionIndex >= quizQuestions.length) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Quiz Complete!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg">You scored</p>
                    <p className="text-6xl font-bold text-primary my-4">{score} / {quizQuestions.length}</p>
                    <p className="text-muted-foreground">Great job! Keep practicing to improve your score.</p>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button className="w-full" onClick={() => router.refresh()}>Try Again</Button>
                    <Button variant="outline" className="w-full" asChild><Link href="/subjects">Back to Subjects</Link></Button>
                </CardFooter>
            </Card>
        </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="w-full max-w-lg">
            <Link href={`/subjects/${subject.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
                <ArrowLeft className="h-4 w-4"/> Back to {subject.name}
            </Link>
            <Card>
                <CardHeader>
                    <Progress value={progress} className="mb-4" />
                    <CardTitle className="font-headline text-xl">Question {currentQuestionIndex + 1}</CardTitle>
                    <p className="text-lg text-foreground pt-2">{currentQuestion.question}</p>
                </CardHeader>
                <CardContent>
                    <RadioGroup value={selectedAnswer || ''} onValueChange={setSelectedAnswer} disabled={isCorrect !== null}>
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = selectedAnswer === option;
                            const isTheCorrectAnswer = currentQuestion.answer === option;

                            return (
                                <Label key={index} 
                                className={cn(
                                    "flex items-center space-x-3 rounded-lg border p-4 transition-all",
                                    isCorrect === null && isSelected && "border-primary ring-2 ring-primary",
                                    isCorrect !== null && isTheCorrectAnswer && "border-green-500 bg-green-500/10 text-green-700",
                                    isCorrect === false && isSelected && "border-destructive bg-destructive/10 text-destructive"
                                )}>
                                    <RadioGroupItem value={option} id={`r${index}`} />
                                    <span>{option}</span>
                                </Label>
                            )
                        })}
                    </RadioGroup>
                    {isCorrect !== null && (
                        <div className={cn("mt-4 flex items-center gap-2 font-bold p-4 rounded-lg", isCorrect ? "bg-green-500/10 text-green-700" : "bg-destructive/10 text-destructive")}>
                            {isCorrect ? <CheckCircle2 /> : <XCircle />}
                            {isCorrect ? "Correct!" : "Not quite. The correct answer is " + currentQuestion.answer}
                        </div>
                    )}
                </CardContent>
                <CardFooter>
                    {isCorrect === null ? (
                        <Button className="w-full" onClick={handleCheckAnswer} disabled={!selectedAnswer}>Check Answer</Button>
                    ) : (
                        <Button className="w-full" onClick={handleNextQuestion}>Next Question</Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    </main>
  );
}
