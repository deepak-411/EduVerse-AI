// src/app/actions.ts
'use server';

import { personalizedAIResponse, type PersonalizedAIResponseInput } from '@/ai/flows/personalized-ai-response';
import { analyzeSkillsAndRecommend, type SkillGapAnalysisInput } from '@/ai/flows/skill-gap-analysis-recommendations';
import { adaptiveTest, type AdaptiveTestInput } from '@/ai/flows/adaptive-difficulty-testing';

export async function getPersonalizedResponse(input: PersonalizedAIResponseInput) {
  try {
    const result = await personalizedAIResponse(input);
    return result;
  } catch (error) {
    console.error("Error in getPersonalizedResponse:", error);
    return { response: "Sorry, I encountered an error while generating a response. Please try again." };
  }
}

export async function getSkillGapAnalysis(input: SkillGapAnalysisInput) {
    try {
        const result = await analyzeSkillsAndRecommend(input);
        return result;
    } catch (error) {
        console.error("Error in getSkillGapAnalysis:", error);
        return { skillGaps: "Error", recommendedCourses: "Error", recommendedExercises: "Error" };
    }
}

export async function getAdaptiveTestQuestion(input: AdaptiveTestInput) {
    try {
        const result = await adaptiveTest(input);
        return result;
    } catch (error) {
        console.error("Error in getAdaptiveTestQuestion:", error);
        return { question: "Error generating question.", difficulty: "medium", isTestCompleted: true };
    }
}
