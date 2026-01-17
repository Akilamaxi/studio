import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Highlights from '@/components/sections/highlights';
import FeaturedPackages from '@/components/sections/featured-packages';
import TopDestinations from '@/components/sections/destinations';
import WhyChooseUs from '@/components/sections/why-choose-us';
import Testimonials from '@/components/sections/testimonials';
import About from '@/components/sections/about';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Highlights />
        <FeaturedPackages />
        <TopDestinations />
        <WhyChooseUs />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
