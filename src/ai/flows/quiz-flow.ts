'use server';
/**
 * @fileOverview A flow for generating quizzes.
 *
 * - generateQuiz - A function that generates a quiz for a given topic.
 * - QuizQuestion - The type for a single quiz question.
 * - Quiz - The type for a full quiz.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).describe('An array of 4 multiple-choice options.'),
  answer: z.string().describe('The correct answer from the options.'),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

const QuizSchema = z.object({
  questions: z.array(QuizQuestionSchema).length(20).describe('An array of 20 quiz questions.'),
});
export type Quiz = z.infer<typeof QuizSchema>;

const quizPrompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {
    schema: z.object({topic: z.string(), notes: z.string()}),
  },
  output: {
    schema: QuizSchema,
  },
  prompt: `You are an expert educator. Generate a 20-question multiple-choice quiz on the topic of {{{topic}}}.
  
  All questions MUST be based on the following notes.
  
  Notes:
  {{{notes}}}
  
  For each question, provide 4 options and clearly indicate the correct answer.
  Ensure the questions are suitable for a high school student and cover the provided material thoroughly.`,
});

const quizFlow = ai.defineFlow(
  {
    name: 'quizFlow',
    inputSchema: z.object({topic: z.string(), notes: z.string()}),
    outputSchema: QuizSchema,
  },
  async (input) => {
    const {output} = await quizPrompt(input);
    return output!;
  }
);

export async function generateQuiz(topic: string, notes: string): Promise<Quiz> {
  return await quizFlow({topic, notes});
}
