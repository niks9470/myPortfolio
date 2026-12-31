import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.roles[0]}`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: 72,
          color: "#f2f0f7",
          backgroundColor: "#0b0b10",
          backgroundImage: "radial-gradient(circle at 92% 12%, rgba(139,104,255,0.42), rgba(11,11,16,0) 52%)",
        }}
      >
        <svg width="92" height="84" viewBox="0 0 34 31" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 28V3l14 25V3" stroke="#b39dff" />
          <path d="M31 3 17 17.500l14 10.500" stroke="#7fb2ff" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ fontSize: 38, marginTop: 14, color: "#b0adbf" }}>{profile.roles.join("  /  ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
