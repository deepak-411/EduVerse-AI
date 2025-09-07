import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BotMessageSquare, Target, FileQuestion, Hand, Map } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  cta: string;
};

const features: Feature[] = [
  {
    icon: BotMessageSquare,
    title: "Personalized AI Tutor",
    description: "Get lessons adapted to your unique learning style—visual, auditory, or kinesthetic.",
    link: "/tutor",
    cta: "Start Learning",
  },
  {
    icon: Target,
    title: "Skill-Gap Analysis",
    description: "Align your skills with industry demands and get recommendations to bridge the gap.",
    link: "/skill-gap",
    cta: "Analyze Skills",
  },
  {
    icon: FileQuestion,
    title: "Adaptive Testing",
    description: "Take tests that dynamically adjust in difficulty based on your performance.",
    link: "/adaptive-test",
    cta: "Take a Test",
  },
  {
    icon: Hand,
    title: "Sign Language Tutor",
    description: "An accessible real-time sign-language-to-speech AI tutor for inclusive learning.",
    link: "/sign-language",
    cta: "Explore Accessibility",
  },
  {
    icon: Map,
    title: "Regional Insights",
    description: "Discover educational insights and resource distribution powered by UDISE data.",
    link: "/regional-insights",
    cta: "View Insights",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Welcome to EduVerse AI
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
          Your personal AI-powered learning ecosystem. Explore features designed to adapt to your needs, bridge skill gaps, and make learning more accessible.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col justify-between transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <div className="flex items-center gap-4">
                <feature.icon className="w-8 h-8 text-primary" />
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <CardDescription>{feature.description}</CardDescription>
              <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                <Link href={feature.link}>
                  {feature.cta} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
