"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Globe } from "@/components/ui/globe";

type PartnerItem = {
  name: string;
  symbol: "grid" | "ring" | "stack" | "prism" | "node" | "axis";
};

const TRUSTED_PARTNERS: PartnerItem[] = [
  { name: "KINETIC LABS", symbol: "prism" },
  { name: "NORTHSTAR", symbol: "ring" },
  { name: "VECTRA SYSTEMS", symbol: "grid" },
  { name: "MONOLITH HQ", symbol: "stack" },
  { name: "AXION CLOUD", symbol: "node" },
  { name: "ORBITAL OPS", symbol: "axis" },
];

function PartnerGlyph({ symbol }: { symbol: PartnerItem["symbol"] }) {
  switch (symbol) {
    case "prism":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <path
            d="M10 2L18 16H2L10 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="10" cy="11.5" r="2" fill="currentColor" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <circle
            cx="10"
            cy="10"
            r="7"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="10" cy="10" r="2.5" fill="currentColor" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <rect x="3" y="3" width="6" height="6" fill="currentColor" />
          <rect
            x="11"
            y="3"
            width="6"
            height="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="3"
            y="11"
            width="6"
            height="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="11" y="11" width="6" height="6" fill="currentColor" />
        </svg>
      );
    case "stack":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <path
            d="M3 6H17M3 10H17M3 14H17"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <circle cx="5" cy="10" r="2.5" fill="currentColor" />
          <circle cx="15" cy="5" r="2.5" fill="currentColor" />
          <circle cx="15" cy="15" r="2.5" fill="currentColor" />
          <path
            d="M7.2 9L12.8 6M7.2 11L12.8 14"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "axis":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
          <path d="M10 2V18M2 10H18" stroke="currentColor" strokeWidth="1.6" />
          <rect x="7" y="7" width="6" height="6" fill="currentColor" />
        </svg>
      );
  }
}

export function GlobeZoomSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isZooming, setIsZooming] = useState(false);
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });

  useEffect(() => {
    const syncViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const restWidth = Math.min(Math.round(viewport.width * 0.92), 512);
  const restHeight = Math.min(Math.round(viewport.height * 0.52), 384);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const zoomed = latest >= 0.44;
    if (zoomed !== isZooming) {
      setIsZooming(zoomed);
    }
  });

  // Consistent numeric pixel interpolation avoids mixed CSS unit snaps
  const cardWidth = useTransform(
    smoothProgress,
    [0, 0.36, 0.44, 0.88, 1],
    [restWidth, restWidth, restWidth, viewport.width, viewport.width],
  );
  const cardHeight = useTransform(
    smoothProgress,
    [0, 0.36, 0.44, 0.88, 1],
    [restHeight, restHeight, restHeight, viewport.height, viewport.height],
  );
  const cardRadius = useTransform(
    smoothProgress,
    [0, 0.44, 0.85, 1],
    [16, 16, 0, 0],
  );
  const cardBorderColor = useTransform(
    smoothProgress,
    [0.44, 0.65],
    ["rgba(0, 0, 0, 0.1)", "rgba(0, 0, 0, 0)"],
  );
  const cardPaddingTop = useTransform(
    smoothProgress,
    [0.44, 0.85],
    [32, 88],
  );
  const cardY = useTransform(smoothProgress, [0, 0.36, 1], [32, 0, 0]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.2, 1], [0.35, 1, 1]);

  const globeScale = useTransform(
    smoothProgress,
    [0, 0.44, 0.9, 1],
    [0.95, 1, 1.55, 1.6],
  );

  const partnersOpacity = useTransform(
    smoothProgress,
    [0, 0.28, 0.56, 0.78],
    [0.4, 1, 1, 0.2],
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={containerRef}
        id="globe"
        className={
          shouldReduceMotion
            ? "relative min-h-dvh w-full bg-white"
            : "relative h-[240vh] w-full bg-white"
        }
      >
        <div className="sticky top-0 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-white">
          {/* BACKGROUND LAYER (z-0): OUR TRUSTED PARTNERS MOVEABLE LOGOS */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: partnersOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-8 z-0 mx-auto w-full max-w-6xl overflow-hidden px-4"
          >
            <p className="mb-3 text-center font-[family-name:var(--font-code)] text-[11px] uppercase tracking-[0.2em] text-black/50">
              OUR TRUSTED PARTNERS
            </p>
            <div className="relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
              <motion.div
                animate={
                  shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }
                }
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex shrink-0 items-center gap-10 pr-10"
              >
                {[...TRUSTED_PARTNERS, ...TRUSTED_PARTNERS].map(
                  (partner, idx) => (
                    <div
                      key={`${partner.name}-${idx}`}
                      className="flex shrink-0 items-center gap-2.5 rounded-[64px] border border-black/10 bg-[#f3f3f3] px-4 py-2 text-black"
                    >
                      <PartnerGlyph symbol={partner.symbol} />
                      <span className="whitespace-nowrap font-[family-name:var(--font-code)] text-[12px] font-medium tracking-[0.06em]">
                        {partner.name}
                      </span>
                    </div>
                  ),
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* FOREGROUND LAYER (z-20): GLOBE CARD EXPANDING TO FULL VIEWPORT OVER PARTNERS */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    width: cardWidth,
                    maxWidth: "none",
                    height: cardHeight,
                    borderRadius: cardRadius,
                    paddingTop: cardPaddingTop,
                    y: cardY,
                    opacity: cardOpacity,
                    borderColor: cardBorderColor,
                  }
            }
            className="relative z-20 flex w-full max-w-lg flex-col items-center justify-start overflow-hidden rounded-2xl border border-black/10 bg-white pt-8 shadow-sm md:shadow-xl"
          >
            {/* Morphing Header inside Globe: MAWENTRA -> VETTED EXPERTS WORLDWIDE */}
            <div className="pointer-events-none relative z-30 flex min-h-[104px] flex-col items-center justify-center px-6 text-center">
              <AnimatePresence mode="wait">
                {!isZooming ? (
                  <motion.div
                    key="mawentra-title"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span className="bg-gradient-to-b from-black to-neutral-400 bg-clip-text font-[family-name:var(--font-display)] text-6xl font-bold uppercase leading-[0.9] tracking-[-0.03em] text-transparent sm:text-7xl">
                      MAWENTRA
                    </span>
                    <span className="mt-2 font-[family-name:var(--font-code)] text-[11px] uppercase tracking-[0.16em] text-black/55">
                      GLOBAL EXPERT NETWORK
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="network-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span className="bg-gradient-to-b from-black to-neutral-500 bg-clip-text font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.92] tracking-[-0.03em] text-transparent sm:text-6xl md:text-7xl">
                      VETTED EXPERTS WORLDWIDE
                    </span>
                    <span className="mt-2.5 max-w-md font-[family-name:var(--font-ui)] text-[14px] font-medium text-[#444444] sm:text-[15px]">
                      Real-time matching across engineering, AI, design,
                      marketing, consulting &amp; finance.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div
              style={shouldReduceMotion ? undefined : { scale: globeScale }}
              className="relative mt-2 aspect-square w-full max-w-[540px] shrink-0"
            >
              <Globe className="inset-0 max-w-full" />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.16),rgba(255,255,255,0))]" />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
