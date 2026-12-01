"use client";

import Image from "next/image";
import * as React from "react";

export type ScreenId = "beranda" | "laporan" | "riwayat";

const SCREENS: Record<
  ScreenId,
  { src: string; alt: string; label: string }
> = {
  beranda: {
    src: "/images/jejak-narik/beranda.jpg",
    alt: "Tampilan Beranda Jejak Narik dengan sisa bersih hari ini dan tombol cepat pemasukan serta pengeluaran",
    label: "Beranda",
  },
  laporan: {
    src: "/images/jejak-narik/laporan.jpg",
    alt: "Tampilan Laporan Jejak Narik dengan ringkasan mingguan, grafik pemasukan, dan rincian per platform",
    label: "Laporan",
  },
  riwayat: {
    src: "/images/jejak-narik/riwayat.jpg",
    alt: "Tampilan Riwayat transaksi Jejak Narik lengkap dengan filter dan pencarian",
    label: "Riwayat",
  },
};

const DEPTH_LAYERS = [-3, -6, -9, -12, -15];

interface PhoneFrameProps {
  screen: ScreenId;
  priority?: boolean;
  sizes: string;
}

function PhoneFrame({ screen, priority = false, sizes }: PhoneFrameProps) {
  const { src, alt } = SCREENS[screen];

  return (
    <div className="jn-phone-3d">
      {DEPTH_LAYERS.map((z) => (
        <div
          key={z}
          className="jn-phone-depth"
          style={{ transform: `translateZ(${z}px)` }}
          aria-hidden="true"
        />
      ))}
      <div className="jn-phone-screen">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top select-none"
          draggable={false}
        />
        <div className="jn-phone-glare" aria-hidden="true" />
      </div>
    </div>
  );
}

export function PhoneMockup() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const mobileCarouselRef = React.useRef<HTMLDivElement | null>(null);
  const [centerTab, setCenterTab] = React.useState<ScreenId>("beranda");

  React.useLayoutEffect(() => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const centerScroll = (el.scrollWidth - el.clientWidth) / 2;
    if (centerScroll > 0) {
      el.scrollLeft = centerScroll;
    }
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const resetTilt = () => {
      el.style.setProperty("--jn-rx", "0deg");
      el.style.setProperty("--jn-ry", "0deg");
      el.style.setProperty("--jn-gx", "0%");
      el.style.setProperty("--jn-gy", "0%");
    };

    resetTilt();

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canHover = window.matchMedia?.(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (reducedMotion || !canHover) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

      el.style.setProperty("--jn-rx", `${(-ny * 6).toFixed(2)}deg`);
      el.style.setProperty("--jn-ry", `${(nx * 6).toFixed(2)}deg`);
      el.style.setProperty("--jn-gx", `${(nx * 18).toFixed(1)}%`);
      el.style.setProperty("--jn-gy", `${(ny * 14).toFixed(1)}%`);
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", resetTilt);
    el.addEventListener("pointercancel", resetTilt);

    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", resetTilt);
      el.removeEventListener("pointercancel", resetTilt);
    };
  }, []);

  return (
    <div ref={stageRef} className="jn-stage">
      {/* Desktop & Tablet: 3 HP 3D Berdampingan */}
      <div className="jn-desktop-phones">
        <div className="jn-phone-slot jn-phone-left">
          <div className="jn-tilt-left">
            <PhoneFrame screen="laporan" sizes="235px" />
          </div>
        </div>

        <div className="jn-phone-slot jn-phone-center">
          <div className="jn-tilt-center">
            <PhoneFrame screen={centerTab} priority sizes="276px" />
          </div>
        </div>

        <div className="jn-phone-slot jn-phone-right">
          <div className="jn-tilt-right">
            <PhoneFrame screen="riwayat" sizes="235px" />
          </div>
        </div>
      </div>

      {/* Mobile: Carousel Snap Horizontal dengan HP Tengah di Awal */}
      <div
        ref={mobileCarouselRef}
        className="jn-mobile-carousel"
        aria-label="Galeri tampilan aplikasi Jejak Narik"
      >
        <div className="jn-mobile-item jn-mobile-side">
          <PhoneFrame screen="laporan" sizes="228px" />
        </div>
        <div className="jn-mobile-item jn-mobile-main">
          <PhoneFrame screen={centerTab} priority sizes="248px" />
        </div>
        <div className="jn-mobile-item jn-mobile-side">
          <PhoneFrame screen="riwayat" sizes="228px" />
        </div>
      </div>

      {/* Switcher layar & keterangan */}
      <div className="jn-controls">
        <div className="jn-tabs" role="tablist" aria-label="Pilih layar pratinjau">
          {(["beranda", "laporan", "riwayat"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={centerTab === id}
              className={`jn-tab${centerTab === id ? " on" : ""}`}
              onClick={() => setCenterTab(id)}
            >
              {SCREENS[id].label}
            </button>
          ))}
        </div>
        <p className="jn-caption">Contoh tampilan aplikasi Jejak Narik</p>
      </div>
    </div>
  );
}
