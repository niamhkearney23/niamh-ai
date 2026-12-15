import { ImageResponse } from "next/og";
import { getGuide } from "@/lib/guides";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const title = guide?.title ?? "N1AMH AI";
  const outcome = guide?.outcome ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#d3de27",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 900, color: "#e02b1d", letterSpacing: 2 }}>
          {guide ? `N1AMH AI · ${guide.category}` : "N1AMH AI"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, color: "#111111", lineHeight: 1.05 }}>
            {title}
          </div>
          {outcome && (
            <div style={{ display: "flex", marginTop: 22, fontSize: 32, color: "#111111" }}>
              {outcome}
            </div>
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
