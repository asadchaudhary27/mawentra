"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

export function HeroCrowdSection({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  const scale = useTransform(smoothProgress, [0, 1], [1, 0.92]);
  const y = useTransform(smoothProgress, [0, 1], [0, -56]);
  const opacity = useTransform(smoothProgress, [0, 0.75, 1], [1, 0.4, 0]);

  return (
    <section
      ref={sectionRef}
      id="crowd"
      className="relative h-dvh w-full overflow-hidden bg-white"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { scale, y, opacity }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
