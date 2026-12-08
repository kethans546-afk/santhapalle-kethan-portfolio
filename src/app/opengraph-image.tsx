import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Santhapalle Kethan — Engineering Student & Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F7F5",
          padding: "56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#4F46E5",
              color: "#FFFFFF",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            SK
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#EEF2FF",
              border: "1px solid #C7D2FE",
              color: "#4F46E5",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            SRMIST · Full-Stack Web &amp; DSA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#FFFFFF",
            border: "2px solid #E8E8E4",
            borderRadius: "32px",
            padding: "48px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#111111",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Santhapalle Kethan
          </div>
          <div
            style={{
              marginTop: "20px",
              fontSize: "30px",
              fontWeight: 600,
              color: "#4F46E5",
              lineHeight: 1.3,
            }}
          >
            Engineering Student at SRMIST building web apps and core DSA systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#6B6B6B",
          }}
        >
          <span>Next.js 15 · TypeScript · PostgreSQL · Prisma</span>
          <span>Tiruchirappalli, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
