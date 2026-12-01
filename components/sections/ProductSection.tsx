import type { CSSProperties } from "react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Reveal } from "@/components/Reveal";
import { Tilt } from "@/components/Tilt";
import { productContent } from "@/lib/content";

export function ProductSection() {
  const { featured, heading, upcoming } = productContent;

  return (
    <section className="sec" id="produk">
      <Reveal as="h2">{heading}</Reveal>
      <div className="prod">
        <Tilt
          as="article"
          className="big"
          rx={6}
          ry={-24}
          max={9}
          reveal
          style={{ "--d": "0.1s" } as CSSProperties}
        >
          <div>
            <svg width="56" height="56" viewBox="0 0 512 512" aria-hidden="true">
              <rect width="512" height="512" rx="120" fill="#0A7F63" />
              <path
                d="M136 361L176 271M236 301L276 211M336 241L376 151"
                fill="none"
                stroke="#fff"
                strokeWidth="40"
                strokeLinecap="round"
              />
            </svg>
            <h3>{featured.title}</h3>
            <p>{featured.description}</p>
            <span className="chip">{featured.statusChip}</span>
          </div>
          <PhoneMockup />
        </Tilt>
        <Reveal className="next" delay="0.2s">
          {upcoming}
        </Reveal>
      </div>
    </section>
  );
}
