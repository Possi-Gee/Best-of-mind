
"use client"

import { useState } from 'react';
import Link from 'next/link';
import { notFound, useSearchParams, useParams } from 'next/navigation';
import { getTopicById } from '@/lib/subjects';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, CheckCircle2, XCircle, Trophy, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function QuizPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    
    const subjectId = Array.isArray(params.subject) ? params.subject[0] : params.subject;
    const topicId = searchParams.get('topicId');

    if (!topicId) {
        notFound();
    }
    
    const topic = getTopicById(subjectId, topicId);

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [isAnswered, setIsAnswered] = useState(false);
    const [quizFinished, setQuizFinished] = useState(false);

    if (!topic || !topic.quiz || topic.quiz.length === 0) {
        notFound();
    }

    const quiz = topic.quiz;
    const currentQuestion = quiz[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / quiz.length) * 100;

    const handleAnswerSubmit = () => {
        if (!selectedAnswer) return;

        setIsAnswered(true);
        if (selectedAnswer === currentQuestion.correctAnswer) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        setIsAnswered(false);
        setSelectedAnswer(null);
        if (currentQuestionIndex < quiz.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setQuizFinished(true);
        }
    };
    
    const handleRestartQuiz = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setIsAnswered(false);
        setSelectedAnswer(null);
        setQuizFinished(false);
    }

    if (quizFinished) {
        const finalScore = (score / quiz.length) * 100;
        return (
            <div className="p-4 sm:p-6 flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <Trophy className="h-16 w-16 mx-auto text-yellow-500"/>
                        <CardTitle className="mt-4 text-2xl font-bold">Quiz Complete!</CardTitle>
                        <CardDescription>You have successfully completed the quiz for {topic.title}.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-lg">Your score:</p>
                        <p className="text-4xl font-bold text-primary">{finalScore.toFixed(0)}%</p>
                        <p className="text-muted-foreground">You answered {score} out of {quiz.length} questions correctly.</p>
                        <div className="flex gap-4 pt-4">
                           <Button variant="outline" className="flex-1" onClick={handleRestartQuiz}>Restart Quiz</Button>
                           <Button asChild className="flex-1">
                             <Link href={`/subjects/${subjectId}`}>Back to Topic</Link>
                           </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-6">
            <header className="mb-6 flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href={`/subjects/${subjectId}`}>
                        <ArrowLeft className="h-4 w-4" />
                        <span className="sr-only">Back to topic</span>
                    </Link>
                </Button>
                <div>
                    <h1 className="font-headline text-xl font-bold text-foreground">{topic.title} Quiz</h1>
                    <p className="text-muted-foreground">{subjectId.charAt(0).toUpperCase() + subjectId.slice(1)}</p>
                </div>
            </header>

            <Card>
                <CardHeader>
                    <Progress value={progress} className="mb-4" />
                    <CardTitle>Question {currentQuestionIndex + 1} of {quiz.length}</CardTitle>
                    <CardDescription className="pt-4 text-lg text-foreground">{currentQuestion.question}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <RadioGroup
                        value={selectedAnswer || undefined}
                        onValueChange={setSelectedAnswer}
                        disabled={isAnswered}
                    >
                        {currentQuestion.options.map((option, index) => {
                            const isCorrect = option === currentQuestion.correctAnswer;
                            const isSelected = option === selectedAnswer;
                            
                            return (
                                <Label
                                    key={index}
                                    className={cn(
                                        "flex items-center gap-4 p-4 rounded-lg border-2 transition-all",
                                        "cursor-pointer hover:border-primary",
                                        isSelected && "border-primary",
                                        isAnswered && isCorrect && "border-green-500 bg-green-500/10",
                                        isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500/10"
                                    )}
                                >
                                    <RadioGroupItem value={option} id={`option-${index}`} />
                                    <span>{option}</span>
                                </Label>
                            )
                        })}
                    </RadioGroup>
                    
                    {isAnswered && (
                        <Alert variant={selectedAnswer === currentQuestion.correctAnswer ? "default" : "destructive"} className={selectedAnswer === currentQuestion.correctAnswer ? 'border-green-500 text-green-700' : ''}>
                           {selectedAnswer === currentQuestion.correctAnswer ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                            <AlertTitle>{selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}</AlertTitle>
                            <AlertDescription>
                                {currentQuestion.explanation}
                            </AlertDescription>
                        </Alert>
                    )}

                    <div className="flex justify-end">
                        {isAnswered ? (
                            <Button onClick={handleNextQuestion}>
                                {currentQuestionIndex < quiz.length - 1 ? "Next Question" : "Finish Quiz"}
                            </Button>
                        ) : (
                            <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer}>
                                Submit
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
