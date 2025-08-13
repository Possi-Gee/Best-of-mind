
"use client"

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { getSubjectById, type Topic } from '@/lib/subjects';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { ChevronRight, ArrowLeft, Bot, User, Loader2, Send, Sparkles } from 'lucide-react';
import { useState, useMemo, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { explainTopic, type ExplainTopicInput } from '@/ai/flows/explain-topic-flow';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export default function SubjectDetailsPage() {
  const params = useParams();
  const subjectId = Array.isArray(params.subject) ? params.subject[0] : params.subject;
  const subject = getSubjectById(subjectId);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const scrollContainerRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading]);


  const subjectNotes = useMemo(() => {
    if (!subject) return '';
    return subject.topics.map(topic => `Topic: ${topic.title}\n\n${topic.notes}`).join('\n\n---\n\n');
  }, [subject]);

  if (!subject) {
    notFound();
  }

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    
    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userInput }];
    setMessages(newMessages);
    const question = userInput;
    setUserInput('');
    setIsLoading(true);

    try {
        const input: ExplainTopicInput = {
            subjectName: subject.name,
            subjectNotes: subjectNotes,
            question: question
        };
        const result = await explainTopic(input);
        setMessages([...newMessages, { role: 'assistant', content: result.explanation }]);
    } catch (error) {
        console.error("Error fetching explanation:", error);
        setMessages([...newMessages, { role: 'assistant', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
        setIsLoading(false);
    }
  };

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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Topics</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {subject.topics.map(topic => (
                            <li key={topic.id}>
                                <div className="block p-4 rounded-lg hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold text-foreground">{topic.title}</p>
                                            <p className="text-sm text-muted-foreground line-clamp-1">{topic.overview}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" asChild>
                                                <Link href={`/quiz/${topic.id}?subject=${subject.id}`}>
                                                    Quiz <ChevronRight className="h-4 w-4 ml-2" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        
        <div>
            <Card className="h-[70vh] flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Bot /> AI Tutor</CardTitle>
                    <CardDescription>
                        Ask anything about {subject.name}
                    </CardDescription>
                </CardHeader>
                <CardContent ref={scrollContainerRef} className="flex-grow overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-muted-foreground h-full flex flex-col justify-center items-center">
                            <Sparkles className="h-10 w-10 mb-2" />
                            <p>I'm here to help you understand!</p>
                            <p className="text-sm">e.g., "What was the main cause of WWII?"</p>
                        </div>
                    )}
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                            {msg.role === 'assistant' && <Avatar className="bg-primary text-primary-foreground"><Bot className="h-5 w-5 m-auto" /></Avatar>}
                            <div className={`rounded-lg p-3 max-w-[80%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            </div>
                             {msg.role === 'user' && <Avatar className="bg-muted"><User className="h-5 w-5 m-auto" /></Avatar>}
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex items-start gap-3">
                            <Avatar className="bg-primary text-primary-foreground"><Bot className="h-5 w-5 m-auto" /></Avatar>
                            <div className="rounded-lg p-3 bg-muted flex items-center">
                                <Loader2 className="h-5 w-5 animate-spin"/>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </CardContent>
                <CardFooter>
                    <div className="flex w-full items-center gap-2">
                        <Input 
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Type your question..."
                            disabled={isLoading}
                        />
                        <Button onClick={handleSendMessage} disabled={isLoading || !userInput.trim()}>
                            <Send className="h-4 w-4"/>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
