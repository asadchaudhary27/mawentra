"use client";
import WorldMap from "@/components/ui/world-map";
import { MotionConfig, motion } from "motion/react";

export function WorldMapDemo() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full bg-white px-6 pb-10 pt-14">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xl font-bold text-black md:text-4xl">
            Global{" "}
            <span className="text-neutral-400">
              {"Collaboration".split("").map((word, idx) => (
                <motion.span
                  key={idx}
                  className="inline-block"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </p>
          <p className="mx-auto max-w-2xl py-3 text-sm text-neutral-500 md:text-base">
            Find, evaluate, and hire independent experts across the globe —
            compare skills, schedule interviews, and manage contracts and
            payments in one AI-powered marketplace.
          </p>
        </div>
        <div className="mx-auto mt-2 max-w-5xl">
          <WorldMap
            dots={[
              {
                start: {
                  lat: 64.2008,
                  lng: -149.4937,
                }, // Alaska (Fairbanks)
                end: {
                  lat: 34.0522,
                  lng: -118.2437,
                }, // Los Angeles
              },
              {
                start: { lat: 64.2008, lng: -149.4937 }, // Alaska (Fairbanks)
                end: { lat: -15.7975, lng: -47.8919 }, // Brazil (Brasília)
              },
              {
                start: { lat: -15.7975, lng: -47.8919 }, // Brazil (Brasília)
                end: { lat: 38.7223, lng: -9.1393 }, // Lisbon
              },
              {
                start: { lat: 51.5074, lng: -0.1278 }, // London
                end: { lat: 28.6139, lng: 77.209 }, // New Delhi
              },
              {
                start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                end: { lat: 43.1332, lng: 131.9113 }, // Vladivostok
              },
              {
                start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
              },
            ]}
          />
        </div>
      </div>
    </MotionConfig>
  );
}

export default WorldMapDemo;
