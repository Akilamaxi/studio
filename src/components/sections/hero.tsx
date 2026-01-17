import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { generateHeroSectionContent } from '@/ai/flows/hero-section-generator';

const agencyDetails = {
  agencyName: "VoyageWave",
  tagline: "Your adventure starts here.",
};

export default async function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const heroContent = await generateHeroSectionContent(agencyDetails);

  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover -z-10"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/40 -z-10"></div>
      
      <div className="container mx-auto px-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold mb-4 text-shadow-lg">
          {heroContent.headline}
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-shadow">
          {heroContent.subheadline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#packages">Explore Packages</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
              <MessageSquare className="mr-2 h-5 w-5"/> Chat on WhatsApp
            </a>
          </Button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-sm">Trusted by <span className="font-bold">10,000+</span> happy travelers</p>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
