"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    for (const item of navLinks) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav className="pill" aria-label="Menu utama">
      <a
        className="logo"
        href="#top"
        aria-label="Karya Negeri Teknologi"
        onClick={() => setOpen(false)}
      >
        <svg
          width="22"
          height="24"
          viewBox="108 100 288 312"
          aria-hidden="true"
          className="logo-mark"
        >
          <rect x="140" y="120" width="64" height="272" rx="32" fill="#1E7A68" />
          <path
            d="M352 132L262 256L352 380"
            fill="none"
            stroke="#2DD4A0"
            strokeWidth="64"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span aria-hidden="true">arya Negeri Teknologi</span>
      </a>

      <div className={`links${open ? " open" : ""}`} id="lk">
        {navLinks.map((item) => (
          <a
            key={item.id}
            className={`lk${activeId === item.id ? " on" : ""}`}
            href={item.href}
            aria-current={activeId === item.id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>

      <a className="btn sm" href="#kontak" onClick={() => setOpen(false)}>
        Hubungi kami
      </a>

      <button
        className="ib"
        id="mb"
        type="button"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        aria-controls="lk"
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </nav>
  );
}
