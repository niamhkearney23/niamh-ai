import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <div
          style={{
            width: "45%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#955a3c",
            padding: "56px",
            color: "#d3de27",
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          <div style={{ display: "flex" }}>PROMPT</div>
          <div style={{ display: "flex" }}>BUILD</div>
          <div style={{ display: "flex" }}>AUTOMATE</div>
        </div>
        <div
          style={{
            width: "55%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#d3de27",
            padding: "56px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", color: "#e02b1d" }}>
            <div style={{ display: "flex", fontSize: 150, fontWeight: 900, lineHeight: 0.9 }}>
              N1AMH
            </div>
            <div style={{ display: "flex", fontSize: 120, fontWeight: 900, lineHeight: 0.9 }}>
              AI.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#111111" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
