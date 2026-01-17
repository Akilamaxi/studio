import Image from 'next/image';
import { ScrollAnimator } from '@/components/scroll-animator';
import { AnimatedCounter } from '@/components/animated-counter';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { whyChooseUsStats } from '@/lib/data';
import { CheckCircle } from 'lucide-react';

const benefits = [
  'Personalized Itineraries',
  'Expert Local Guides',
  '24/7 Concierge Service',
  'Exclusive Access & Perks',
  'Sustainable & Responsible Travel',
];

export default function WhyChooseUs() {
  const illustration = PlaceHolderImages.find(p => p.id === 'why-choose-us-illustration');
  
  return (
    <section id="why-us" className="bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollAnimator>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline">Why Choose VoyageWave?</h2>
              <p className="text-muted-foreground">
                We are more than just a travel agency; we are your personal architects of adventure. Our expertise and dedication ensure your journey is nothing short of extraordinary.
              </p>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-3 text-accent" />
                    <span className="font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimator>
          
          <ScrollAnimator delay="delay-200">
            <div className="space-y-8">
              {illustration && (
                 <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                    <Image
                    src={illustration.imageUrl}
                    alt={illustration.description}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    data-ai-hint={illustration.imageHint}
                    />
                 </div>
              )}
              <div className="grid grid-cols-2 gap-6 text-center">
                {whyChooseUsStats.map((stat, index) => (
                  <div key={index} className="bg-card p-4 rounded-lg shadow-sm">
                    <stat.icon className="h-8 w-8 text-accent mx-auto mb-2"/>
                    <p className="text-3xl font-bold font-headline text-primary">
                      <AnimatedCounter end={stat.value} isFloat={stat.isFloat} />
                      {stat.suffix}
                    </p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
