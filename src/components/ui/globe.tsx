"use client";

import createGlobe, { type Arc, type COBEOptions, type Marker } from "cobe";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type LatLng = [number, number];
type Vec3 = [number, number, number];

type RelayHop = {
  from: LatLng;
  to: LatLng;
  vFrom: Vec3;
  vTo: Vec3;
  omega: number;
  sinOmega: number;
};

type RelayChain = {
  hops: RelayHop[];
  offset: number;
  speed: number;
};

const BLACK_COLOR: Vec3 = [0, 0, 0];

function toCartesian([lat, lng]: LatLng): Vec3 {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lng * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  return [
    cosPhi * Math.cos(lambda),
    Math.sin(phi),
    cosPhi * Math.sin(lambda),
  ];
}

function toLatLng([x, y, z]: Vec3): LatLng {
  const clampedY = Math.max(-1, Math.min(1, y));
  return [
    (Math.asin(clampedY) * 180) / Math.PI,
    (Math.atan2(z, x) * 180) / Math.PI,
  ];
}

function makeChain(cities: LatLng[], offset: number, speed: number): RelayChain {
  const hops: RelayHop[] = [];
  for (let i = 0; i < cities.length - 1; i++) {
    const from = cities[i];
    const to = cities[i + 1];
    const vFrom = toCartesian(from);
    const vTo = toCartesian(to);
    const dot = Math.max(
      -1,
      Math.min(1, vFrom[0] * vTo[0] + vFrom[1] * vTo[1] + vFrom[2] * vTo[2]),
    );
    const omega = Math.acos(dot);
    hops.push({
      from,
      to,
      vFrom,
      vTo,
      omega,
      sinOmega: Math.sin(omega),
    });
  }
  return { hops, offset, speed };
}

// Keep every hop short-to-medium (<= ~45deg) so the quadratic Bezier curve stays
// strictly above the 0.8 sphere surface and never sinks inward or detaches.
const RELAY_CHAINS: RelayChain[] = [
  makeChain(
    [
      [37.7749, -122.4194], // San Francisco
      [39.7392, -104.9903], // Denver
      [41.8781, -87.6298], // Chicago
      [40.7128, -74.006], // New York
      [45.5017, -73.5673], // Montreal
      [53.3498, -6.2603], // Dublin
      [51.5074, -0.1278], // London
      [50.1109, 8.6821], // Frankfurt
    ],
    0.0,
    0.58,
  ),
  makeChain(
    [
      [51.5074, -0.1278], // London
      [48.8566, 2.3522], // Paris
      [47.3769, 8.5417], // Zurich
      [41.9028, 12.4964], // Rome
      [41.0082, 28.9784], // Istanbul
      [30.0444, 31.2357], // Cairo
      [24.7136, 46.6753], // Riyadh
      [25.2048, 55.2708], // Dubai
    ],
    1.2,
    0.56,
  ),
  makeChain(
    [
      [25.2048, 55.2708], // Dubai
      [24.8607, 67.0011], // Karachi
      [28.6139, 77.209], // New Delhi
      [19.076, 72.8777], // Mumbai
      [12.9716, 77.5946], // Bengaluru
      [23.8103, 90.4125], // Dhaka
      [13.7563, 100.5018], // Bangkok
      [1.3521, 103.8198], // Singapore
    ],
    2.4,
    0.6,
  ),
  makeChain(
    [
      [1.3521, 103.8198], // Singapore
      [14.5995, 120.9842], // Manila
      [22.3193, 114.1694], // Hong Kong
      [31.2304, 121.4737], // Shanghai
      [37.5665, 126.978], // Seoul
      [35.6762, 139.6503], // Tokyo
      [25.033, 121.5654], // Taipei
      [-6.2088, 106.8456], // Jakarta
    ],
    0.7,
    0.55,
  ),
  makeChain(
    [
      [34.0522, -118.2437], // Los Angeles
      [32.7767, -96.797], // Dallas
      [25.7617, -80.1918], // Miami
      [19.4326, -99.1332], // Mexico City
      [4.711, -74.0721], // Bogota
      [-12.0464, -77.0428], // Lima
      [-23.5505, -46.6333], // Sao Paulo
      [-34.6037, -58.3816], // Buenos Aires
    ],
    3.1,
    0.54,
  ),
  makeChain(
    [
      [38.7223, -9.1393], // Lisbon
      [40.4168, -3.7038], // Madrid
      [33.5731, -7.5898], // Casablanca
      [6.5244, 3.3792], // Lagos
      [-1.2921, 36.8219], // Nairobi
      [-26.2041, 28.0473], // Johannesburg
      [30.0444, 31.2357], // Cairo
      [32.0853, 34.7818], // Tel Aviv
    ],
    1.9,
    0.52,
  ),
  makeChain(
    [
      [52.3676, 4.9041], // Amsterdam
      [52.52, 13.405], // Berlin
      [59.3293, 18.0686], // Stockholm
      [60.1699, 24.9384], // Helsinki
      [50.0755, 14.4378], // Prague
      [48.2082, 16.3738], // Vienna
      [45.4642, 9.19], // Milan
      [48.8566, 2.3522], // Paris
    ],
    2.8,
    0.57,
  ),
];

