'use server';
/**
 * @fileOverview Analyzes user skills and recommends relevant courses or exercises to bridge skill gaps.
 *
 * - analyzeSkillsAndRecommend - A function that handles the skill gap analysis and recommendation process.
 * - SkillGapAnalysisInput - The input type for the analyzeSkillsAndRecommend function.
 * - SkillGapRecommendationsOutput - The return type for the analyzeSkillsAndRecommend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  studentSkills: z
    .string()
    .describe('A comma-separated list of skills possessed by the student.'),
  industryRequirements: z
    .string()
    .describe('A description of the skills required by the industry.'),
  studentGoals: z
    .string()
    .describe('The goals the student is trying to achieve'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapRecommendationsOutputSchema = z.object({
  skillGaps: z.string().describe('A description of the identified skill gaps.'),
  recommendedCourses: z
    .string()
    .describe('A list of recommended courses to bridge the skill gaps.'),
  recommendedExercises: z
    .string()
    .describe('A list of recommended exercises to improve skills.'),
});
export type SkillGapRecommendationsOutput = z.infer<typeof SkillGapRecommendationsOutputSchema>;

export async function analyzeSkillsAndRecommend(
  input: SkillGapAnalysisInput
): Promise<SkillGapRecommendationsOutput> {
  return skillGapAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapRecommendationsOutputSchema},
  prompt: `You are an AI career coach specializing in helping students bridge the gap between their current skills and the requirements of their desired industry.

You will analyze the student's current skills, the industry requirements, and the student's goals, and identify any skill gaps.

Based on the identified skill gaps, you will recommend specific courses and exercises that the student can take to improve their industry readiness.

Student Skills: {{{studentSkills}}}
Industry Requirements: {{{industryRequirements}}}
Student Goals: {{{studentGoals}}}

Skill Gaps:
Recommended Courses:
Recommended Exercises:`,
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
