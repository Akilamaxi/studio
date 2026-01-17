"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

type AnimatedCounterProps = {
  end: number;
  duration?: number;
  isFloat?: boolean;
};

export function AnimatedCounter({ end, duration = 2000, isFloat = false }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (!inView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentVal = progress * end;

      if (isFloat) {
        setCount(parseFloat(currentVal.toFixed(1)));
      } else {
        setCount(Math.floor(currentVal));
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, end, duration, isFloat]);

  return <span ref={ref}>{count}</span>;
}