function slerpHop(hop: RelayHop, t: number): LatLng {
  if (t <= 0) return hop.from;
  if (t >= 1) return hop.to;
  const { vFrom, vTo, omega, sinOmega } = hop;
  if (omega < 1e-4) {
    return [
      hop.from[0] + (hop.to[0] - hop.from[0]) * t,
      hop.from[1] + (hop.to[1] - hop.from[1]) * t,
    ];
  }
  const w1 = Math.sin((1 - t) * omega) / sinOmega;
  const w2 = Math.sin(t * omega) / sinOmega;
  return toLatLng([
    w1 * vFrom[0] + w2 * vTo[0],
    w1 * vFrom[1] + w2 * vTo[1],
    w1 * vFrom[2] + w2 * vTo[2],
  ]);
}

function getCobeDepth([lat, lng]: LatLng, phi: number, theta: number): number {
  const r = (lat * Math.PI) / 180;
  const a = (lng * Math.PI) / 180 - Math.PI;
  const cosR = Math.cos(r);
  const px = -cosR * Math.cos(a);
  const py = Math.sin(r);
  const pz = cosR * Math.sin(a);

  const cosTheta = Math.cos(theta);
  const sinTheta = Math.sin(theta);
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);

  return -sinPhi * cosTheta * px + sinTheta * py + cosPhi * cosTheta * pz;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function buildRelayFrame(
  elapsedSeconds: number,
  phi: number,
  theta: number,
  reducedMotion: boolean,
): { arcs: Arc[]; markers: Marker[] } {
  const arcs: Arc[] = [];
  const markers: Marker[] = [];
  const seenAnchors = new Set<string>();

  const pushAnchor = (loc: LatLng, gray: number) => {
    const key = `${loc[0].toFixed(2)},${loc[1].toFixed(2)}`;
    if (seenAnchors.has(key)) return;
    seenAnchors.add(key);
    markers.push({
      location: loc,
      size: 0.022,
      color: [gray, gray, gray],
    });
  };

  for (let cIdx = 0; cIdx < RELAY_CHAINS.length; cIdx++) {
    const chain = RELAY_CHAINS[cIdx];
    const totalHops = chain.hops.length;

    if (reducedMotion) {
      for (let hIdx = 0; hIdx < totalHops; hIdx++) {
        const hop = chain.hops[hIdx];
        const mid = slerpHop(hop, 0.5);
        const dFrom = getCobeDepth(hop.from, phi, theta);
        const dTo = getCobeDepth(hop.to, phi, theta);
        const dMid = getCobeDepth(mid, phi, theta);

        // Strict front-face check so arcs never emerge from behind the horizon
        if (dFrom > 0.22 && dTo > 0.22 && dMid > 0.28) {
          arcs.push({
            id: `c${cIdx}-h${hIdx}`,
            from: hop.from,
            to: hop.to,
            color: BLACK_COLOR,
          });
          pushAnchor(hop.from, 0);
          pushAnchor(hop.to, 0);
        }
      }
      continue;
    }

    for (let wave = 0; wave < 2; wave++) {
      const waveOffset = wave * (totalHops / 2);
      const u =
        (elapsedSeconds * chain.speed + chain.offset + waveOffset) % totalHops;

      for (let hIdx = 0; hIdx < totalHops; hIdx++) {
        const d = (u - hIdx + totalHops) % totalHops;
        if (d >= 1.45) continue;

        const hop = chain.hops[hIdx];

        // Check full route endpoints strictly on the visible front hemisphere
        // so lines never appear from behind the globe or detach mid-rotation.
        const dFullFrom = getCobeDepth(hop.from, phi, theta);
        const dFullTo = getCobeDepth(hop.to, phi, theta);
        const dFullMid = getCobeDepth(slerpHop(hop, 0.5), phi, theta);
        const minDepth = Math.min(dFullFrom, dFullTo, dFullMid);
        if (minDepth <= 0.18) continue;

        // Smooth edge attenuation near minDepth 0.18..0.34 so arcs never pop abruptly
        const horizonFade = Math.min(1, Math.max(0, (minDepth - 0.18) / 0.16));

        let endT = 1;
        let dullMix = 0;

        if (d < 0.65) {
          // Traveling from A to B
          endT = Math.max(0.05, easeOutCubic(d / 0.65));
          dullMix = 0;
        } else if (d < 0.85) {
          // Firmly attached between A and B
          endT = 1;
          dullMix = 0;
        } else {
          // Once attached at B, the entire line smoothly fades/dulls out
          endT = 1;
          dullMix = easeInOutQuad((d - 0.85) / 0.6);
        }

        // Combined gray tone: 0 = crisp black, ~0.92 = faded dull into white globe
        const totalFade = 1 - horizonFade * (1 - dullMix);
        if (totalFade >= 0.96) continue;
        const g = totalFade * 0.92;
        const arcColor: Vec3 = [g, g, g];

        const to = slerpHop(hop, endT);

        arcs.push({
          id: `c${cIdx}-w${wave}-h${hIdx}`,
          from: hop.from,
          to,
          color: arcColor,
        });

        pushAnchor(hop.from, g);
        if (endT >= 0.96) {
          pushAnchor(hop.to, g);
        }
      }
    }
  }

  return { arcs, markers };
}

