"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

interface TiltProps {
  as?: "header" | "article" | "div";
  id?: string;
  className?: string;
  style?: CSSProperties;
  rx: number;
  ry: number;
  max?: number;
  children: ReactNode;
}

export function Tilt({
  as: Tag = "div",
  id,
  className,
  style,
  rx,
  ry,
  max = 12,
  children,
}: TiltProps) {
  const ref = useRef<HTMLDivElement & HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const setAngles = (x: number | string, y: number | string) => {
      el.style.setProperty("--rx", `${x}deg`);
      el.style.setProperty("--ry", `${y}deg`);
    };

    setAngles(rx, ry);

    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mediaQuery?.matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setAngles((rx - py * max).toFixed(1), (ry + px * max * 1.8).toFixed(1));
    };

    const onPointerReset = () => {
      setAngles(rx, ry);
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerReset);
    el.addEventListener("pointercancel", onPointerReset);

    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerReset);
      el.removeEventListener("pointercancel", onPointerReset);
    };
  }, [rx, ry, max]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      style={
        {
          "--rx": `${rx}deg`,
          "--ry": `${ry}deg`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
