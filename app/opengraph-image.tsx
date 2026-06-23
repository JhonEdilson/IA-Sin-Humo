import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

// OG image dinámica (1200×630) para previews al compartir en LinkedIn/redes.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = SITE_NAME;

export default function OpengraphImage() {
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
          backgroundColor: "#faf9f5",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 30% 30%, rgba(180,83,9,0.10), transparent 70%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#B45309",
            fontWeight: 700,
          }}
        >
          Aprendizaje estructurado
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 104,
            lineHeight: 1.05,
            fontWeight: 800,
            color: "#1c1917",
          }}
        >
          IA sin humo
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 40,
            color: "#44403c",
            maxWidth: 900,
          }}
        >
          IA para dueños de negocio: simple, sin jerga, aplicable hoy.
        </div>
      </div>
    ),
    { ...size }
  );
}
