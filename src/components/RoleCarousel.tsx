"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ROLES = [
  "Web Designer.",
  "Frontend Developer.",
  "SEO Specialist.",
  "Social Media Creative.",
  "Digital Experience Builder.",
];

export function RoleCarousel() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  if (shouldReduceMotion) {
    return (
      <div className="h-9 flex items-center">
        <span className="font-serif italic text-2xl sm:text-3xl text-[var(--accent)]">
          {ROLES[index]}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative h-10 sm:h-11 overflow-hidden flex items-center"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-2xl sm:text-3xl lg:text-[2.1rem] text-[var(--accent)]"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
