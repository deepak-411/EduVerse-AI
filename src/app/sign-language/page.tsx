import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";

export default function SignLanguagePage() {
  return (
    <div className="flex items-center justify-center">
      <Card className="max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Real-Time Sign Language Tutor</CardTitle>
          <CardDescription className="text-lg">
            Empowering differently-abled learners with an accessible, real-time sign-language-to-speech AI tutor.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative w-full h-64 overflow-hidden rounded-lg shadow-lg">
             <Image
                src="https://picsum.photos/800/400"
                alt="Person doing sign language"
                width={800}
                height={400}
                data-ai-hint="sign language hand"
                className="object-cover w-full h-full"
              />
          </div>
          <p className="text-muted-foreground">
            Our innovative AI model is designed to recognize and translate sign language in real time, providing a voice for those who communicate visually. This feature promotes inclusivity and breaks down communication barriers in education. While this feature is under development, we are excited about its potential to revolutionize learning for the deaf and hard-of-hearing community.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
