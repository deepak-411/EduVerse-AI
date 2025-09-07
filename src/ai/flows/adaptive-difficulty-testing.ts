'use server';

/**
 * @fileOverview Implements adaptive testing with AI-driven difficulty adjustment.
 *
 * - adaptiveTest - A function that handles the adaptive testing process.
 * - AdaptiveTestInput - The input type for the adaptiveTest function.
 * - AdaptiveTestOutput - The return type for the adaptiveTest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveTestInputSchema = z.object({
  studentId: z.string().describe('Unique identifier for the student.'),
  topic: z.string().describe('The topic of the quiz or test.'),
  previousAnswers: z
    .array(z.boolean())
    .optional()
    .describe('Array of booleans representing previous answers (true = correct, false = incorrect).'),
  currentQuestion: z.string().optional().describe('The current question being presented.'),
});
export type AdaptiveTestInput = z.infer<typeof AdaptiveTestInputSchema>;

const AdaptiveTestOutputSchema = z.object({
  question: z.string().describe('The next question to present to the student.'),
  difficulty: z.string().describe('The difficulty level of the question (easy, medium, hard).'),
  isTestCompleted: z.boolean().describe('Whether the test is completed or not based on student performance'),
});
export type AdaptiveTestOutput = z.infer<typeof AdaptiveTestOutputSchema>;

const adaptiveTestPrompt = ai.definePrompt({
  name: 'adaptiveTestPrompt',
  input: {schema: AdaptiveTestInputSchema},
  output: {schema: AdaptiveTestOutputSchema},
  prompt: `You are an AI-powered adaptive testing system. You will generate the next question for a student based on their previous performance.

Student ID: {{{studentId}}}
Topic: {{{topic}}}

{{#if previousAnswers}}
Previous Answers: {{{previousAnswers}}}
Based on the previous answers, adjust the difficulty of the next question.
{{else}}
This is the first question for the student. Start with a medium difficulty question.
{{/if}}

Difficulty levels are easy, medium, and hard. Output the next question, its difficulty, and whether the test is completed or not. The test is completed if the student has answered 10 questions.

If the student is consistently answering correctly, increase the difficulty. If the student is consistently answering incorrectly, decrease the difficulty.

Consider the student's previous answers and the topic to generate the next question.

Output format:
{
  "question": "The next question to present to the student.",
  "difficulty": "The difficulty level of the question (easy, medium, hard).",
  "isTestCompleted": "Whether the test is completed or not based on student performance"
}
`,
});

export async function adaptiveTest(input: AdaptiveTestInput): Promise<AdaptiveTestOutput> {
  return adaptiveTestFlow(input);
}

const adaptiveTestFlow = ai.defineFlow(
  {
    name: 'adaptiveTestFlow',
    inputSchema: AdaptiveTestInputSchema,
    outputSchema: AdaptiveTestOutputSchema,
  },
  async input => {
    const numQuestionsAnswered = input.previousAnswers ? input.previousAnswers.length : 0;
    const isTestCompleted = numQuestionsAnswered >= 10;

    const {output} = await adaptiveTestPrompt({...input, isTestCompleted});
    return output!;
  }
);
