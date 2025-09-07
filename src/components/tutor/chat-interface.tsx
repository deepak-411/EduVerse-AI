'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, User, Loader2, Send } from 'lucide-react';
import { getPersonalizedResponse } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

type LearningStyle = 'visual' | 'auditory' | 'kinesthetic';
type Message = {
  sender: 'user' | 'ai';
  text: string;
};

export function ChatInterface() {
  const [learningStyle, setLearningStyle] = useState<LearningStyle | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading || !learningStyle) return;

    const userMessage: Message = { sender: 'user', text: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const aiResponse = await getPersonalizedResponse({
      learningStyle,
      query: inputValue,
    });

    const aiMessage: Message = { sender: 'ai', text: aiResponse.response };
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };
  
  if (!learningStyle) {
    return (
      <div className="flex items-center justify-center flex-1">
        <Card className="w-full max-w-md">
          <CardContent className="p-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-center font-headline">Choose Your Learning Style</h2>
              <p className="text-center text-muted-foreground">Select how you prefer to learn to get a personalized experience.</p>
              <RadioGroup onValueChange={(value: LearningStyle) => setLearningStyle(value)} className="grid grid-cols-3 gap-4">
                <div>
                  <RadioGroupItem value="visual" id="visual" className="peer sr-only" />
                  <Label htmlFor="visual" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Visual
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="auditory" id="auditory" className="peer sr-only" />
                  <Label htmlFor="auditory" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Auditory
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="kinesthetic" id="kinesthetic" className="peer sr-only" />
                  <Label htmlFor="kinesthetic" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Kinesthetic
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Card className="flex flex-col flex-1 h-[calc(100vh-10rem)]">
        <CardContent className="flex flex-col flex-1 p-0">
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
               <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary text-primary-foreground">
                        <Bot className="w-6 h-6" />
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                        <p className="text-sm">Hello! I'm your AI Tutor. How can I help you today?</p>
                    </div>
                </div>
              {messages.map((message, index) => (
                <div key={index} className={cn("flex items-start gap-3", message.sender === 'user' && "justify-end")}>
                  {message.sender === 'ai' && (
                    <div className="p-2 rounded-full bg-primary text-primary-foreground">
                      <Bot className="w-6 h-6" />
                    </div>
                  )}
                  <div className={cn("p-3 rounded-lg max-w-sm", message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                    <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
                  </div>
                   {message.sender === 'user' && (
                    <div className="p-2 rounded-full bg-secondary text-secondary-foreground">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary text-primary-foreground">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="p-3 rounded-lg bg-muted">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading || !inputValue.trim()} size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </CardContent>
    </Card>
  );
}
