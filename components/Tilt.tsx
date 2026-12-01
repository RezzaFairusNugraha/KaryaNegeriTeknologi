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
  reveal?: boolean;
  children: ReactNode;
}

export function Tilt({
  as: Tag = "div",
  id,
  className = "",
  style,
  rx,
  ry,
  max = 12,
  reveal = false,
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

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let observer: IntersectionObserver | undefined;
    if (reveal) {
      if (reducedMotion || typeof IntersectionObserver === "undefined") {
        el.classList.add("in");
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                observer?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.15 }
        );
        observer.observe(el);
      }
    }

    if (reducedMotion) {
      return () => observer?.disconnect();
    }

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
      observer?.disconnect();
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerReset);
      el.removeEventListener("pointercancel", onPointerReset);
    };
  }, [rx, ry, max, reveal]);

  const classes = [className, reveal ? "rv" : ""].filter(Boolean).join(" ");

  return (
    <Tag
      ref={ref}
      id={id}
      className={classes}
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
