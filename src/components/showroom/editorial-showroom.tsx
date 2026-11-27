"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState, type FormEvent } from "react";

import {
  ARCHITECTURE_SLIDES,
  CAPABILITY_CARDS,
  USE_CASE_CATEGORIES,
  USE_CASES,
  type UseCaseCategory,
} from "@/components/showroom/showroom-data";
import { cn } from "@/lib/utils";

type ExpertRoleOption =
  | "Software Dev"
  | "AI Engineer"
  | "UI/UX Design"
  | "Digital Marketing"
  | "Business Consulting"
  | "HR"
  | "Accounting"
  | "IT Specialist";

const ROLE_OPTIONS: ExpertRoleOption[] = [
  "Software Dev",
  "AI Engineer",
  "UI/UX Design",
  "Digital Marketing",
  "Business Consulting",
  "HR",
  "Accounting",
  "IT Specialist",
];

const SECTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialShowroom({
  showFooter = true,
}: {
  showFooter?: boolean;
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [expandedCapability, setExpandedCapability] = useState<string | null>(
    null,
  );
  const [activeCategory, setActiveCategory] = useState<UseCaseCategory>("ALL");
  const [expandedUseCase, setExpandedUseCase] = useState<string | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] =
    useState<ExpertRoleOption>("AI Engineer");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeSlide = ARCHITECTURE_SLIDES[activeSlideIndex];
  const filteredUseCases =
    activeCategory === "ALL"
      ? USE_CASES
      : USE_CASES.filter((item) => item.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@mawentra.ai");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setFormError("ENTER YOUR NAME TO START MATCHING.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("ENTER A VALID WORK EMAIL ADDRESS.");
      return;
    }

    setFormError(null);
    const code = selectedRole.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
    setSubmittedRef(`MW-${code}-2026`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-30 w-full bg-white font-[family-name:var(--font-ui)] text-black">
        {/* TOP-ARC INVERTED PLATFORM WORKFLOW */}
        <section
          id="architecture"
          className="relative z-30 w-full rounded-t-[64px] bg-black px-6 py-20 text-white"
        >
          <div className="mx-auto max-w-[1200px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
              className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                  MAWENTRA · {activeSlide.code}
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-ui)] text-[32px] font-[450] uppercase leading-[1.1] tracking-[-0.02em] text-white md:text-[40px]">
                  FIND • HIRE • COLLABORATE
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Mawentra workflow stages"
                className="flex flex-wrap gap-2"
              >
                {ARCHITECTURE_SLIDES.map((slide, idx) => {
                  const isSelected = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={cn(
                        "cursor-pointer rounded-[64px] px-4 py-2 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] transition-colors",
                        isSelected
                          ? "bg-white text-black"
                          : "bg-[#2f2f2f] text-white hover:bg-[#444444]",
                      )}
                    >
                      0{idx + 1} / {slide.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: SECTION_EASE }}
                className="mt-8 grid grid-cols-1 gap-6 rounded-[32px] bg-[#2f2f2f] p-6 md:grid-cols-12 md:p-8"
              >
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block size-2 rounded-full bg-white" />
                      <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-white">
                        ACTIVE STAGE · {activeSlide.label}
                      </span>
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-[48px] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-white">
                      {activeSlide.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-[16px] leading-[1.25] text-[#e5e5e5]">
                      {activeSlide.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeSlide.systems.map((sys) => (
                      <span
                        key={sys}
                        className="rounded-[64px] bg-black px-3 py-1 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-white"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[24px] bg-black p-6 md:col-span-5">
                  <div className="flex items-baseline justify-between border-b border-[#2f2f2f] pb-4">
                    <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                      {activeSlide.metricLabel}
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-[48px] font-bold leading-[0.9] tracking-[-0.03em] text-white">
                      {activeSlide.metricValue}
                    </span>
                  </div>

                  <ol className="mt-4 space-y-3">
                    {activeSlide.steps.map((step, stepIdx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-[14px] leading-[1.3] tracking-[-0.011em] text-[#e5e5e5]"
                      >
                        <span className="mt-0.5 font-[family-name:var(--font-code)] text-[12px] text-white">
                          0{stepIdx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CAPABILITY_CARDS.map((card, idx) => {
                const isExpanded = expandedCapability === card.id;
                return (
                  <motion.article
                    key={card.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: SECTION_EASE,
                    }}
                    className="flex flex-col justify-between rounded-[24px] bg-white p-6 text-black"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                          {card.index}
                        </span>
                        <span className="rounded-[64px] bg-black px-3 py-1 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-white">
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[28px] font-medium uppercase leading-[1.3] tracking-[-0.03em] text-black">
                        {card.title}
                      </h3>

                      <p className="mt-3 text-[16px] leading-[1.25] text-[#444444]">
                        {card.summary}
                      </p>

                      {isExpanded && (
                        <p className="mt-4 rounded-[16px] bg-[#f3f3f3] p-4 text-[14px] leading-[1.3] tracking-[-0.011em] text-black">
                          {card.details}
                        </p>
                      )}
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCapability(isExpanded ? null : card.id)
                        }
                        aria-expanded={isExpanded}
                        className="cursor-pointer rounded-[4px] text-[16px] font-medium leading-[1.25] text-black underline-offset-4 hover:underline"
                      >
                        {isExpanded ? "Less details" : "More details"}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERT MARKETPLACE CATEGORIES */}
        <section id="use-cases" className="w-full bg-white px-6 py-20">
          <div className="mx-auto max-w-[1200px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: SECTION_EASE }}
              className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
            >
              <div>
                <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#444444]">
                  [CONSULTANT MARKETPLACE]
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-[48px] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-black md:text-[80px]">
                  EXPERT CATEGORIES
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {USE_CASE_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        "cursor-pointer rounded-[64px] px-4 py-2 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] transition-colors",
                        isActive
                          ? "bg-black text-white"
                          : "bg-[#f3f3f3] text-[#444444] hover:bg-[#e5e5e5] hover:text-black",
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredUseCases.map((item, idx) => {
                const isExpanded = expandedUseCase === item.id;
                const isInverted = Boolean(item.inverted);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.04,
                      ease: SECTION_EASE,
                    }}
                    className={cn(
                      "flex flex-col justify-between p-6",
                      isInverted
                        ? "rounded-[32px] bg-black text-white"
                        : "rounded-[24px] border border-[#e5e5e5] bg-[#f3f3f3] text-black",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                          {item.index}
                        </span>
                        <span
                          className={cn(
                            "rounded-[64px] px-2.5 py-1 font-[family-name:var(--font-code)] text-[11px] leading-[1.2] tracking-[-0.03em]",
                            isInverted
                              ? "bg-white text-black"
                              : "bg-black text-white",
                          )}
                        >
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[24px] font-medium uppercase leading-[1.2] tracking-[-0.03em]">
                        {item.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-3 text-[15px] leading-[1.35]",
                          isInverted ? "text-[#e5e5e5]" : "text-[#444444]",
                        )}
                      >
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <p
                          className={cn(
                            "mt-4 rounded-[16px] p-4 text-[14px] leading-[1.3] tracking-[-0.011em]",
                            isInverted
                              ? "bg-[#2f2f2f] text-white"
                              : "bg-white text-black",
                          )}
                        >
                          {item.details}
                        </p>
                      )}
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedUseCase(isExpanded ? null : item.id)
                        }
                        aria-expanded={isExpanded}
                        className={cn(
                          "cursor-pointer rounded-[4px] text-[15px] font-medium leading-[1.25] underline-offset-4 hover:underline",
                          isInverted ? "text-white" : "text-black",
                        )}
                      >
                        {isExpanded ? "Hide details" : "More details"}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PLATFORM MISSION & EXPERT MATCHING INQUIRY */}
        <section id="contact" className="w-full bg-white px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: SECTION_EASE }}
            className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between rounded-[32px] border border-[#e5e5e5] bg-[#f3f3f3] p-8 lg:col-span-5">
              <div>
                <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                  [MAWENTRA PURPOSE]
                </span>
                <h2 className="mt-4 text-[32px] font-[450] uppercase leading-[1.1] tracking-[-0.02em] text-black md:text-[40px]">
                  SMARTER, FASTER, RELIABLE HIRING
                </h2>
                <p className="mt-4 text-[16px] leading-[1.35] text-[#444444]">
                  Mawentra connects businesses with skilled professionals and
                  independent experts — helping you discover talent, compare
                  experience, schedule interviews, and manage contracts and
                  payments in one AI-powered marketplace.
                </p>
              </div>

              <div className="mt-8 border-t border-[#c6c6c6] pt-6">
                <p className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#444444]">
                  TALENT CONCIERGE DESK
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer rounded-[4px] bg-black px-2.5 py-1 font-[family-name:var(--font-code)] text-[12px] font-medium leading-[1.3] tracking-[-0.03em] text-white transition-colors hover:bg-[#2f2f2f]"
                  >
                    hello@mawentra.ai
                  </button>
                  <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                    {copiedEmail ? "COPIED TO CLIPBOARD" : "CLICK TO COPY"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-black p-8 text-white lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                  FIND • HIRE • COLLABORATE
                </span>
                <span className="rounded-[64px] bg-white px-3 py-1 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-black">
                  AI MATCHING
                </span>
              </div>

              {submittedRef ? (
                <div className="mt-8 rounded-[24px] bg-[#2f2f2f] p-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-block size-2.5 bg-white" />
                    <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-white">
                      MATCH BRIEF LOGGED · {submittedRef}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-[48px] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-white">
                    SHORTLIST INITIATED
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.25] text-[#e5e5e5]">
                    Preparing vetted <span className="font-medium text-white underline">{selectedRole}</span>{" "}
                    matches for <span className="font-medium text-white">{name}</span> ({email}).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName("");
                      setEmail("");
                    }}
                    className="mt-6 cursor-pointer rounded-[4px] border-[1.5px] border-[#979797] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:border-white"
                  >
                    Request another expert
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                        YOUR NAME
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-2 w-full rounded-[8px] border border-[#444444] bg-[#2f2f2f] px-4 py-3 text-[16px] text-white placeholder:text-[#979797] focus:border-white focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                        WORK EMAIL
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-[8px] border border-[#444444] bg-[#2f2f2f] px-4 py-3 text-[16px] text-white placeholder:text-[#979797] focus:border-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="block font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                      EXPERT CATEGORY
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ROLE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedRole(option)}
                          className={cn(
                            "cursor-pointer rounded-[64px] px-3.5 py-2 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] transition-colors",
                            selectedRole === option
                              ? "bg-white text-black"
                              : "bg-[#2f2f2f] text-white hover:bg-[#444444]",
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {formError && (
                    <p className="inline-block rounded-[4px] bg-white px-2.5 py-1 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-black">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="cursor-pointer rounded-[8px] bg-white px-6 py-4 text-[16px] font-medium leading-[1.25] text-black transition-colors hover:bg-[#e5e5e5]"
                    >
                      Find experts
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </section>

        {showFooter && <ShowroomFooter />}
      </div>
    </MotionConfig>
  );
}

export function ShowroomFooter() {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="w-full rounded-t-[48px] bg-black px-6 py-12 font-[family-name:var(--font-ui)] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block size-2 bg-white" />
              <span className="font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
                MAWENTRA · FIND • HIRE • COLLABORATE
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-[48px] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-white">
              MAWENTRA
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-4 font-[family-name:var(--font-code)] text-[12px] leading-[1.3] tracking-[-0.03em] text-[#979797]">
              <button
                type="button"
                onClick={() => scrollToId("crowd")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                CROWD
              </button>
              <button
                type="button"
                onClick={() => scrollToId("globe")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                GLOBE
              </button>
              <button
                type="button"
                onClick={() => scrollToId("architecture")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                PLATFORM
              </button>
              <button
                type="button"
                onClick={() => scrollToId("use-cases")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                EXPERTS
              </button>
              <button
                type="button"
                onClick={() => scrollToId("world-map")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                MAP
              </button>
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="cursor-pointer rounded-[4px] bg-white px-2.5 py-1 text-black transition-opacity hover:opacity-85"
              >
                HIRE
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mawentra on X"
                className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mawentra on LinkedIn"
                className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mawentra on GitHub"
                className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mawentra on Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-[family-name:var(--font-code)] text-[11px] uppercase tracking-[0.06em] text-[#979797] sm:flex-row sm:items-center">
          <span>© 2026 MAWENTRA. AI-POWERED CONSULTANT MARKETPLACE.</span>
          <span>FIND • HIRE • COLLABORATE</span>
        </div>
      </div>
    </footer>
  );
}
