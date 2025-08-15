import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft } from 'lucide-react';

const faqItems = [
  {
    question: "How do I reset my password?",
    answer: "You can reset your password by going to the login page and clicking the 'Forgot Password?' link. You will receive an email with instructions on how to reset your password."
  },
  {
    question: "How can a tutor upload materials?",
    answer: "A user designated as a 'tutor' can navigate to a subject's page and will see an 'Add Resource' button. This allows them to upload files for students."
  },
  {
    question: "Where are my notes stored?",
    answer: "Your notes are stored locally on your device's browser storage. They are not synced across devices."
  },
  {
    question: "How can I suggest a new feature?",
    answer: "We'd love to hear from you! Please contact our support team through the contact information provided on this page with your suggestions."
  }
];

export default function SupportPage() {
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
          <h1 className="font-headline text-3xl font-bold text-foreground">Help & Support</h1>
          <p className="text-muted-foreground">Find answers to your questions.</p>
        </div>
      </header>
      
      <Card className="mb-6">
        <CardContent className="p-6">
            <h2 className="font-headline text-xl font-bold mb-2">Contact Us</h2>
            <p className="text-muted-foreground">If you can't find the answer you're looking for, please reach out to us.</p>
            <div className="mt-4">
                <p><strong>Email:</strong> support@bestofmind.app</p>
                <p><strong>Phone:</strong> 0204212486</p>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
            <h2 className="font-headline text-xl font-bold mb-4">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
