import { ImageResponse } from "next/og";
export const runtime = "nodejs";
export const alt =
  "Greensolve — Sustainable Innovation. Construction Project Management.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#174C3A",
        color: "#f8f8f4",
        display: "flex",
        flexDirection: "column",
        padding: "70px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontSize: 28, letterSpacing: 6 }}>
        GREENSOLVE / SUSTAINABLE INNOVATION
      </div>
      <div
        style={{
          fontSize: 76,
          lineHeight: 1.08,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span>Building responsibly.</span>
        <span style={{ color: "#bed79d" }}>Creating lasting value.</span>
      </div>
      <div
        style={{ fontSize: 24, borderTop: "1px solid #64977d", paddingTop: 25 }}
      >
        CONSTRUCTION PROJECT MANAGEMENT
      </div>
    </div>,
    size,
  );
}
