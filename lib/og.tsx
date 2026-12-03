import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Monochrome Open Graph card shared by the site and project images. */
export function ogImage({ eyebrow, title, subtitle, brand }: { eyebrow: string; title: string; subtitle: string; brand: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", color: "#0a0a0a", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.04em", display: "flex" }}>
            {brand}
            <span style={{ color: "#a3a3a3" }}>.</span>
          </div>
          <div style={{ width: 120, height: 120, borderRadius: 60, background: "radial-gradient(circle at 35% 30%, #8f8f8f, #262626 45%, #050505)" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 22, letterSpacing: "0.14em", textTransform: "uppercase", color: "#525252" }}>{eyebrow}</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.045em" }}>{title}</div>
          <div style={{ fontSize: 34, color: "#525252" }}>{subtitle}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
