"use client";

import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ScrollAnimator } from '@/components/scroll-animator';
import { destinations } from '@/lib/data';
import { CalendarDays } from 'lucide-react';

export default function TopDestinations() {
  return (
    <section id="destinations" className="bg-secondary">
      <div className="container mx-auto">
        <ScrollAnimator>
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-4">Top Destinations</h2>
          <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
            Explore our curated list of the world&apos;s most breathtaking destinations. Each one offers a unique story and an unforgettable adventure waiting for you.
          </p>
        </ScrollAnimator>

        <ScrollAnimator delay="delay-200">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {destinations.map((dest, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden group">
                      <CardContent className="p-0">
                        <div className="aspect-[4/5] relative">
                           <Image
                            src={dest.image.imageUrl}
                            alt={dest.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={dest.image.imageHint}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-0 left-0 p-6">
                            <h3 className="text-2xl font-headline text-white">{dest.name}</h3>
                          </div>
                        </div>
                        <div className="p-6">
                          <p className="text-sm text-muted-foreground mb-4 h-10">{dest.description}</p>
                          <div className="flex items-center text-sm text-accent font-semibold">
                            <CalendarDays className="h-4 w-4 mr-2" />
                            Best Season: {dest.season}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2" />
          </Carousel>
        </ScrollAnimator>
      </div>
    </section>
  );
}
