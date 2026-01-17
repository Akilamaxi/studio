"use client";

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollAnimator } from '@/components/scroll-animator';
import { packages } from '@/lib/data';
import { getPackageRecommendations } from '@/lib/actions';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Sparkles, Bot, Loader2 } from 'lucide-react';

const categories = ['All', 'Adventure', 'Honeymoon', 'Family', 'Luxury'];

export default function FeaturedPackages() {
  const [filteredPackages, setFilteredPackages] = useState(packages);
  const [userInterests, setUserInterests] = useState('');
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const handleFilter = (category: string) => {
    if (category === 'All') {
      setFilteredPackages(packages);
    } else {
      setFilteredPackages(packages.filter((p) => p.category === category));
    }
  };

  const handleRecommendation = async () => {
    if (!userInterests) return;
    startTransition(async () => {
      const result = await getPackageRecommendations({ interests: userInterests });
      if (result.success && result.recommendations) {
        setRecommendations(result.recommendations);
      } else {
        setRecommendations(['Sorry, we couldn\'t get recommendations at this time.']);
      }
    });
  };

  return (
    <section id="packages" className="bg-background">
      <div className="container mx-auto">
        <ScrollAnimator>
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-4">Featured Packages</h2>
          <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
            Discover your next adventure with our handpicked selection of travel packages.
            Whether you seek thrills, romance, or relaxation, we have something for everyone.
          </p>
        </ScrollAnimator>

        <ScrollAnimator delay="delay-200">
          <Tabs defaultValue="All" className="w-full text-center mb-8">
            <TabsList>
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat} onClick={() => handleFilter(cat)}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden group flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={pkg.image.imageUrl}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={pkg.image.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors"></div>
                </div>
                <CardHeader>
                  <CardTitle className="font-headline">{pkg.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{pkg.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-bold text-primary">${pkg.price.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{pkg.duration}</p>
                  </div>
                  <Button variant="secondary">View Details</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </ScrollAnimator>

        <ScrollAnimator>
        <Card className="mt-20 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="text-accent" />
              Personalized Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-muted-foreground">
                Tell us what you love, and our AI travel expert will suggest the perfect packages for you!
                (e.g., "I love hiking, quiet beaches, and good food.")
             </p>
            <Textarea
              placeholder="Describe your dream vacation..."
              value={userInterests}
              onChange={(e) => setUserInterests(e.target.value)}
            />
            <Button onClick={handleRecommendation} disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
              Get AI Suggestions
            </Button>
            { (isPending || recommendations.length > 0) && (
              <Alert className="mt-4">
                <AlertTitle>AI Recommendations</AlertTitle>
                <AlertDescription>
                    {isPending ? <div className="text-muted-foreground">Thinking...</div> : (
                        <ul className="list-disc pl-5 space-y-1">
                            {recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                        </ul>
                    )}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
        </ScrollAnimator>
      </div>
    </section>
  );
}
