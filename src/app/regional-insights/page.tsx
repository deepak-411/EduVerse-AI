import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

export default function RegionalInsightsPage() {
  return (
    <div className="flex items-center justify-center">
      <Card className="max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Regional Educational Insights</CardTitle>
          <CardDescription className="text-lg">
            Leveraging government data to understand and address educational disparities across India.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative w-full h-64 overflow-hidden rounded-lg shadow-lg">
             <Image
                src="https://picsum.photos/800/400"
                alt="Map of India showing data points"
                width={800}
                height={400}
                data-ai-hint="India map data"
                className="object-cover w-full h-full"
              />
          </div>
          <p className="text-muted-foreground">
            Powered by the <span className="font-semibold text-foreground">Unified District Information System for Education (UDISE)</span>, this tool provides powerful insights into the state of education at a granular level. We analyze data on infrastructure, enrollment rates, teacher-student ratios, and more to identify areas for improvement and guide resource allocation. This helps in creating targeted learning interventions and promoting educational equity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <Card>
                <CardHeader>
                    <CardTitle>95%</CardTitle>
                    <CardDescription>National Literacy Rate (Projected)</CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>25:1</CardTitle>
                    <CardDescription>Average Student-Teacher Ratio</CardDescription>
                </CardHeader>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>88%</CardTitle>
                    <CardDescription>Schools with Digital Infrastructure</CardDescription>
                </CardHeader>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
