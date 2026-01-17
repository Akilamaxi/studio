import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Compass, HeartHandshake, Hotel, MapPin, Send, Star, Users } from 'lucide-react';

const findImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Return a default placeholder if not found
    return { id: 'default', imageUrl: 'https://picsum.photos/seed/default/600/400', imageHint: 'placeholder', description: 'Default placeholder image' };
  }
  return image;
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Packages', href: '#packages' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const highlights = [
  {
    icon: Compass,
    title: 'Custom Tours',
    description: 'Craft your unique journey with our personalized travel plans.',
  },
  {
    icon: Award,
    title: 'Best Price',
    description: 'Enjoy luxury travel at unbeatable prices without compromise.',
  },
  {
    icon: HeartHandshake,
    title: '24/7 Support',
    description: 'Our team is here for you around the clock, anytime, anywhere.',
  },
  {
    icon: Hotel,
    title: 'Handpicked Hotels',
    description: 'Stay in the finest hotels, selected for their quality and comfort.',
  },
];

export const packages = [
  {
    id: 'pkg1',
    category: 'Luxury',
    title: 'Maldives Escape',
    duration: '5D4N',
    price: 2500,
    description: 'Indulge in overwater bungalows and turquoise lagoons.',
    image: findImage('package-maldives'),
  },
  {
    id: 'pkg2',
    category: 'Adventure',
    title: 'Sri Lanka Highlights',
    duration: '7D6N',
    price: 1800,
    description: 'Explore ancient ruins, lush tea plantations, and wildlife.',
    image: findImage('package-srilanka'),
  },
  {
    id: 'pkg3',
    category: 'Honeymoon',
    title: 'Romantic Paris',
    duration: '4D3N',
    price: 2200,
    description: 'Experience the city of love, from the Eiffel Tower to art museums.',
    image: findImage('package-paris'),
  },
  {
    id: 'pkg4',
    category: 'Family',
    title: 'Kyoto Cultural Tour',
    duration: '6D5N',
    price: 3000,
    description: 'Discover serene temples, beautiful gardens, and traditional arts.',
    image: findImage('package-kyoto'),
  },
  {
    id: 'pkg5',
    category: 'Luxury',
    title: 'Santorini Sunsets',
    duration: '5D4N',
    price: 2800,
    description: 'Witness breathtaking sunsets from the iconic blue-domed villages.',
    image: findImage('package-santorini'),
  },
  {
    id: 'pkg6',
    category: 'Adventure',
    title: 'Serengeti Safari',
    duration: '8D7N',
    price: 4500,
    description: 'Embark on a thrilling safari to see the Big Five in their habitat.',
    image: findImage('package-serengeti'),
  },
];

export const destinations = [
  {
    id: 'dest1',
    name: 'Bali, Indonesia',
    description: 'Island of Gods, offering vibrant culture and stunning beaches.',
    season: 'Apr - Oct',
    image: findImage('dest-bali'),
  },
  {
    id: 'dest2',
    name: 'Rome, Italy',
    description: 'Walk through history in the eternal city of ancient wonders.',
    season: 'Mar - Jun',
    image: findImage('dest-rome'),
  },
  {
    id: 'dest3',
    name: 'Dubai, UAE',
    description: 'A futuristic city of skyscrapers, luxury shopping, and desert adventures.',
    season: 'Nov - Mar',
    image: findImage('dest-dubai'),
  },
  {
    id: 'dest4',
    name: 'South Island, New Zealand',
    description: 'Dramatic landscapes, from fjords to mountains and glaciers.',
    season: 'Dec - Feb',
    image: findImage('dest-newzealand'),
  },
  {
    id: 'dest5',
    name: 'Machu Picchu, Peru',
    description: 'The mysterious Incan citadel set high in the Andes Mountains.',
    season: 'Apr - Oct',
    image: findImage('dest-peru'),
  },
  {
    id: 'dest6',
    name: 'Iceland',
    description: 'Land of Fire and Ice, home to glaciers and the Northern Lights.',
    season: 'Sep - Mar',
    image: findImage('dest-iceland'),
  },
];

export const whyChooseUsStats = [
  { value: 120, label: 'Tours Completed', icon: MapPin },
  { value: 4.9, label: 'Star Rating', icon: Star, isFloat: true },
  { value: 15, label: 'Years of Experience', icon: Award },
  { value: 98, label: 'Happy Travelers', icon: Users, suffix: '%' },
];

export const testimonials = [
  {
    id: 't1',
    name: 'Alex Johnson',
    title: 'Seasoned Traveler',
    quote: "VoyageWave crafted the most seamless and luxurious trip to the Maldives. Every detail was perfect, from the resort to the excursions. It was truly a dream come true!",
    rating: 5,
    avatar: findImage('testimonial-avatar-1'),
  },
  {
    id: 't2',
    name: 'Samantha Lee',
    title: 'Honeymooner',
    quote: "Our honeymoon in Paris was magical, thanks to VoyageWave. They handled everything, allowing us to just enjoy the romance of the city. Highly recommended!",
    rating: 5,
    avatar: findImage('testimonial-avatar-2'),
  },
  {
    id: 't3',
    name: 'David & Emily Carter',
    title: 'Family Adventurers',
    quote: "The family safari in the Serengeti was an adventure of a lifetime. The guides were knowledgeable, and the accommodations were fantastic. The kids are still talking about it!",
    rating: 5,
    avatar: findImage('testimonial-avatar-3'),
  },
];

export const aboutTimeline = [
  { year: 2009, event: 'Founded', description: 'VoyageWave was born from a passion for exploration and luxury travel.' },
  { year: 2015, event: 'Growth', description: 'Expanded our destinations and team, becoming a leader in custom tours.' },
  { year: 2024, event: 'Today', description: 'Serving thousands of happy travelers with top-rated global experiences.' },
];

export const socialLinks = [
  { name: 'Facebook', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'LinkedIn', href: '#' },
];
