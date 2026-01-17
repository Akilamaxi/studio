import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollAnimator } from "@/components/scroll-animator";
import { highlights } from "@/lib/data";

export default function Highlights() {
  return (
    <section id="highlights" className="bg-secondary -mt-20 relative z-10 pb-24 pt-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <ScrollAnimator key={index} delay={`delay-${index * 100}`}>
              <Card className="text-center h-full hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                    <highlight.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-xl">{highlight.title}</CardTitle>
                  <CardDescription>{highlight.description}</CardDescription>
                </CardHeader>
              </Card>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}