const INITIAL_FRAME = buildRelayFrame(0, 0, 0.3, true);

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 14000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: BLACK_COLOR,
  glowColor: [1, 1, 1],
  markers: INITIAL_FRAME.markers,
  markerElevation: 0,
  arcColor: BLACK_COLOR,
  arcWidth: 0.4,
  arcHeight: 0.1,
  arcs: INITIAL_FRAME.arcs,
};

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(config.phi);
  const rRef = useRef(0);
  const widthRef = useRef(0);

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      rRef.current = delta / 200;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    phiRef.current = config.phi;
    let animationFrameId = 0;
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startTime = performance.now();

    const updateSize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth;
      }
    };

    updateSize();
    const initialSize = Math.min(1200, Math.round((widthRef.current || 400) * 2));
    const dpr = Math.max(Math.min(window.devicePixelRatio || 1, 2), 2);
    const initialFrame = buildRelayFrame(
      0,
      config.phi,
      config.theta,
      motionMedia.matches,
    );

    const globe = createGlobe(canvas, {
      ...config,
      devicePixelRatio: dpr,
      markerElevation: 0,
      markers: initialFrame.markers,
      arcs: initialFrame.arcs,
      width: initialSize,
      height: initialSize,
    });

    const handleResize = () => {
      const prevWidth = widthRef.current;
      updateSize();
      if (widthRef.current > 0 && widthRef.current !== prevWidth) {
        const nextSize = Math.min(1200, Math.round(widthRef.current * 2));
        globe.update({
          width: nextSize,
          height: nextSize,
        });
      }
    };

    window.addEventListener("resize", handleResize);

    const tick = (now: number) => {
      const reduced = motionMedia.matches;
      if (!reduced && pointerInteracting.current === null) {
        phiRef.current += 0.004;
      }
      const currentPhi = phiRef.current + rRef.current;
      const elapsedSeconds = (now - startTime) / 1000;
      const frame = buildRelayFrame(
        elapsedSeconds,
        currentPhi,
        config.theta,
        reduced,
      );
      globe.update({
        phi: currentPhi,
        arcs: frame.arcs,
        markers: frame.markers,
      });
      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);
    const fadeTimer = window.setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    }, 0);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(fadeTimer);
      window.removeEventListener("resize", handleResize);
      const cobeWrapper = canvas.parentElement;
      const outerContainer = cobeWrapper?.parentElement;
      globe.destroy();
      if (
        cobeWrapper &&
        outerContainer &&
        cobeWrapper.dataset.cobeContainer !== "true" &&
        cobeWrapper.childElementCount === 1
      ) {
        outerContainer.insertBefore(canvas, cobeWrapper);
        cobeWrapper.remove();
      }
    };
  }, [config]);

  return (
    <div
      data-cobe-container="true"
      className={cn(
        "absolute inset-0 mx-auto aspect-square w-full max-w-[600px]",
        className,
      )}
    >
      <canvas
        className={cn(
          "size-full cursor-grab touch-none select-none opacity-0 transition-opacity duration-500 [contain:layout_paint_size]",
        )}
        ref={canvasRef}
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onPointerCancel={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
