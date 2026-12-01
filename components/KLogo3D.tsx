"use client";

import { heroContent } from "@/lib/content";

const LAYER_COUNT = 16;
const LAYER_GAP = 5;

function mixHex(a: string, b: string, t: number): string {
  let result = "#";
  for (let i = 1; i < 7; i += 2) {
    const start = parseInt(a.slice(i, i + 2), 16);
    const end = parseInt(b.slice(i, i + 2), 16);
    const value = Math.round(start * (1 - t) + end * t);
    result += value.toString(16).padStart(2, "0");
  }
  return result;
}

const layers = Array.from({ length: LAYER_COUNT }, (_, i) => {
  const t = i / (LAYER_COUNT - 1);
  return {
    z: 37 - i * LAYER_GAP,
    stemFill: mixHex("#1E7A68", "#04201A", t),
    chevronStroke: mixHex("#2DD4A0", "#07604A", t),
  };
});

export function KLogo3D() {
  return (
    <div
      className="scene"
      role="img"
      aria-label={heroContent.logo3dAriaLabel}
    >
      <div className="spin">
        <div className="k3d" id="k3d">
          {layers.map((layer, index) => (
            <svg
              key={index}
              viewBox="108 100 288 312"
              aria-hidden="true"
              style={{ transform: `translateZ(${layer.z}px)` }}
            >
              <rect
                x="140"
                y="120"
                width="64"
                height="272"
                rx="32"
                fill={layer.stemFill}
              />
              <path
                d="M352 132L262 256L352 380"
                fill="none"
                stroke={layer.chevronStroke}
                strokeWidth="64"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>
      </div>
      <div className="floor" aria-hidden="true" />
    </div>
  );
}
