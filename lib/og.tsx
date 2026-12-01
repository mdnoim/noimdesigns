import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function ogImage(title: string, kicker: string, highlight: string) {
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
          background: "linear-gradient(180deg, #008cff 0%, #1d9bff 45%, #9bd8ff 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "#fff", color: "#008cff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, fontWeight: 800 }}>N</div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>Noim</div>
          <div style={{ marginLeft: 16, padding: "8px 18px", borderRadius: 999, background: "#ffed00", color: "#0b1b2e", fontSize: 22 }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
          <div>{title}</div>
          <div style={{ display: "flex" }}>
            <span style={{ background: "#ffed00", color: "#0b1b2e", padding: "0 16px", borderRadius: 14 }}>{highlight}</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#0b1b2e" }}>240+ clients · 4+ years · 5 countries</div>
      </div>
    ),
    ogSize,
  );
}
