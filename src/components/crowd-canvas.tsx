"use client";

import { gsap } from "gsap";
import { MotionConfig, motion } from "motion/react";
import React, { useEffect, useRef } from "react";

interface CrowdCanvasProps {
  src: string;
  rows?: number;
  cols?: number;
  excludedIndices?: number[];
  replacementIndices?: Record<number, number>;
}

// 1-eyed cyclops (53, 84) and eyepatch (5, 7, 21, 61) sprites in all-peeps.png
const PEEPS_ONE_EYED_INDICES = [5, 7, 21, 53, 61, 84];

// Replace 3-eyed sprites (0, 58, 77, 89, 97) with 2-eyed counterparts
const PEEPS_THREE_EYED_REPLACEMENTS: Record<number, number> = {
  0: 42,
  58: 69,
  77: 39,
  89: 68,
  97: 99,
};

type Stage = {
  width: number;
  height: number;
};

type WalkProps = {
  startX: number;
  startY: number;
  endX: number;
};

type SpriteRect = [number, number, number, number];

type Peep = {
  image: HTMLImageElement;
  rect: SpriteRect;
  width: number;
  height: number;
  x: number;
  y: number;
  anchorY: number;
  scaleX: number;
  walk: gsap.core.Timeline | null;
  setRect: (rect: SpriteRect) => void;
  render: (ctx: CanvasRenderingContext2D) => void;
};

const CrowdCanvas = ({
  src,
  rows = 15,
  cols = 7,
  excludedIndices,
  replacementIndices,
}: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const config = {
      src,
      rows,
      cols,
    };
    const excludedSet = new Set(excludedIndices ?? []);

    // UTILS
    const randomRange = (min: number, max: number) =>
      min + Math.random() * (max - min);
    const randomIndex = <T,>(array: T[]) => randomRange(0, array.length) | 0;
    const removeFromArray = <T,>(array: T[], i: number): T =>
      array.splice(i, 1)[0];
    const removeItemFromArray = <T,>(array: T[], item: T): T | undefined => {
      const index = array.indexOf(item);
      if (index === -1) return undefined;
      return removeFromArray(array, index);
    };
    const removeRandomFromArray = <T,>(array: T[]): T =>
      removeFromArray(array, randomIndex(array));
    const getRandomFromArray = <T,>(array: T[]): T =>
      array[randomIndex(array) | 0];

    // TWEEN FACTORIES
    const resetPeep = ({
      stage,
      peep,
    }: {
      stage: Stage;
      peep: Peep;
    }): WalkProps => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const offsetY = 100 - 250 * gsap.parseEase("power2.in")(Math.random());
      const startY = stage.height - peep.height + offsetY;
      let startX: number;
      let endX: number;

      if (direction === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      return {
        startX,
        startY,
        endX,
      };
    };

    const normalWalk = ({
      peep,
      props,
    }: {
      peep: Peep;
      props: WalkProps;
    }) => {
      const { startY, endX } = props;
      const xDuration = 10;
      const yDuration = 0.25;

      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.5, 1.5));
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: "none",
        },
        0,
      );
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: xDuration / yDuration,
          yoyo: true,
          y: startY - 10,
        },
        0,
      );

      return tl;
    };

    const walks = [normalWalk];

    // FACTORY FUNCTIONS
    const createPeep = ({
      image,
      rect,
    }: {
      image: HTMLImageElement;
      rect: SpriteRect;
    }): Peep => {
      const peep: Peep = {
        image,
        rect: [0, 0, 0, 0],
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        setRect: (nextRect: SpriteRect) => {
          peep.rect = nextRect;
          peep.width = nextRect[2];
          peep.height = nextRect[3];
        },
        render: (context: CanvasRenderingContext2D) => {
          context.save();
          context.translate(peep.x, peep.y);
          context.scale(peep.scaleX, 1);
          context.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            peep.width,
            peep.height,
          );
          context.restore();
        },
      };

      peep.setRect(rect);
      return peep;
    };

    // MAIN
    const img = document.createElement("img");
    const stage: Stage = {
      width: 0,
      height: 0,
    };

    const allPeeps: Peep[] = [];
    const availablePeeps: Peep[] = [];
    const crowd: Peep[] = [];
    let isDisposed = false;
    let hasInitialized = false;

    const createPeeps = () => {
      const { rows: gridCols, cols: gridRows } = config;
      const { naturalWidth: width, naturalHeight: height } = img;
      const total = gridCols * gridRows;
      const rectWidth = width / gridCols;
      const rectHeight = height / gridRows;

      for (let i = 0; i < total; i++) {
        if (excludedSet.has(i)) continue;
        const spriteIndex = replacementIndices?.[i] ?? i;
        if (
          spriteIndex < 0 ||
          spriteIndex >= total ||
          excludedSet.has(spriteIndex)
        ) {
          continue;
        }

        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (spriteIndex % gridCols) * rectWidth,
              ((spriteIndex / gridCols) | 0) * rectHeight,
              rectWidth,
              rectHeight,
            ],
          }),
        );
      }
    };

    const removePeepFromCrowd = (peep: Peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const addPeepToCrowd = (): Peep => {
      const peep = removeRandomFromArray(availablePeeps);
      const walk = getRandomFromArray(walks)({
        peep,
        props: resetPeep({
          peep,
          stage,
        }),
      }).eventCallback("onComplete", () => {
        if (isDisposed) return;
        removePeepFromCrowd(peep);
        addPeepToCrowd();
      });

      peep.walk = walk;

      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);

      return peep;
    };

    const initCrowd = () => {
      while (availablePeeps.length) {
        addPeepToCrowd().walk?.progress(Math.random());
      }
    };

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      crowd.forEach((peep) => {
        peep.render(ctx);
      });

      ctx.restore();
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * dpr;
      canvas.height = stage.height * dpr;

      crowd.forEach((peep) => {
        peep.walk?.kill();
      });

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      initCrowd();
    };

    const init = () => {
      if (isDisposed || hasInitialized) return;
      hasInitialized = true;
      createPeeps();
      resize();
      gsap.ticker.add(render);
    };

    img.onload = init;
    img.src = config.src;
    if (img.complete && img.naturalWidth > 0) {
      init();
    }

    const handleResize = () => {
      if (!hasInitialized) return;
      resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isDisposed = true;
      img.onload = null;
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(render);
      crowd.forEach((peep) => {
        peep.walk?.kill();
      });
    };
  }, [src, rows, cols, excludedIndices, replacementIndices]);

  return (
    <canvas ref={canvasRef} className="absolute bottom-0 h-[90vh] w-full" />
  );
};

