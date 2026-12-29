import { ImageResponse } from "next/og";

export const alt = "Fernando Mattos, Full Stack Developer in Dublin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview shown when the site is shared on LinkedIn, WhatsApp and so on.
// Colours match the light theme in globals.css.
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f5f2",
        color: "#121212",
      }}
    >
      <div style={{ fontSize: 116, letterSpacing: -5 }}>Fernando Mattos</div>
      <div style={{ marginTop: 12, fontSize: 48, color: "#605c57" }}>
        Full Stack Developer in Dublin
      </div>
      <div
        style={{
          marginTop: 48,
          width: 96,
          height: 8,
          borderRadius: 4,
          background: "#ab4121",
        }}
      />
    </div>,
    size,
  );
}
