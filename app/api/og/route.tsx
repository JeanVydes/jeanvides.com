import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#F4F4F0",
          fontFamily: "monospace",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.02em" }}>
          Jean Vides
        </div>
        <div style={{ fontSize: 28, opacity: 0.6, marginTop: 16 }}>
          Backend Engineer &amp; Creative Designer
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
