import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { surfaceLines } from "@/lib/surface";

export const alt = "Palash Jakhotia. AI, quantitative finance, and fintech.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const lines = surfaceLines(1200, 630);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#0b1a1c",
          color: "#e9f1ee",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: -120, left: 0 }}
        >
          {lines.map((line) => (
            <path
              key={line.d}
              d={line.d}
              fill="none"
              stroke={line.warm ? "#d9773f" : "#1f9e94"}
              strokeOpacity={line.opacity}
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <div style={{ display: "flex", fontSize: 104, letterSpacing: -4 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#a3b8b4", marginTop: 16 }}>
          AI, computer science, quantitative finance, and fintech
        </div>
      </div>
    ),
    size,
  );
}
