import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rōnin FC — Web Comunitaria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(180deg, #000000 0%, #171717 50%, #000000 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 130,
            fontWeight: 800,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          RŌNIN FC
        </div>
        <div
          style={{
            width: 160,
            height: 4,
            background: "#ffffff",
            marginTop: 30,
            marginBottom: 30,
          }}
        />
        <div
          style={{
            fontSize: 32,
            color: "rgba(255,255,255,0.7)",
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          Campeones de Cuarta Catalana 2025/26 · Tercera Catalana 2026/27
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 50,
            fontSize: 22,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          roninfc.digital · Web Comunitaria
        </div>
      </div>
    ),
    { ...size }
  );
}
