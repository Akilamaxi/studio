"use client";

import { useRef, ReactNode } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

interface ScrollAnimatorProps {
  children: ReactNode;
  className?: string;
  delay?: string;
}

export function ScrollAnimator({ children, className, delay = 'delay-0' }: ScrollAnimatorProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'opacity-0 transform translate-y-5 transition-all duration-700 ease-out',
        inView && 'opacity-100 translate-y-0',
        delay,
        className
      )}
    >
      {children}
    </div>
  );
}
