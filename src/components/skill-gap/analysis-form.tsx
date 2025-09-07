'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getSkillGapAnalysis, type SkillGapRecommendationsOutput } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Lightbulb, Book, Dribbble } from 'lucide-react';

const formSchema = z.object({
  studentSkills: z.string().min(10, 'Please list some of your skills.'),
  industryRequirements: z.string().min(10, 'Please describe the industry requirements.'),
  studentGoals: z.string().min(10, 'Please tell us about your goals.'),
});

export function AnalysisForm() {
  const [analysisResult, setAnalysisResult] = useState<SkillGapRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentSkills: '',
      industryRequirements: '',
      studentGoals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    const result = await getSkillGapAnalysis(values);
    setAnalysisResult(result);
    setIsLoading(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Skill-Gap Analysis</CardTitle>
          <CardDescription>
            Enter your details below to identify skill gaps and receive personalized recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="studentSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Current Skills</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Python, React, data analysis, project management..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="industryRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Industry & Role Requirements</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Software Engineer at a tech startup, requiring proficiency in cloud computing and microservices." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="studentGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Career Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., To become a senior full-stack developer in the next 3 years." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Analyze My Skills
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {isLoading && (
            <div className="flex items-center justify-center p-8 rounded-lg bg-card h-full">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        )}
        {analysisResult && (
          <>
            <Card className="bg-gradient-to-br from-primary/10 to-transparent">
              <CardHeader className="flex flex-row items-center gap-4">
                <Lightbulb className="w-8 h-8 text-primary" />
                <CardTitle className="font-headline">Identified Skill Gaps</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" style={{ whiteSpace: 'pre-wrap' }}>{analysisResult.skillGaps}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Book className="w-8 h-8 text-primary" />
                <CardTitle className="font-headline">Recommended Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" style={{ whiteSpace: 'pre-wrap' }}>{analysisResult.recommendedCourses}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Dribbble className="w-8 h-8 text-primary" />
                <CardTitle className="font-headline">Recommended Exercises</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" style={{ whiteSpace: 'pre-wrap' }}>{analysisResult.recommendedExercises}</p>
              </CardContent>
            </Card>
          </>
        )}
        {!isLoading && !analysisResult && (
            <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-lg bg-card h-full">
                <CardTitle className="font-headline">Awaiting Analysis</CardTitle>
                <CardDescription>Your personalized recommendations will appear here.</CardDescription>
            </div>
        )}
      </div>
    </div>
  );
}
