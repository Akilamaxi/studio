import { ScrollAnimator } from '@/components/scroll-animator';
import { Badge } from '@/components/ui/badge';
import { aboutTimeline } from '@/lib/data';
import { ShieldCheck, Star, Award } from 'lucide-react';

const trustBadges = [
  { icon: Award, text: 'Licensed Agency' },
  { icon: Star, text: 'Verified Reviews' },
  { icon: ShieldCheck, text: 'Secure Payments' },
];

export default function About() {
  return (
    <section id="about" className="bg-card">
      <div className="container mx-auto">
        <ScrollAnimator>
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-4">Our Story</h2>
          <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
            From humble beginnings to a world of adventure, our passion for travel has been the driving force behind every journey we craft.
          </p>
        </ScrollAnimator>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollAnimator className="space-y-6">
            <div>
              <h3 className="text-2xl font-headline mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To create unforgettable travel experiences that combine luxury, adventure, and authenticity. We believe travel should be seamless, personal, and transformative. Our commitment is to our clients, ensuring every detail is perfect and every moment is memorable.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-headline mb-4">Building Trust, One Journey at a Time</h3>
              <div className="flex flex-wrap gap-4">
                {trustBadges.map((badge, index) => (
                  <Badge key={index} variant="secondary" className="p-3 text-sm">
                    <badge.icon className="h-5 w-5 mr-2 text-accent" />
                    {badge.text}
                  </Badge>
                ))}
              </div>
            </div>
          </ScrollAnimator>

          <ScrollAnimator>
            <div className="relative">
              {/* Timeline */}
              <div className="border-l-2 border-primary/20 pl-8 space-y-12">
                {aboutTimeline.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[38px] top-1 h-4 w-4 rounded-full bg-accent border-4 border-card"></div>
                    <p className="text-sm font-semibold text-accent">{item.year}</p>
                    <h4 className="text-lg font-bold font-headline mt-1">{item.event}</h4>
                    <p className="text-muted-foreground mt-1 text-sm">{item.description}</p>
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
