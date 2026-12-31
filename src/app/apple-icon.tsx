import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#15141c" }}>
        <svg width="112" height="104" viewBox="0 0 34 31" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 28V3l14 25V3" stroke="#b39dff" />
          <path d="M31 3 17 17.500l14 10.500" stroke="#7fb2ff" />
        </svg>
      </div>
    ),
    size,
  );
}
