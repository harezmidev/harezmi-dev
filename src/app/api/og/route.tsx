import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "harezmi.dev";
  const desc =
    searchParams.get("desc") ??
    "Yazılım geliştirici, ürün inşaatçısı";
  const type = searchParams.get("type") ?? "site";

  const typeLabel =
    type === "project" ? "Proje" : type === "writing" ? "Yazı" : "harezmi.dev";

  // Load font
  let fontData: ArrayBuffer | null = null;
  try {
    const fontUrl = new URL("/fonts/Inter-Bold.ttf", req.url);
    const fontRes = await fetch(fontUrl);
    if (fontRes.ok) {
      fontData = await fontRes.arrayBuffer();
    }
  } catch {
    // Font not available — fallback to system font
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0d0d14",
          padding: "60px 72px",
          fontFamily: fontData ? "Inter" : "system-ui, sans-serif",
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            width: "80px",
            height: "4px",
            borderRadius: "2px",
            background: "linear-gradient(to right, #7c55f0, #a78bfa)",
          }}
        />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Type badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#a78bfa",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {typeLabel}
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: title.length > 40 ? "46px" : "56px",
              fontWeight: 700,
              color: "#f5f4ff",
              lineHeight: 1.15,
              maxWidth: "900px",
            }}
          >
            {title}
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: "22px",
              color: "#8b8aaa",
              maxWidth: "820px",
              lineHeight: 1.5,
            }}
          >
            {desc.length > 100 ? desc.slice(0, 97) + "..." : desc}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#7c55f0",
            }}
          >
            harezmi.dev
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "#555",
            }}
          >
            @harezmidev
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fontData
        ? [
            {
              name: "Inter",
              data: fontData,
              weight: 700,
              style: "normal",
            },
          ]
        : [],
    }
  );
}
