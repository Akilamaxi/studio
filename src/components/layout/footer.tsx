import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Waves } from 'lucide-react';
import { socialLinks, navLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground" id="footer">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="#home" className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline text-primary">VoyageWave</span>
            </Link>
            <p className="text-sm">Your adventure starts here. Discover seamless travel with VoyageWave.</p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contact@voyagewave.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Travel Lane, Adventure City</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">Stay up to date with our latest tours and offers.</p>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input type="email" placeholder="Email" className="bg-background" />
              <Button type="submit">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} VoyageWave. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
