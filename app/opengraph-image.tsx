import { ImageResponse } from "next/og";
import { company } from "@/lib/company";

export const alt = company.name;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          background: "linear-gradient(180deg, #FAFAF7 0%, #E3EFE9 100%)",
          color: "#14211C",
          padding: 64,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 512 512" fill="none">
          <rect width="512" height="512" rx="120" fill="#0B3D35" />
          <rect x="140" y="120" width="64" height="272" rx="32" fill="#FFFFFF" />
          <path
            d="M352 132L262 256L352 380"
            stroke="#2DD4A0"
            strokeWidth="64"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            textAlign: "center",
          }}
        >
          {company.name}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 500,
            color: "#55645D",
            textAlign: "center",
            maxWidth: 780,
          }}
        >
          Teknologi sederhana, dibuat dari negeri sendiri.
        </div>
      </div>
    ),
    { ...size }
  );
}
