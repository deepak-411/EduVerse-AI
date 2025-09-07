'use server';

/**
 * @fileOverview A personalized AI response flow that adapts to the user's learning style.
 *
 * - personalizedAIResponse - A function that handles the personalized AI response process.
 * - PersonalizedAIResponseInput - The input type for the personalizedAIResponse function.
 * - PersonalizedAIResponseOutput - The return type for the personalizedAIResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAIResponseInputSchema = z.object({
  learningStyle: z
    .enum(['visual', 'auditory', 'kinesthetic'])
    .describe('The learning style of the student.'),
  query: z.string().describe('The query from the student.'),
});
export type PersonalizedAIResponseInput = z.infer<
  typeof PersonalizedAIResponseInputSchema
>;

const PersonalizedAIResponseOutputSchema = z.object({
  response: z.string().describe('The personalized response from the AI tutor.'),
});
export type PersonalizedAIResponseOutput = z.infer<
  typeof PersonalizedAIResponseOutputSchema
>;

export async function personalizedAIResponse(
  input: PersonalizedAIResponseInput
): Promise<PersonalizedAIResponseOutput> {
  return personalizedAIResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAIResponsePrompt',
  input: {schema: PersonalizedAIResponseInputSchema},
  output: {schema: PersonalizedAIResponseOutputSchema},
  prompt: `You are an AI tutor that adapts to the learning style of the student. The student's learning style is {{{learningStyle}}}. Based on the learning style, provide a personalized response to the student's query: {{{query}}}.

If the learning style is visual, provide diagrams, charts, and images to help the student learn.
If the learning style is auditory, explain concepts using audio cues and spoken instructions.
If the learning style is kinesthetic, suggest activities and exercises the student can perform to learn by doing.`,
});

const personalizedAIResponseFlow = ai.defineFlow(
  {
    name: 'personalizedAIResponseFlow',
    inputSchema: PersonalizedAIResponseInputSchema,
    outputSchema: PersonalizedAIResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
