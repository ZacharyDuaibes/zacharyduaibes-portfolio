import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Zachary Duaibes — Backend, Infrastructure & ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#0a1a3f",
          color: "#f4f1e8",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -60,
            fontSize: 560,
            fontWeight: 900,
            color: "transparent",
            WebkitTextStroke: "3px #c9a23a",
            lineHeight: 1,
            display: "flex",
          }}
        >
          {profile.education.gradYear}
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#c9a23a" }}>
          CARLETON CS · AI/ML
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.9, letterSpacing: -2 }}>
            ZACHARY
          </div>
          <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.9, letterSpacing: -2 }}>
            DUAIBES
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#b6bfd3", maxWidth: 820 }}>
            {profile.headline}
          </div>
        </div>
      </div>
    ),
    size
  );
}
