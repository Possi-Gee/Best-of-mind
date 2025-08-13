
"use client";

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { getTopicById, getSubjectById } from '@/lib/subjects';
import { ArrowLeft, CheckCircle2, XCircle, Loader2, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { generateQuiz, type QuizQuestion } from '@/ai/flows/quiz-flow';

export default function QuizPage() {
    const searchParams = useSearchParams();
    const params = useParams();
    const router = useRouter();

    const [subjectId, setSubjectId] = useState<string | null>(null);
    const [topicId, setTopicId] = useState<string | null>(null);
    const [quizStarted, setQuizStarted] = useState(false);

    useEffect(() => {
        const subjectIdParam = searchParams.get('subject');
        const topicIdParam = params.id as string;
        setSubjectId(subjectIdParam);
        setTopicId(topicIdParam);
    }, [searchParams, params]);


    const subject = subjectId ? getSubjectById(subjectId) : null;
    const topic = subjectId && topicId ? getTopicById(subjectId, topicId) : null;
    
    const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);

    const fetchQuiz = useCallback(async () => {
        if (!topic) return;
        setIsLoading(true);
        try {
            const quiz = await generateQuiz(topic.title, topic.notes);
            setQuizQuestions(quiz.questions);
        } catch (error) {
            console.error("Failed to generate quiz", error);
            // Handle error, maybe show a toast
        } finally {
            setIsLoading(false);
        }
    }, [topic]);

    useEffect(() => {
        // Fetch quiz only when the component mounts or topic changes, but not on restart
        if (!quizStarted) {
            fetchQuiz();
        }
    }, [fetchQuiz, quizStarted]);

    const progress = quizQuestions.length > 0 ? ((currentQuestionIndex) / quizQuestions.length) * 100 : 0;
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
             setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setQuizStarted(false);
        // This will trigger the fetchQuiz effect
    }
    
    if (!topic || !subject) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <h1 className="text-2xl font-bold">Topic not found</h1>
                <p className="text-muted-foreground">This quiz doesn't exist. Go back to find more topics.</p>
                <Button asChild className="mt-4"><Link href="/subjects">Back to Subjects</Link></Button>
            </div>
        )
    }

    if (isLoading && !quizStarted) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <h1 className="text-2xl font-bold font-headline">Generating Your Quiz...</h1>
                <p className="text-muted-foreground">Please wait while we prepare some questions on {topic.title}.</p>
            </div>
        )
    }

  if (currentQuestionIndex >= quizQuestions.length && quizStarted) {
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
                    <Button className="w-full" onClick={restartQuiz}>Try Again</Button>
                    <Button variant="outline" className="w-full" asChild><Link href="/subjects">Back to Subjects</Link></Button>
                </CardFooter>
            </Card>
        </main>
    )
  }

  if (!quizStarted) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <div className="w-full max-w-lg">
                <Link href={`/subjects/${subject.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
                    <ArrowLeft className="h-4 w-4"/> Back to {subject.name}
                </Link>
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4 text-primary mb-2">
                            <BookOpen className="h-8 w-8"/>
                            <CardTitle className="font-headline text-3xl">{topic.title}</CardTitle>
                        </div>
                        <p className="text-muted-foreground">{topic.overview}</p>
                    </CardHeader>
                    <CardContent className="prose dark:prose-invert max-w-none">
                        <p className="whitespace-pre-wrap">{topic.notes}</p>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={() => setQuizStarted(true)}>Start Quiz</Button>
                    </CardFooter>
                </Card>
            </div>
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
                     {isLoading ? (
                        <div className="flex items-center justify-center p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : (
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
                    )}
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
