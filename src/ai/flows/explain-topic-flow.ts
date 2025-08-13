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
  topicTitle: z.string().describe('The title of the topic the user is asking about.'),
  notes: z.string().describe('The educational notes for the topic to provide context.'),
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

A student is studying the topic: "{{topicTitle}}".

Here are the notes for this topic:
---
{{{notes}}}
---

The student has asked the following question: "{{question}}"

Please provide a clear, concise, and easy-to-understand explanation that directly answers the student's question. Your explanation should be based on the provided notes. Start your response by greeting the student in a friendly way.`,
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
