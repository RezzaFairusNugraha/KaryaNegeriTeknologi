import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B3D35",
          borderRadius: 42,
        }}
      >
        <svg width="180" height="180" viewBox="0 0 512 512" fill="none">
          <rect x="140" y="120" width="64" height="272" rx="32" fill="#FFFFFF" />
          <path
            d="M352 132L262 256L352 380"
            stroke="#2DD4A0"
            strokeWidth="64"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
