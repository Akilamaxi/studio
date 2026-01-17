"use client";

import { useState, useEffect } from "react";
import { Waves } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500",
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="relative flex items-center justify-center">
        <Waves className="h-16 w-16 text-primary" />
        <div className="absolute h-20 w-20 border-2 border-primary/20 rounded-full animate-ping"></div>
      </div>
      <p className="mt-4 text-lg font-semibold text-primary">VoyageWave</p>
    </div>
  );
}
