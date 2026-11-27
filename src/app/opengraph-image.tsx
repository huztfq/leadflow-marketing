import { ImageResponse } from "next/og";

// Share card for every page (link previews in email, Slack, LinkedIn, X).
export const alt = "Leadflow by Inferaform: plan outreach in plain English";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f8fafc", color: "#0f2744", padding: 80, fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: "#0f2744", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 700 }}>L</div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>Leadflow</div>
          <div style={{ fontSize: 28, color: "#334e68", marginLeft: 8 }}>by Inferaform</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>Design outreach with us</div>
          <div style={{ fontSize: 34, color: "#334e68", marginTop: 24, lineHeight: 1.35 }}>
            Plan in plain English. Enrich Apollo leads, send the sequence, and see the replies worth acting on.
          </div>
        </div>
        <div style={{ width: 160, height: 10, borderRadius: 5, background: "#0f766e" }} />
      </div>
    ),
    size,
  );
}
