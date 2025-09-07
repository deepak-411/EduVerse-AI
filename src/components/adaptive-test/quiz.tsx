'use client';

import { useState } from 'react';
import { getAdaptiveTestQuestion, type AdaptiveTestOutput } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, PartyPopper, Check, X } from 'lucide-react';
import { Progress } from "@/components/ui/progress"


type QuizState = 'not_started' | 'topic_selection' | 'in_progress' | 'answer_submitted' | 'finished';

export function Quiz() {
  const [quizState, setQuizState] = useState<QuizState>('topic_selection');
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<AdaptiveTestOutput | null>(null);
  const [previousAnswers, setPreviousAnswers] = useState<boolean[]>([]);
  const [userAnswer, setUserAnswer] = useState('');

  const startQuiz = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    const firstQuestion = await getAdaptiveTestQuestion({ studentId: 'user123', topic });
    setCurrentQuestion(firstQuestion);
    setIsLoading(false);
    setQuizState('in_progress');
  };
  
  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!userAnswer.trim()) return;
    setQuizState('answer_submitted');
  };

  const handleCorrectnessReport = async (isCorrect: boolean) => {
    setIsLoading(true);
    const updatedAnswers = [...previousAnswers, isCorrect];
    setPreviousAnswers(updatedAnswers);
    
    if (updatedAnswers.length >= 10) {
      setQuizState('finished');
      setIsLoading(false);
      return;
    }
    
    const nextQuestion = await getAdaptiveTestQuestion({
      studentId: 'user123',
      topic,
      previousAnswers: updatedAnswers,
      currentQuestion: currentQuestion?.question,
    });
    
    setCurrentQuestion(nextQuestion);
    setUserAnswer('');
    setIsLoading(false);
    setQuizState('in_progress');
  };
  
  const resetQuiz = () => {
    setQuizState('topic_selection');
    setTopic('');
    setCurrentQuestion(null);
    setPreviousAnswers([]);
    setUserAnswer('');
  }

  if (quizState === 'topic_selection') {
    return (
      <Card className="max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Adaptive Test</CardTitle>
          <CardDescription>Enter a topic to start a test that adapts to your knowledge level.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Label htmlFor="topic">Topic</Label>
            <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g., Photosynthesis, JavaScript Promises" />
            <Button onClick={startQuiz} disabled={!topic.trim() || isLoading} className="w-full">
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Start Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  if (quizState === 'finished') {
    const score = previousAnswers.filter(Boolean).length;
    return (
      <Card className="max-w-lg mx-auto text-center">
        <CardHeader>
          <PartyPopper className="w-16 h-16 mx-auto text-primary" />
          <CardTitle className="font-headline">Test Complete!</CardTitle>
          <CardDescription>You've finished the adaptive test on "{topic}".</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-4xl font-bold">{score} / 10</p>
          <p className="text-muted-foreground">Correct Answers</p>
          <Button onClick={resetQuiz} className="w-full">Take Another Test</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Topic: {topic}</CardTitle>
        <div className="flex items-center gap-4 pt-2">
            <Progress value={previousAnswers.length * 10} className="w-full" />
            <span className="text-sm font-medium text-muted-foreground">{previousAnswers.length}/10</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {isLoading && quizState === 'in_progress' ? (
            <div className="flex justify-center items-center min-h-[200px]">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        ) : currentQuestion && (
            <div>
                <Label className="text-sm text-muted-foreground">Difficulty: {currentQuestion.difficulty}</Label>
                <p className="text-lg mt-2">{currentQuestion.question}</p>
            </div>
        )}

        {quizState === 'in_progress' && (
            <form onSubmit={handleAnswerSubmit} className="space-y-4">
                <Textarea 
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    rows={4}
                />
                <Button type="submit" className="w-full" disabled={!userAnswer.trim()}>Submit Answer</Button>
            </form>
        )}

        {quizState === 'answer_submitted' && (
            <div className="p-4 text-center border rounded-lg bg-muted/50 space-y-4">
                <p className="font-semibold">Did you get the answer right?</p>
                <div className="flex justify-center gap-4">
                    <Button onClick={() => handleCorrectnessReport(true)} disabled={isLoading} variant="outline" className="bg-green-100 dark:bg-green-900 border-green-500 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800">
                        <Check className="w-4 h-4 mr-2"/> Yes, I was correct
                    </Button>
                    <Button onClick={() => handleCorrectnessReport(false)} disabled={isLoading} variant="outline" className="bg-red-100 dark:bg-red-900 border-red-500 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800">
                        <X className="w-4 h-4 mr-2"/> No, I was wrong
                    </Button>
                </div>
                 {isLoading && <Loader2 className="w-6 h-6 mx-auto mt-4 animate-spin text-primary" />}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
