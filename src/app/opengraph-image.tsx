import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Luca Vizza: dalle foto fatte col telefono a immagini e video che vendono";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#474747",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Color bar accent */}
        <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
          {["#3ad3ef", "#ffbd59", "#5bc783", "#544fb3", "#5ed5bf", "#ee826d"].map((c) => (
            <div key={c} style={{ width: 36, height: 6, borderRadius: 3, backgroundColor: c }} />
          ))}
        </div>

        {/* Main text */}
        <div style={{ fontSize: 72, fontWeight: 800, color: "#f5f0eb", lineHeight: 1.1, marginBottom: 24 }}>
          Luca Vizza
        </div>
        <div style={{ fontSize: 36, fontWeight: 400, color: "#ee826d", marginBottom: 32 }}>
          Contenuti visivi AI, social e video
        </div>
        <div style={{ fontSize: 24, color: "#f5f0eb99", maxWidth: 700, lineHeight: 1.5 }}>
          {"Dalle foto fatte col telefono a immagini e video che vendono. Cresciamo insieme con l'AI."}
        </div>

        {/* Bottom right domain */}
        <div style={{ position: "absolute", bottom: 80, right: 80, fontSize: 20, color: "#f5f0eb40" }}>
          lucavizza.it
        </div>
      </div>
    ),
    { ...size }
  );
}
