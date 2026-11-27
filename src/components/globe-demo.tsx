import { Globe } from "@/components/ui/globe";

export function GlobeDemo() {
  return (
    <div className="relative flex w-full max-w-lg items-center justify-center overflow-hidden rounded-lg border border-black/10 bg-white px-8 pb-48 pt-8 shadow-sm sm:px-24 md:px-40 md:pb-60 md:shadow-xl">
      <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300/80 bg-clip-text text-center text-6xl font-semibold leading-none text-transparent sm:text-8xl">
        Globe
      </span>
      <Globe className="top-28" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
    </div>
  );
}
