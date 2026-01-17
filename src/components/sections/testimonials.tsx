"use client";

import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollAnimator } from '@/components/scroll-animator';
import { testimonials } from '@/lib/data';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary">
      <div className="container mx-auto">
        <ScrollAnimator>
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-4">What Our Clients Say</h2>
          <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
            Don&apos;t just take our word for it. Here&apos;s what our happy travelers have to share about their unforgettable experiences with VoyageWave.
          </p>
        </ScrollAnimator>

        <ScrollAnimator delay="delay-200">
          <Carousel
            plugins={[
              Autoplay({
                delay: 5000,
                stopOnInteraction: true,
              }),
            ]}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="bg-background">
                      <CardContent className="p-8 text-center flex flex-col items-center">
                        <Avatar className="w-20 h-20 mb-4 border-4 border-accent">
                          <AvatarImage src={testimonial.avatar.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.avatar.imageHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="text-lg italic text-muted-foreground mb-4">&quot;{testimonial.quote}&quot;</p>
                        <div className="flex mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                        <h3 className="font-bold font-headline text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:inline-flex" />
            <CarouselNext className="hidden sm:inline-flex" />
          </Carousel>
        </ScrollAnimator>
      </div>
    </section>
  );
}