const Skiper39 = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-full w-full bg-white text-black">
        <div className="pointer-events-none relative z-10 flex w-full flex-col items-center bg-gradient-to-b from-white via-white/90 to-transparent px-4 pb-10 pt-22 text-center sm:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-w-2xl flex-col items-center"
          >
            <span className="font-[family-name:var(--font-code)] text-[11px] uppercase leading-[1.3] tracking-[0.2em] text-black/55">
              FIND · HIRE · COLLABORATE
            </span>

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[40px] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-black sm:text-[56px] md:text-[68px]">
              HIRE INDEPENDENT EXPERTS, FASTER.
            </h1>

            <p className="mt-3 max-w-md font-[family-name:var(--font-ui)] text-[14px] leading-[1.45] text-[#444444] sm:text-[16px]">
              AI-matched developers, designers, marketers, and business
              consultants — vetted and ready to work with your team.
            </p>

            <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="cursor-pointer rounded-full bg-black px-6 py-2.5 font-[family-name:var(--font-ui)] text-[14px] font-medium text-white transition-colors hover:bg-[#2f2f2f]"
              >
                Find an expert
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("use-cases")}
                className="cursor-pointer rounded-full border border-black/20 bg-white px-5 py-2.5 font-[family-name:var(--font-ui)] text-[14px] font-medium text-black transition-colors hover:border-black hover:bg-[#f3f3f3]"
              >
                Explore categories
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 h-full w-full">
          <CrowdCanvas
            src="/images/peeps/all-peeps.png"
            rows={15}
            cols={7}
            excludedIndices={PEEPS_ONE_EYED_INDICES}
            replacementIndices={PEEPS_THREE_EYED_REPLACEMENTS}
          />
        </div>
      </div>
    </MotionConfig>
  );
};

export { CrowdCanvas, Skiper39 };

/**
 * Skiper 39 Canvas_Landing_004 — React + Canvas
 * Inspired by and adapted from https://codepen.io/zadvorsky/pen/xxwbBQV
 * illustration by https://www.openpeeps.com/
 * We respect the original creators. This is an inspired rebuild with our own taste and does not claim any ownership.
 * These animations aren’t associated with the codepen.io . They’re independent recreations meant to study interaction design
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Feedback and contributions are welcome.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 * Twitter: https://x.com/Gur__vi
 */
