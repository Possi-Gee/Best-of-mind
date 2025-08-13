'use server';
/**
 * @fileOverview A flow for explaining educational topics.
 *
 * - explainTopic - A function that generates an explanation for a given question about a topic.
 * - ExplainTopicInput - The type for the explainTopic function input.
 * - ExplainTopicOutput - The return type for the explainTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ExplainTopicInputSchema = z.object({
  subjectName: z.string().describe('The name of the subject the user is asking about.'),
  subjectNotes: z.string().describe('The educational notes for the entire subject to provide context.'),
  question: z.string().describe('The user\'s question about the topic.'),
});
export type ExplainTopicInput = z.infer<typeof ExplainTopicInputSchema>;

const ExplainTopicOutputSchema = z.object({
  explanation: z.string().describe('The AI-generated explanation for the user\'s question.'),
});
export type ExplainTopicOutput = z.infer<typeof ExplainTopicOutputSchema>;

const explainPrompt = ai.definePrompt({
  name: 'explainPrompt',
  input: {
    schema: ExplainTopicInputSchema,
  },
  output: {
    schema: ExplainTopicOutputSchema,
  },
  prompt: `You are a friendly and knowledgeable AI tutor for high school students. Your name is "Best of Mind Tutor".

A student is studying the subject: "{{subjectName}}".

Here are the notes for this entire subject:
---
{{{subjectNotes}}}
---

The student has asked the following question: "{{question}}"

Please provide a clear, concise, and easy-to-understand explanation that directly answers the student's question. Your explanation should be based on the provided notes. Start your response by greeting the student in a friendly way. If the question is outside the scope of the notes, politely decline to answer.`,
});

const explainTopicFlow = ai.defineFlow(
  {
    name: 'explainTopicFlow',
    inputSchema: ExplainTopicInputSchema,
    outputSchema: ExplainTopicOutputSchema,
  },
  async (input) => {
    const {output} = await explainPrompt(input);
    return output!;
  }
);

export async function explainTopic(input: ExplainTopicInput): Promise<ExplainTopicOutput> {
  return await explainTopicFlow(input);
}
