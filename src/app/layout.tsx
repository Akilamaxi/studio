import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PageLoader } from '@/components/page-loader';
import { BackToTopButton } from '@/components/back-to-top-button';

export const metadata: Metadata = {
  title: 'VoyageWave',
  description: 'Your adventure starts here. Discover seamless travel with VoyageWave.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <PageLoader />
        {children}
        <Toaster />
        <BackToTopButton />
      </body>
    </html>
  );
}
