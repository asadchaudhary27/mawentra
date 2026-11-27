"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type SectionId =
  | "crowd"
  | "globe"
  | "architecture"
  | "use-cases"
  | "contact"
  | "world-map";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "crowd", label: "Crowd" },
  { id: "globe", label: "Globe" },
  { id: "architecture", label: "Platform" },
  { id: "use-cases", label: "Experts" },
  { id: "contact", label: "Hire" },
  { id: "world-map", label: "Map" },
];

export function ScrollNavbar() {
  const [activeSection, setActiveSection] = useState<SectionId>("crowd");

  useEffect(() => {
    const updateOnScroll = () => {
      const threshold = window.innerHeight * 0.45;
      let current: SectionId = "crowd";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="pointer-events-auto fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex w-full max-w-2xl items-center justify-between gap-2 rounded-[48px] border border-black/10 bg-white/90 px-4 py-2 text-sm text-black backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => scrollToSection("crowd")}
          className="shrink-0 cursor-pointer font-semibold tracking-tight text-black transition-opacity hover:opacity-75"
        >
          Mawentra
        </button>

        <div className="flex flex-wrap items-center justify-end gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "cursor-pointer rounded-[48px] px-3 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-black text-white"
                    : "text-black/65 hover:bg-black/5 hover:text-black",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
