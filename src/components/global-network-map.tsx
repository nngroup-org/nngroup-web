"use client";

import React, { useMemo } from "react";
import DottedMap from "dotted-map";

interface HubNode {
  id: string;
  code?: string;
  lat: number;
  lng: number;
  primary?: boolean;
}

const HUBS: HubNode[] = [
  { id: "AE", code: "AE", lat: 25.2048, lng: 55.2708, primary: true },
  { id: "SA", code: "SA", lat: 24.7136, lng: 46.6753, primary: true },
  { id: "QA", code: "QA", lat: 25.2854, lng: 51.531, primary: true },
  { id: "BH", code: "BH", lat: 26.2285, lng: 50.586, primary: true },
  { id: "IN", code: "IN", lat: 10.8505, lng: 76.2711, primary: true },
  { id: "MY", code: "MY", lat: 3.139, lng: 101.6869, primary: true },
  // Global reach nodes for international network feel
  { id: "EU", lat: 51.5072, lng: -0.1276 },
  { id: "US", lat: 40.7128, lng: -74.006 },
  { id: "JP", lat: 35.6762, lng: 139.6503 },
  { id: "AU", lat: -33.8688, lng: 151.2093 },
];

const ARCS: { from: string; to: string; lift?: number; primary?: boolean }[] = [
  { from: "AE", to: "IN", lift: 0.24, primary: true },
  { from: "IN", to: "MY", lift: 0.22, primary: true },
  { from: "AE", to: "MY", lift: 0.26, primary: true },
  { from: "SA", to: "IN", lift: 0.22, primary: true },
  { from: "AE", to: "EU", lift: 0.22 },
  { from: "SA", to: "EU", lift: 0.2 },
  { from: "EU", to: "US", lift: 0.24 },
  { from: "AE", to: "US", lift: 0.28 },
  { from: "IN", to: "JP", lift: 0.22 },
  { from: "MY", to: "JP", lift: 0.2 },
  { from: "MY", to: "AU", lift: 0.2 },
];

function createArcPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  lift = 0.22
) {
  const midX = (from.x + to.x) / 2;
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const midY = (from.y + to.y) / 2 - dist * lift;
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${midX.toFixed(2)} ${midY.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

interface GlobalNetworkMapProps {
  activeCode?: string | null;
}

export function GlobalNetworkMap({ activeCode = null }: GlobalNetworkMapProps) {
  const { width, height, baseSvgDataUri, projectedHubs, projectedArcs } = useMemo(() => {
    const map = new DottedMap({ height: 74, grid: "vertical" });
    const rawSvg = map.getSVG({
      radius: 0.24,
      color: "#A7CEBE",
      shape: "circle",
      backgroundColor: "transparent",
    });

    const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(rawSvg)}`;
    const { width: w, height: h } = map.image;

    const hubs = HUBS.map((node) => {
      const pin = map.getPin({ lat: node.lat, lng: node.lng });
      return pin ? { ...node, x: pin.x, y: pin.y } : null;
    }).filter((n): n is HubNode & { x: number; y: number } => Boolean(n));

    const hubMap = new Map(hubs.map((n) => [n.id, n]));

    const arcs = ARCS.map((arc) => {
      const from = hubMap.get(arc.from);
      const to = hubMap.get(arc.to);
      if (!from || !to) return null;
      return {
        id: `${arc.from}-${arc.to}`,
        fromId: arc.from,
        toId: arc.to,
        primary: Boolean(arc.primary),
        d: createArcPath(from, to, arc.lift),
      };
    }).filter(
      (
        a
      ): a is { id: string; fromId: string; toId: string; primary: boolean; d: string } =>
        Boolean(a)
    );

    return {
      width: w,
      height: h,
      baseSvgDataUri: dataUri,
      projectedHubs: hubs,
      projectedArcs: arcs,
    };
  }, []);

  return (
    <div className="relative w-full select-none">
      {/* Subtle warm golden ambient glow behind the GCC-India-Asia corridor */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(229,193,112,0.16)_0%,transparent_62%)]" />

      {/* Layer 1: Pre-baked High-Res Dotted World Map (1 single DOM node, crisp 4K) */}
      <div
        className="relative w-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 88% 82% at 52% 50%, black 58%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 82% at 52% 50%, black 58%, transparent 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={baseSvgDataUri}
          alt=""
          aria-hidden="true"
          className="block h-auto w-full opacity-50"
        />
      </div>

      {/* Layer 2: Lightweight Animated Gold Arcs + Interactive Hub Beacons */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="NN Group Global Network Map"
      >
        <defs>
          <radialGradient id="nnGoldFlare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="1" />
            <stop offset="30%" stopColor="#F0D28C" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#E5C170" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#E5C170" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine Dotted Gold Trajectories */}
        {projectedArcs.map((arc) => {
          const isHighlighted =
            activeCode &&
            (arc.fromId === activeCode || arc.toId === activeCode);
          return (
            <g key={arc.id}>
              {/* Soft base arc */}
              <path
                d={arc.d}
                stroke="#E5C170"
                strokeWidth={isHighlighted ? 0.45 : arc.primary ? 0.3 : 0.2}
                strokeOpacity={isHighlighted ? 0.65 : arc.primary ? 0.38 : 0.22}
                strokeLinecap="round"
              />
              {/* Animated luminous dotted flow */}
              <path
                d={arc.d}
                stroke="#FFF0C2"
                strokeWidth={isHighlighted ? 0.55 : arc.primary ? 0.36 : 0.22}
                strokeOpacity={isHighlighted ? 0.98 : arc.primary ? 0.85 : 0.48}
                strokeDasharray="0.9 1.6"
                strokeLinecap="round"
                className="animate-map-flow"
              />
            </g>
          );
        })}

        {/* Glowing Star-Flare Hub Beacons (Zero Cluttered Text Labels) */}
        {projectedHubs.map((hub) => {
          const isSelected = Boolean(activeCode && hub.code === activeCode);
          return (
            <g key={hub.id}>
              {/* Outer flare halo */}
              <circle
                cx={hub.x}
                cy={hub.y}
                r={isSelected ? 6.8 : hub.primary ? 3.8 : 2.1}
                fill="url(#nnGoldFlare)"
                className="transition-all duration-300"
              />
              {/* Pulsing selection ring when user hovers country card below */}
              {isSelected && (
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={3.2}
                  stroke="#F8E7B9"
                  strokeWidth={0.45}
                  strokeOpacity={0.9}
                />
              )}
              {/* Bright core star dot */}
              <circle
                cx={hub.x}
                cy={hub.y}
                r={isSelected ? 1.15 : hub.primary ? 0.68 : 0.42}
                fill="#FFF8E1"
                className="transition-all duration-300"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
