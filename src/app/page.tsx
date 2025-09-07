import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, User } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center p-4">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline text-primary">
          SMART INDIA AI AGENT HACKATHON - 2025
        </h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Welcome to our project for the hackathon.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-2">
        <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center gap-4">
             <Users className="w-8 h-8 text-primary" />
            <CardTitle className="font-headline">Team Name</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Deep 2.0</p>
          </CardContent>
        </Card>
        <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center gap-4">
            <User className="w-8 h-8 text-primary" />
            <CardTitle className="font-headline">Project Lead</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Deepak Kumar</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
