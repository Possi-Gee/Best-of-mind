'use server';
/**
 * @fileOverview A flow for generating quizzes.
 *
 * - generateQuiz - A function that generates a quiz for a given topic.
 * - QuizQuestionSchema - The schema for a single quiz question.
 * - QuizSchema - The schema for a full quiz.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

export const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).describe('An array of 4 multiple-choice options.'),
  answer: z.string().describe('The correct answer from the options.'),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const QuizSchema = z.object({
  questions: z.array(QuizQuestionSchema).length(5).describe('An array of 5 quiz questions.'),
});
export type Quiz = z.infer<typeof QuizSchema>;

const quizPrompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {
    schema: z.object({topic: z.string()}),
  },
  output: {
    schema: QuizSchema,
  },
  prompt: `You are an expert educator. Generate a 5-question multiple-choice quiz on the following topic: {{{topic}}}.
  
  For each question, provide 4 options and clearly indicate the correct answer.
  Ensure the questions are suitable for a high school student.`,
});

const quizFlow = ai.defineFlow(
  {
    name: 'quizFlow',
    inputSchema: z.object({topic: z.string()}),
    outputSchema: QuizSchema,
  },
  async (input) => {
    const {output} = await quizPrompt(input);
    return output!;
  }
);

export async function generateQuiz(topic: string): Promise<Quiz> {
  return await quizFlow({topic});
}
