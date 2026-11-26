"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface InteractivePortraitProps {
  priority?: boolean;
  sizes?: string;
}

export function InteractivePortrait({
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 33vw",
}: InteractivePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const translateX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const translateY = useTransform(smoothY, [-1, 1], [-10, 10]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.4)));
      const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.4)));

      mouseX.set(normX);
      mouseY.set(normY);
    };

    const handlePointerLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [shouldReduceMotion, mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      style={{ perspective: 900 }}
      className="relative aspect-[4/5] bg-[#0B0B0B] border border-[var(--border)] overflow-hidden rounded-sm"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                scale: 1.06,
              }
        }
        className="relative w-full h-full will-change-transform"
      >
        <Image
          src="/images/alan-portrait.jpg"
          alt="Alan Dsouza — Independent Web Designer & Digital Marketer"
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </motion.div>
    </div>
  );
}
