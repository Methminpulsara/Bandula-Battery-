"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade-up" | "image-clip" | "slide-left" | "slide-right";

const VARIANT_CLASSES: Record<RevealVariant, string> = {
  "fade-up": "reveal-fade-up",
  "image-clip": "reveal-image-clip",
  "slide-left": "reveal-slide-left",
  "slide-right": "reveal-slide-right",
};

export default function Reveal({
  children,
  className,
  delayMs = 0,
  variant = "fade-up",
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.06 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        "reveal-base",
        VARIANT_CLASSES[variant],
        visible && "is-visible",
        className
      )}
    >
      {children}
    </div>
  );
}
